import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class FriendsService {
  constructor(private prisma: PrismaService) {}

  async addFriend(myId: string, username: string) {
    const target = await this.prisma.user.findUnique({
      where: { username },
    });

    if (!target)
      throw new NotFoundException('User not found');

    if (target.id === myId)
      throw new BadRequestException('You cannot add yourself');

    const alreadyAdded = await this.prisma.user.findFirst({
      where: {
        id: myId,
        addedUsers: {
          some: { id: target.id },
        },
      },
    });

    if (alreadyAdded)
      throw new ConflictException('User already added');

    await this.prisma.user.update({
      where: { id: myId },
      data: {
        addedUsers: {
          connect: { id: target.id },
        },
      },
    });

    return { message: 'Friend added' };
  }

  async getAllFriends(userId: string) {
  const user = await this.prisma.user.findUnique({
    where: { id: userId },
    include: {
      addedUsers: { select: { id: true, username: true, isOnline: true } },
      addedBy: { select: { id: true, username: true, isOnline: true } },
    },
  });

  if (!user) throw new NotFoundException("User not found");

  // check for doubles in the 2 lists
 const map = new Map<string, { id: string; username: string; isOnline: boolean }>();
  [...user.addedUsers, ...user.addedBy].forEach((f) => map.set(f.id, f));

  return Array.from(map.values());
}
}
