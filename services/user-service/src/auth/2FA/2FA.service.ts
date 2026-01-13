import { Injectable } from '@nestjs/common';
import { authenticator } from 'otplib'; // TOTP
import * as QRCode from 'qrcode'; // Generate Qrcode
import { TwoFAService } from './2FA/2FA.service';
import { Enable2FADto } from './2FA.dto';

// @Injectable()
// export class TwoFAService {
//   generateSecret() {}
//   verifyToken() {}
//   generateQRcode() {}

//   }
// }
/*
add method
	enable2FA()
	verify2FA()
	disable2FA()
	loginWith2FA()
*/
