import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class AccountService {
	constructor(private prisma: PrismaService) {}

  async deleteAccount(userId: string): Promise<{ success: boolean }> {
    // console.log(`Deleting user with id: ${userId}`);
	await this.prisma.user.delete({ where: { id: userId } });
    return { success: true };
  }
}
