import { Module } from '@nestjs/common';
import { TwoFAService } from './2FA.service';

@Module({
  providers: [TwoFAService], // Save Service
  exports: [TwoFAService], // Service available in other files
})
export class TwoFAService {}
