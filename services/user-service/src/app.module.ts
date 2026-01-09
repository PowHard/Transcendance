import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UpdateModule } from './users/update.module';
import { MetricsController } from './metrics/metrics.controller';

@Module({
  imports: [PrismaModule, AuthModule, UpdateModule],
  controllers: [MetricsController],
})
export class AppModule {}
