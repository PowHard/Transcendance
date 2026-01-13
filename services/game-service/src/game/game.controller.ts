import { Body, Controller, Get, Post, Req, UseGuards } from "@nestjs/common";
import { GameResultDto } from "./game-result.dto";
import { JwtAuthGuard } from "../auth/jwt.guard";
import { GameService } from "./game.service";

@Controller("game")
export class GameController {
  constructor(private readonly gameService: GameService) {}

  @Get("health")
  health() {
    return { ok: true, service: "game-service" };
  }

  @UseGuards(JwtAuthGuard)
  @Post("result")
  async saveResult(@Req() req: any, @Body() dto: GameResultDto) {
    return this.gameService.saveGameResult(req.user.id, dto);
  }
}
