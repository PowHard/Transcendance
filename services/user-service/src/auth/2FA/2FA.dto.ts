import { IsString, Length } from 'class-validator';

// DTO for enabling 2FA.
export class Enable2FADto {
  @IsString()
  userId: string;
}

// DTO for verifying TOTP code.
export class Verify2FADto {
  @IsString()
  @Length(6, 6)
  code: string;
}

// DTO for completing login with 2FA.
export class Login2FADto {
  @IsString()
  userId: string;

  @IsString()
  @Length(6, 6)
  code: string;
}
