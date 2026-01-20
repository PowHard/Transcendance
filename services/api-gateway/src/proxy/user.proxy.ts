import { Controller, Req, Res, Get, Delete, Post, Patch, Put, All } from '@nestjs/common';
import { HttpService } from '../common/http.service';
import type { Request, Response } from 'express';
import { Buffer } from 'node:buffer';
import { Readable } from 'stream';

@Controller()
export class UserProxyController {
  constructor(private readonly http: HttpService) {}

  @Get('health')
  health() {
    return { ok: true, service: 'user-service' };
  }

  @All('2fa/*')
  async proxy2FA(@Req() req: Request, @Res() res: Response) {
    await this.forwardRequest(req, res);
  }
  @All('2fa/*')
  async proxy2FA(@Req() req: Request, @Res() res: Response) {
    await this.forwardRequest(req, res);
  }

  @Post('auth/signup')
  async signup(@Req() req: Request, @Res() res: Response) {
    await this.forwardRequest(req, res);
  }

  @Post('auth/login')
  async login(@Req() req: Request, @Res() res: Response) {
    await this.forwardRequest(req, res);
  }
  
  @Post('auth/logout')
  async logout(@Req() req: Request, @Res() res: Response) {
    await this.forwardRequest(req, res);
  }

  @Get('auth/me')
  async getMe(@Req() req: Request, @Res() res: Response) {
    await this.forwardRequest(req, res);
  }

  @Patch('update/username')
  async updateUsername(@Req() req: Request, @Res() res: Response) {
    await this.forwardRequest(req, res);
  }

  @Patch('update/email')
  async updateEmail(@Req() req: Request, @Res() res: Response) {
    await this.forwardRequest(req, res);
  }

  @Post('friends/add')
  async addFriend(@Req() req: Request, @Res() res: Response) {
    await this.forwardRequest(req, res);
  }

  @Get('friends/show')
  async showFriends(@Req() req: Request, @Res() res: Response) {
    await this.forwardRequest(req, res);
  }

  @Delete('account/me')
  async deleteMyAccount(@Req() req: Request, @Res() res: Response) {
    await this.forwardRequest(req, res);
  }
  
  @Get('avatar/me')
    async getMyAvatar(@Req() req: Request, @Res() res: Response) {
      const targetUrl = `${process.env.USER_SERVICE_URL}${req.originalUrl}`;
      await this.forwardRequestWithImage(req, res, targetUrl);
    }
  
  @Put('avatar/me')
    async uploadAvatar(@Req() req: Request, @Res() res: Response) {
      const targetUrl = `${process.env.USER_SERVICE_URL}${req.originalUrl}`;
      await this.forwardRequestWithImage(req, res, targetUrl);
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

  private async forwardRequestWithImage(req: Request, res: Response, targetUrl: string) {
        // console.log("[Proxy] Forwarding request:", req.method, req.url);
        // console.log("[Proxy] Headers:", req.headers);
    try {
      const headers: any = { ...req.headers };
      delete headers['host'];
      let body: any = undefined;
      if (req.method !== 'GET' && req.method !== 'HEAD') {
        if (req.headers['content-type']?.startsWith('multipart/form-data')) {
          body = req;
        } else {
          body = JSON.stringify(req.body);
          headers['content-type'] = 'application/json';
        }
      }

      const fetchRes = await fetch(targetUrl, {
        method: req.method,
        headers,
        body,
        duplex: req.method !== 'GET' && req.method !== 'HEAD' ? 'half' : undefined,
      } as RequestInit & { duplex?: 'half' });

      res.status(fetchRes.status);
      const contentType = fetchRes.headers.get('content-type');
      if (contentType) res.setHeader('Content-Type', contentType);

      if (contentType?.includes('application/json')) {
        const data = await fetchRes.json();
        return res.json(data);
      }

      if (fetchRes.body) {
        const reader = fetchRes.body.getReader();
        const stream = new Readable({
          async read() {
            try {
              const { done, value } = await reader.read();
              if (done) this.push(null);
              else this.push(Buffer.from(value));
            } catch (err) {
              this.destroy(err);
            }
          },
        });
        stream.pipe(res);
      } else {
        res.end();
      }
    } catch (err) {
      console.error('[Proxy] Error:', err);
      res.status(500).json({ message: 'Proxy error' });
    }
  }
}