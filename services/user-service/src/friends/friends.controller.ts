import { Body, Controller, Post, Get, Req, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/auth.guard';
import { FriendsService } from './friends.service';
import { AddFriendDto } from './add-friend.dto';

@Controller('friends')
@UseGuards(JwtAuthGuard)
export class FriendsController {
  constructor(private readonly friendsService: FriendsService) {}

  @Post('add')
  addFriend(@Req() req, @Body() dto: AddFriendDto) {
    return this.friendsService.addFriend(req.user.sub, dto.username);
  }

  @Get('show')
  async showFriends(@Req() req) {
  const userId = req.user.sub;
  return this.friendsService.getAllFriends(userId);
  }
}