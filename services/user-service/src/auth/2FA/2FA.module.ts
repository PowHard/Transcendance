import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { TwoFAController } from './2FA.controller';
import { TwoFAService } from './2FA.service';

// NestJS module for 2FA features.
@Module({
  imports: [
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'dev_secret',
      signOptions: { expiresIn: '1d' },
    }),
  ],
  controllers: [TwoFAController],
  providers: [TwoFAService],
  exports: [TwoFAService],
})
export class TwoFAModule {}
