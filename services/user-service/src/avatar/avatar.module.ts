import { Module } from '@nestjs/common';
import { AvatarController } from './avatar.controller';
//import { FriendsService } from './friends.service';
import { PrismaService } from '../../prisma/prisma.service';

@Module({
  controllers: [AvatarController],
  providers: [PrismaService],
})
export class AvatarModule {}
