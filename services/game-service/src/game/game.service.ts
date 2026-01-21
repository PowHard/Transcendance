import { Injectable, BadRequestException } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import { GameResultDto } from "./game-result.dto";
import { MatchWinner } from "@prisma/client";

@Injectable()
export class GameService {
  constructor(private readonly prisma: PrismaService) {
    console.log("GAME DB URL:", process.env.DATABASE_URL);//debug
  }

  async saveGameResult(userId: string, dto: GameResultDto) {
    if (dto.player1Score === dto.player2Score) {
      throw new BadRequestException("Draw games are not allowed");
    }

    console.log("SAVING GAME RESULT FOR USER:", userId);//DEBUG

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

  async getUserStats(userId: string | number) {
    const uid = String(userId);

    console.log("GAME-SERVICE DATABASE_URL:", process.env.DATABASE_URL);
    console.log("QUERYING USER STATS FOR:", uid);

    const stats = await this.prisma.userStats.findUnique({
      where: { userId: uid },
    });

    console.log("RAW STATS RESULT:", stats);

    return {
      games: stats?.games ?? 0,
      wins: stats?.wins ?? 0,
      losses: stats?.losses ?? 0,
      winRate:
        stats && stats.games > 0
          ? Math.round((stats.wins / stats.games) * 100)
          : 0,
    };
  }

  async getUserMatches(userId: string) {
    return this.prisma.gameMatch.findMany({
      where: { player1Id: userId },
      orderBy: { createdAt: "desc" },
      take: 20,
    });
  }

}

