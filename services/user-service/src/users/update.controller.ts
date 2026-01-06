import { Body, Patch, Req, Controller, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/auth.guard';
import { UpdateService } from './update.service';
import { UpdateUsernameDto } from './updateUsername.dto';
import { UpdateEmailDto } from './updateEmail.dto';


@UseGuards(JwtAuthGuard)
@Controller('update')
export class UpdateController {
  constructor(private readonly updateService: UpdateService) {}

  @Patch('username')
  async updateUsername(@Req() req, @Body() dto: UpdateUsernameDto) {
    return this.updateService.updateUsername(req.user.sub, dto.username);
  }

  @Patch('email')
  async updateEmail(@Req() req, @Body() dto: UpdateEmailDto) {
    return this.updateService.updateEmail(req.user.sub, dto.email);
  }
}

