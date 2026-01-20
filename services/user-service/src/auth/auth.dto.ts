import { IsEmail, IsString, MinLength } from 'class-validator';

// Validates the request body for POST /auth/signup endpoint.
export class SignupDto {
  @IsEmail()
  email: string;

  @IsString()
  @MinLength(6)
  password: string;
}

// Validates the request body for POST /auth/login endpoint.
export class LoginDto {
  @IsEmail()
  email: string;

  @IsString()
  password: string;
}
