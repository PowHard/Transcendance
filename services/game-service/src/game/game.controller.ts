import { Body, Controller, Get, Post, Req, UseGuards } from "@nestjs/common";
import { GameResultDto } from "./game-result.dto";
import { JwtAuthGuard } from "../auth/jwt.guard";
import { GameService } from "./game.service";

@Controller('game')
export class GameController {
  constructor(private readonly gameService: GameService) {}

  @Get('health')
  health() {
    return { ok: true, service: "game-service" };
  }

  @UseGuards(JwtAuthGuard)
  @Post('result')
  async saveResult(@Req() req: any, @Body() dto: GameResultDto) {
    return this.gameService.saveGameResult(req.user.id, dto);
  }

  @UseGuards(JwtAuthGuard)
  @Get('stats')
  async getStats(@Req() req: any) {
    return this.gameService.getUserStats(String(req.user.id));
  }

  @UseGuards(JwtAuthGuard)
  @Get('matches')
  async getMatches(@Req() req: any) {
    return this.gameService.getUserMatches(String(req.user.id));
  }

}
