import { Module } from '@nestjs/common';
import { PrismaModule } from '../prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UpdateModule } from './users/update.module';
import { FriendsModule } from './friends/friends.module';

@Module({
  imports: [PrismaModule, AuthModule, UpdateModule, FriendsModule],
})
export class AppModule {}
