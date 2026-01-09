import { IsInt, IsString, Min, Max } from "class-validator";

//validates what frontend sends
export class GameResultDto {
    @IsString()
    player2Name: string;

    @IsInt()
    @Min(0)
    @Max(5)
    player1Score: number;

    @IsInt()
    @Min(0)
    @Max(5)
    player2Score: number;
}