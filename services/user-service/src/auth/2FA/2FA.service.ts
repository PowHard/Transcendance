import { Injectable, UnauthorizedException } from '@nestjs/common';
import { authenticator } from 'otplib';
import * as QRCode from 'qrcode';
import { PrismaService } from 'prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';

// Service for Two-Factor Authentication operations.
@Injectable()
export class TwoFAService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
  ) {}

  // Generates a random TOTP secret key.
  generateSecret(): string {
    return authenticator.generateSecret();
  }

  /**
   * @brief Validates a TOTP code against a secret.
   * @param code - 6-digit TOTP code from authenticator app.
   * @param secret - User's stored TOTP secret.
   * @returns True or false
   */
  verifyToken(code: string, secret: string): boolean {
    return authenticator.verify({ token: code, secret });
  }

  /**
   * @brief Generates a QR code for authenticator app setup.
   * @returns url To have scannable Qrcode
   */
  async generateQRcode(email: string, secret: string): Promise<string> {
    const otpAuthUrl = authenticator.keyuri(email, 'Transcendance', secret);
    return QRCode.toDataURL(otpAuthUrl);
  }

  /**
   * @brief Initiates 2FA setup for a user.
   * @returns QR code image and secret.
   */
  async enable2FA(userId: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });
    if (!user) {
      throw new UnauthorizedException('User not found');
    }
    const secret = this.generateSecret();
    await this.prisma.user.update({
      where: { id: userId },
      data: { twoFASecret: secret },
    });
    const qrCode = await this.generateQRcode(user.email, secret);
    return { qrCode, secret };
  }

  // Verifies TOTP code and activates 2FA.
  async verify2FA(userId: string, code: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });
    if (!user || !user.twoFASecret) {
      throw new UnauthorizedException('2FA not initialized');
    }
    const isValid = this.verifyToken(code, user.twoFASecret);
    if (!isValid) {
      throw new UnauthorizedException('Invalid 2FA code');
    }
    await this.prisma.user.update({
      where: { id: userId },
      data: { twoFAEnabled: true },
    });
    return { message: '2FA enabled successfully' };
  }

  // Disables 2FA for a user.
  async disable2FA(userId: string) {
    await this.prisma.user.update({
      where: { id: userId },
      data: {
        twoFAEnabled: false,
        twoFASecret: null,
      },
    });
    return { message: '2FA disabled successfully' };
  }

  /**
   * @brief Completes login with 2FA verification.
   * @returns JWT access token.
   */
  async loginWith2FA(userId: string, code: string) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });
    if (!user || !user.twoFASecret) {
      throw new UnauthorizedException('User not found');
    }
    const isValid = this.verifyToken(code, user.twoFASecret);
    if (!isValid) {
      throw new UnauthorizedException('Invalid 2FA code');
    }
    const token = await this.jwt.signAsync({
      sub: user.id,
      email: user.email,
    });
    return { access_token: token };
  }
}
