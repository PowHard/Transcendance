import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UpdateModule } from './users/update.module';

@Module({
  imports: [PrismaModule, AuthModule, UpdateModule],
})
export class AppModule {}
