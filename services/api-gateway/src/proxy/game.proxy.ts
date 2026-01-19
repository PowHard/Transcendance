// import { Controller, All, Get, Req } from "@nestjs/common";
// import type { Request } from 'express';
// import { HttpService } from '../common/http.service';

// // @Controller('game')
// // export class GameProxyController {
// //     constructor(private readonly http: HttpService) {}

// //     @Get('health')
// //     health() {
// //         return { ok: true, service: 'game-service' };
// //     }

// //     @All('*')
// //     async proxy(@Req() req: Request) {
// //         req.url = req.url.replace(/^\/game/, '');
// //         return this.http.forward(
// //             req,
// //             process.env.GAME_SERVICE_URL as string
// //         );
// //     }
// // }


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

import { Controller, All, Req, Res } from '@nestjs/common';
import type { Request, Response } from 'express';
import { HttpService } from '../common/http.service';

@Controller('game')
export class GameProxyController {
  constructor(private readonly http: HttpService) {}

  @All('*')
  async proxy(@Req() req: Request, @Res() res: Response) {
    const baseUrl = process.env.GAME_SERVICE_URL!;
    const upstream = await this.http.forward(req, baseUrl);
    const text = await upstream.text();

    res.status(upstream.status);
    upstream.headers.forEach((value, key) => res.setHeader(key, value));
    res.send(text);
  }
}
