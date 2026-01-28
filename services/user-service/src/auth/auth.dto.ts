import { IsEmail, IsString, MinLength, MaxLength, Matches } from 'class-validator';

// Validates the request body for POST /auth/signup endpoint.
export class SignupDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(3)
  @MaxLength(20)
  username: string;

  @IsString()
  @MinLength(6)
  password: string;
}

// Validates the request body for POST /auth/login endpoint.
export class LoginDto {
 @IsEmail()
 email: string;

 @IsString()
 @MinLength(6, {
    message: 'Password must be at least 6 characters long',
  })
  @Matches(/\d/, {
    message: 'Password must contain at least one number',
  })
  @Matches(/[A-Za-z]/, {
    message: 'Password must contain at least one letter',
  })
  @Matches(/[A-Z]/, {
    message: 'Password must contain at least one uppercase letter',
  })
  @Matches(/[!@?#$%^&*]/, {
    message: 'Password must contain at least one special character',
  })
  password: string;
}
