import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { LoginDto, SignupDto } from './auth.dto';
import { TwoFAService } from './2FA/2FA.service';

@Injectable()
export class AuthService {
    constructor(
        private readonly prisma: PrismaService,
        private readonly jwt: JwtService,
		private readonly twoFA: TwoFAService,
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
            },
            select: { id: true, email: true, createdAt: true },
        });

        const access_token = await this.signToken(user.id, user.email);
        return { user, access_token };
    }

    async login(dto: LoginDto) {
        const user = await this.prisma.user.findUnique({ where: { email: dto.email } });
        if (!user)
            throw new UnauthorizedException('Invalid credentials');

        const ok = await bcrypt.compare(dto.password, user.passwordHash);
        if (!ok)
            throw new UnauthorizedException('Invalid credentials');
		if (user.twoFAEnabled)
			return { requires2FA: true, userId: user.id};
        const access_token = await this.signToken(user.id, user.email);
        return { access_token };
    }

	async loginWith2FA(userId: string, code: string) {
		const user = await this.prisma.user.findUnique({ where: { email: dot.email }});
		const isValid = this.twoFA.verifyToken(code, user.twoFASecret);
		if (!isValid)
			throw new UnauthorizedException('invalid 2FA code');
		return { access token: await this.this.signToken(user?.id, user.email) };
	}

    private async signToken(userId: string, email: string) {
        return this.jwt.signAsync({ sub: userId, email });
    }
}
