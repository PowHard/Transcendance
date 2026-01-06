import { Module } from '@nestjs/common';
import { UpdateController } from './update.controller';
import { UpdateService } from './update.service';
import { PrismaService } from '../../prisma/prisma.service';

@Module({
  controllers: [UpdateController],
  providers: [UpdateService, PrismaService],
})
export class UpdateModule {}
