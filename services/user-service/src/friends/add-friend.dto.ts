import { IsString, MinLength } from 'class-validator';

export class AddFriendDto {
  @IsString()
  @MinLength(1)
  username: string;
}