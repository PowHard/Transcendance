import { IsString, IsNotEmpty, Length, Matches } from 'class-validator';

// export class Verify2FACodeDto {
//   @IsString()
//   @Length(6, 6)
//   @IsNotEmpty()
//   @Matches(/^\d{6}$/) //Only digit
//   code: string;
// } TEMP

// export class Enable2FADto {
//   @IsString()
//   userId: string;
// } TEMP

export class Verify2FADto {
  @IsString()
  @Length(6, 6) // Code ToTP => 6 digits
  code: string;
}

// export class Login2FADto {
//   @IsString()
//   userId: string;

//   @IsString()
//   @Length(6, 6)
//   code: string;
// } TEMP