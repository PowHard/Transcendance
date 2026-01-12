import { Body, Controller, Get, Post, Req, UseGuards } from "@nestjs/common";
import type { Request } from "express";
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
    @Post("result")
    async saveResult(@Req() req: Request, @Body() dto: GameResultDto) {
        const userId = (req as any).user.id;
        return this.gameService.saveGameResult(userId, dto);
    }


    // @Post("result")
    // async saveResult(@Body() dto: GameResultDto) {
    //     console.log("CONTROLLER HIT", dto);
    //     return this.gameService.saveGameResult(1, dto);
    // }


//     @UseGuards(JwtAuthGuard)
//     @Post('result')
//     async saveResult(@Req() req: Request, @Body() dto: GameResultDto) {
//         console.log("CONTROLLER HIT", dto);
//         console.log("REQ.USER", (req as any).user);

//         const userId = (req as any).user.id;
//         return this.gameService.saveGameResult(userId, dto);
//     }
}