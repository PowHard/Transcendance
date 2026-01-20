import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UpdateModule } from './users/update.module';
import { MetricsController } from './metrics/metrics.controller';
import { FriendsModule } from './friends/friends.module';
import { AvatarModule } from './avatar/avatar.module';
import { AccountModule } from './delete/account.module';


@Module({
  imports: [PrismaModule, AuthModule, UpdateModule, FriendsModule, AvatarModule, AccountModule],
  controllers: [MetricsController],
})
export class AppModule {}
