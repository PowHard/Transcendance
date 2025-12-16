import { Controller, All, Get, Req } from "@nestjs/common";
import type { Request } from 'express';
import { HttpService } from '../common/http.service';

@Controller('api/users')
export class UserProxyController {
    constructor(private readonly http: HttpService) {}

    @Get('health')
    health() {
        return { ok: true, service: 'user-service' };
    }

    @Get()
    async root(@Req() req: Request) {
        return this.http.forward(req, process.env.USER_SERVICE_URL as string);
    }

    @All('*')
    async proxy(@Req() req: Request) {
        return this.http.forward(req, process.env.USER_SERVICE_URL as string);
    }
}