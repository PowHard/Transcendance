import {
  ConflictException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { LoginDto, SignupDto } from './auth.dto';

/**
 * @brief Service for authentication operations.
 * @description Handles user registration, login, and JWT token generation.
 *              Uses Prisma for database operations and bcrypt for password hashing.
 */
@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwt: JwtService,
  ) {}

    async signup(dto: SignupDto) 
	{
        const existing = await this.prisma.user.findUnique({ where: { email: dto.email } });
        if (existing)
            throw new ConflictException('Email already in use');

        const passwordHash = await bcrypt.hash(dto.password, 10);

        const user = await this.prisma.user.create({
            data: {
                email: dto.email,
                username: dto.email.split('@')[0], //AUTO username
                passwordHash,
                isOnline: true,
            },
            select: { id: true, email: true, createdAt: true, isOnline: true },
        });

        const access_token = await this.signToken(user.id, user.email);
        return { user, access_token };
    }

    const passwordHash = await bcrypt.hash(dto.password, 10);

    const user = await this.prisma.user.create({
      data: {
        email: dto.email,
        username: dto.email.split('@')[0],
        passwordHash,
      },
      select: { id: true, email: true, createdAt: true },
    });

    const access_token = await this.signToken(user.id, user.email);
    return { user, access_token };
  }

  /**
   * @brief Authenticates a user.
   * @returns JWT token if 2FA disabled, or 2FA required flag with userId.
   */
  async login(dto: LoginDto) {
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });
    if (!user) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const ok = await bcrypt.compare(dto.password, user.passwordHash);
    if (!ok) {
      throw new UnauthorizedException('Invalid credentials');
    }
    if (user.twoFAEnabled) {
      return { requires2FA: true, userId: user.id };
    }
    const access_token = await this.signToken(user.id, user.email);
    return { access_token };
  }

  // Generate a signed JWT token
  private async signToken(userId: string, email: string) {
    return this.jwt.signAsync({ sub: userId, email });
  }
}
