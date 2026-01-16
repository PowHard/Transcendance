import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UpdateModule } from './users/update.module';
import { MetricsController } from './metrics/metrics.controller';
import { FriendsModule } from './friends/friends.module';
import { LoggerModule } from 'nestjs-pino';

@Module({
  imports: [
    LoggerModule.forRoot({
      pinoHttp: {
        level: process.env.NODE_ENV === 'production' ? 'info' : 'debug',
      },
    }),
    PrismaModule, AuthModule, UpdateModule, FriendsModule],
  controllers: [MetricsController],
})
export class AppModule {}
