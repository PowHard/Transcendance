import { Controller, All, Get, Req } from "@nestjs/common";
import { Post, Body } from "@nestjs/common";
import type { Request } from 'express';
import { HttpService } from '../common/http.service';

@Controller('auth')
export class UserProxyController {
  constructor(private readonly http: HttpService) {}

  @Get('health')
  health() {
    return { ok: true, service: 'user-service' };
  }

  @All('*path')
  async proxyAuth(@Req() req: Request) {
    return this.http.forward(
      req,
      process.env.USER_SERVICE_URL as string,
    );
  }
}
