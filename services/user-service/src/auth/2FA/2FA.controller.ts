import { Controller, Post, UseGuards, Body, Req } from '@nestjs/common';
import { Request } from 'express';
import { JwtAuthGuard } from '../auth.guard';
import { TwoFAService } from './2FA.service';
import { Verify2FADto, Login2FADto } from './2FA.dto';
/**
 * @decorator @Post('enable') - Maps to POST /2fa/enable.
 * @decorator @UseGuards(JwtAuthGuard) - Requires valid JWT token.
 * @decorator @Req() - Injects Express request object.
 * @decorator @Body() - Extracts and validates request body as Verify2FADto.
 */

// Express Request with JWT user payload.
interface AuthenticatedRequest extends Request {
  user: { sub: string; email: string };
}

// HTTP controller for 2FA routes.
@Controller('2fa')
export class TwoFAController {
  constructor(private twoFAService: TwoFAService) {}

  /**
   * @brief Initiates 2FA setup for authenticated user.
   * @route POST /2fa/enable
   * @returns QR code and secret for setup.
   */
  @Post('enable')
  @UseGuards(JwtAuthGuard)
  enable2FA(@Req() req: AuthenticatedRequest) {
    return this.twoFAService.enable2FA(req.user.sub);
  }

  /**
   * @brief Verifies TOTP code and activates 2FA.
   * @returns Success confirmation.
   */
  @Post('verify')
  @UseGuards(JwtAuthGuard)
  verify2FA(@Req() req: AuthenticatedRequest, @Body() dto: Verify2FADto) {
    return this.twoFAService.verify2FA(req.user.sub, dto.code);
  }

  /**
   * @brief Disables 2FA for authenticated user.
   * @returns Success confirmation.
   */
  @Post('disable')
  @UseGuards(JwtAuthGuard)
  disable2FA(@Req() req: AuthenticatedRequest) {
    return this.twoFAService.disable2FA(req.user.sub);
  }

  /**
   * @brief Completes login with 2FA verification.
   * @returns JWT access token.
   */
  @Post('login')
  loginWith2FA(@Body() dto: Login2FADto) {
    return this.twoFAService.loginWith2FA(dto.userId, dto.code);
  }
}
