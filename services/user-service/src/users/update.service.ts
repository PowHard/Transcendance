import { ConflictException, Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class UpdateService {
  constructor(private readonly prisma: PrismaService) {}

  async updateUsername(userId: string, username: string) {
    // Έλεγχος αν υπάρχει ήδη username
    const existing = await this.prisma.user.findUnique({ where: { username } });
    if (existing) throw new ConflictException('Username already taken');

    return this.prisma.user.update({
      where: { id: userId },
      data: { username },
      select: { id: true, username: true, email: true },
    });
  }

  async updateEmail(userId: string, email: string) {
    const existing = await this.prisma.user.findUnique({ where: { email } });
    if (existing) throw new ConflictException('Email already in use');

    return this.prisma.user.update({
      where: { id: userId },
      data: { email },
      select: { id: true, username: true, email: true },
    });
  }
}
