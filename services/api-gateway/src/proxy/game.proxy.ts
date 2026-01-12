// import { Controller, All, Get, Req } from "@nestjs/common";
// import type { Request } from 'express';
// import { HttpService } from '../common/http.service';

// @Controller('game')
// export class GameProxyController {
//     constructor(private readonly http: HttpService) {}

//     @Get('health')
//     health() {
//         return { ok: true, service: 'game-service' };
//     }

//     @All('*')
//     async proxy(@Req() req: Request) {
//         req.url = req.url.replace(/^\/game/, '');
//         return this.http.forward(
//             req,
//             process.env.GAME_SERVICE_URL as string
//         );
//     }
// }


// @Controller("game")
// export class GameProxyController {
//   constructor(private readonly http: HttpService) {}

//   @Get("health")
//   health() {
//     return { ok: true, service: "game-service" };
//   }

//   @All("*path")
//   async proxy(@Req() req: Request) {
//     const path = (req as any).params.path ?? "";
//     req.url = path ? `/${path}` : "/";

//     return this.http.forward(
//       req,
//       process.env.GAME_SERVICE_URL as string
//     );
//   }
// }

import { All, Controller, Req, Res } from "@nestjs/common";
import type { Request, Response } from "express";

@Controller("game")
export class GameProxyController {
  @All("*")
  async proxy(@Req() req: Request, @Res() res: Response) {
    const targetUrl = `http://game-service:3000${req.originalUrl}`;

    const fetchRes = await fetch(targetUrl, {
      method: req.method,
      headers: {
        ...req.headers,
        host: undefined, // VERY IMPORTANT
      },
      body:
        req.method === "GET" || req.method === "HEAD"
          ? undefined
          : JSON.stringify(req.body),
    });

    const text = await fetchRes.text();

    res.status(fetchRes.status);
    res.send(text);
  }
}
