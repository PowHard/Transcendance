import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../auth/auth.guard';
import { PrismaService } from '../../../prisma/prisma.service';

// Controller for current user profile endpoint.
@UseGuards(JwtAuthGuard)
@Controller('auth')
export class MeController {
  constructor(private readonly prisma: PrismaService) {}

  // Retrieves current user's profile.
  @Get('me')
  async getMe(@Req() req) {
    return this.prisma.user.findUnique({
      where: { id: req.user.id }, // ✔ sub είναι string UUID
      select: {
        username: true,
        email: true,
		twoFAEnabled: true,
      },
    });
  }
}
