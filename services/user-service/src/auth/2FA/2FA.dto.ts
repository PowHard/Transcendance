import { IsString, IsNotEmpty, Length, Matches } from 'class-validator';

export class Verify2FACodeDto
{
	@IsString()
	@IsNotEmpty()
	@Length(6, 6)
	@Matches(/^\d{6}$/) //Only digit
	code: string;
}
