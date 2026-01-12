import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import { GameResultDto } from "./game-result.dto";

@Injectable()
export class GameService {
    constructor(private readonly prisma: PrismaService) {}

    async saveGameResult(userId: number, dto: GameResultDto) {
        const isPlayer1Winner = dto.player1Score > dto.player2Score;

        await this.prisma.gameMatch.create({
            data: {
                player1Id: userId,
                player2Name: dto.player2Name,
                player1Score: dto.player1Score,
                player2Score: dto.player2Score,
                winner: isPlayer1Winner ? "PLAYER1" : "PLAYER2",
                gameType: "pong",
            },
        });

        await this.prisma.userStats.upsert({
            where: { userId },
            update: {
                games: { increment: 1 },
                wins: isPlayer1Winner ? { increment: 1 } : undefined,
                losses: !isPlayer1Winner ? { increment: 1 } : undefined,
            },
            create: {
                userId,
                games: 1,
                wins: isPlayer1Winner ? 1 : 0,
                losses: isPlayer1Winner ? 0 : 1,
            },
        });

        return { sucess: true };
    }
}
