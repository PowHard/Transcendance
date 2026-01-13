import { Injectable, BadRequestException } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import { GameResultDto } from "./game-result.dto";
import { MatchWinner } from "@prisma/client";

@Injectable()
export class GameService {
  constructor(private readonly prisma: PrismaService) {}

  async saveGameResult(userId: string, dto: GameResultDto) {
    if (dto.player1Score === dto.player2Score) {
      throw new BadRequestException("Draw games are not allowed");
    }

    const isPlayer1Winner = dto.player1Score > dto.player2Score;
    const winner = isPlayer1Winner
      ? MatchWinner.PLAYER1
      : MatchWinner.PLAYER2;

    await this.prisma.$transaction([
      this.prisma.gameMatch.create({
        data: {
          player1Id: userId,
          player2Name: dto.player2Name,
          player1Score: dto.player1Score,
          player2Score: dto.player2Score,
          winner,
          gameType: "pong",
        },
      }),

      this.prisma.userStats.upsert({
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
      }),
    ]);
    return { success: true };
  }
}

