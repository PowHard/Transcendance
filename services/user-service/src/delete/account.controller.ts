import { Controller, Delete, Req, HttpException, HttpStatus, UseGuards } from '@nestjs/common';
import type { Request } from 'express';
import { JwtAuthGuard } from '../auth/auth.guard';
import { AccountService } from './account.service';

@Controller('account')
@UseGuards(JwtAuthGuard)
export class AccountController {
  constructor(private readonly accountService: AccountService) {}

  @Delete('me')
  async deleteMyAccount(@Req() req: any) {
    const userId = req.user.id;
    if (!userId) throw new HttpException('Not authenticated', HttpStatus.UNAUTHORIZED);

    return await this.accountService.deleteAccount(userId);
  }
}
