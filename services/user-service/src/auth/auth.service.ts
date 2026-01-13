import { ConflictException, Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { LoginDto, SignupDto } from './auth.dto';

@Injectable()
export class AuthService {
    constructor(
        private readonly prisma: PrismaService,
        private readonly jwt: JwtService,
    ) {}

    async signup(dto: SignupDto) {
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

    async login(dto: LoginDto) {
        const user = await this.prisma.user.findUnique({ where: { email: dto.email } });
        if (!user)
            throw new UnauthorizedException('Invalid credentials');

        // check if user is already online
      if (user.isOnline) {
        throw new BadRequestException('User already logged in from another session');
      }

        const ok = await bcrypt.compare(dto.password, user.passwordHash);
        if (!ok)
            throw new UnauthorizedException('Invalid credentials');

        await this.prisma.user.update({
            where: { id: user.id },
            data: { isOnline: true },
          });

        const access_token = await this.signToken(user.id, user.email);
        return { access_token };
    }

    async setOffline(userId: string) {
      await this.prisma.user.update({
        where: { id: userId },
        data: { isOnline: false },
      });
    }

    private async signToken(userId: string, email: string) {
        return this.jwt.signAsync({ sub: userId, email });
    }
}
