// import { Controller, All, Get, Req } from "@nestjs/common";
// import { Post, Body } from "@nestjs/common";
// import type { Request } from 'express';
// import { HttpService } from '../common/http.service';

// @Controller('auth')
// export class UserProxyController {
//   constructor(private readonly http: HttpService) {}

//   @Get('health')
//   health() {
//     return { ok: true, service: 'user-service' };
//   }

//   @All('*path')
//   async proxyAuth(@Req() req: Request) {
//     return this.http.forward(
//       req,
//       process.env.USER_SERVICE_URL as string,
//     );
//   }
// }

import { Controller, All, Req, Res, Get } from '@nestjs/common';
import { HttpService } from '../common/http.service';
import type { Request, Response } from 'express';

@Controller()
export class UserProxyController {
  constructor(private readonly http: HttpService) {}

  @Get('health')
  health() {
    return { ok: true, service: 'user-service' };
  }

  @All('auth/*')
  async proxyAuth(@Req() req: Request, @Res() res: Response) {
    await this.forwardRequest(req, res);
  }
  @All('2fa/*')
  async proxy2FA(@Req() req: Request, @Res() res: Response) {
    await this.forwardRequest(req, res);
  }

  @All('update/*')
  async proxyUpdate(@Req() req: Request, @Res() res: Response) {
    await this.forwardRequest(req, res);
  }

  @All('friends/*')
  async proxyFriends(@Req() req: Request, @Res() res: Response) {
    await this.forwardRequest(req, res);
  }

  private async forwardRequest(req: Request, res: Response) {
    try {
      const fetchRes = await this.http.forward(req, process.env.USER_SERVICE_URL!);
      let data;
      const contentType = fetchRes.headers.get('content-type') || '';
      if (contentType.includes('application/json')) {
        data = await fetchRes.json();
      } else {
        data = await fetchRes.text();
      }
      res.status(fetchRes.status).send(data);
    } catch (err) {
      console.error('Proxy error:', err);
      res.status(500).json({ message: 'Proxy error' });
    }
  }
}