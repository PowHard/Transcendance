import { Controller, All, Req, Res } from '@nestjs/common';
import type { Request, Response } from 'express';
import { HttpService } from '../common/http.service';

@Controller('game')
export class GameProxyController {
  constructor(private readonly http: HttpService) {}

  @All('*path')
  async proxy(@Req() req: Request, @Res() res: Response) {
    const baseUrl = process.env.GAME_SERVICE_URL!;
    const upstream = await this.http.forward(req, baseUrl);
    const text = await upstream.text();

    res.status(upstream.status);
    upstream.headers.forEach((value, key) => res.setHeader(key, value));
    res.send(text);
  }
}
