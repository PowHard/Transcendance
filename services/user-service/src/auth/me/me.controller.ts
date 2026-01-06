import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../../auth/auth.guard';
import { PrismaService } from '../../../prisma/prisma.service';

@UseGuards(JwtAuthGuard)
@Controller('auth')
export class MeController {
  constructor(private readonly prisma: PrismaService) {}

  @Get('me')
  async getMe(@Req() req) {
    console.log("JWT payload:", req.user); // για debug
    return this.prisma.user.findUnique({
      where: { id: req.user.sub }, // ✔ sub είναι string UUID
      select: {
        username: true,
        email: true,
      },
    });
  }
}
