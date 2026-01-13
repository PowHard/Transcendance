import { Injectable } from '@nestjs/common';
import { authenticator } from 'otplib'; // TOTP
import * as QRCode from 'qrcode'; // Generate Qrcode
import { TwoFAService } from './2FA/2FA.service';

@Injectable()
export class TwoFAService {
  generateSecret() {}
  verifyToken() {}
  generateQRcode() {}
}
