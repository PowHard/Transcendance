import { Controller, All, Get, Req } from "@nestjs/common";
import type { Request } from 'express';
import { HttpService } from '../common/http.service';

@Controller('game')
export class GameProxyController {
    constructor(private readonly http: HttpService) {}

    @Get('health')
    health() {
        return { ok: true, service: 'game-service' };
    }

    @All('*path')
    async proxy(@Req() req: Request) {
        return this.http.forward(req, process.env.GAME_SERVICE_URL as string);
    }
}