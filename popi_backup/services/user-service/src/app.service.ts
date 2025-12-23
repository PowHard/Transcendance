import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class AppService {
  // getHello(): string {
  //   return 'Hello World!';
  // }
  constructor(private readonly prisma: PrismaService) {}

  async createUser(email: string, password: string) {
      return this.prisma.user.create({
        data: {
          email,
          passwordHash: password,
          username: email,
        },
      });
    }

    async findByEmail(email: string) {
      return this.prisma.user.findUnique({
        where: { email },
      });
    }
}

