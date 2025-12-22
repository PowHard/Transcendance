import { Controller, All, Get, Req } from "@nestjs/common";
import { Post, Body } from "@nestjs/common";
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

    @All('*path')
    async proxy(@Req() req: Request) {
        return this.http.forward(req, process.env.USER_SERVICE_URL as string);
    }
}

/*
@Controller('api/users')
export class UserProxyController {

  @Post('login')
  async login(@Body() body: any) {
    console.log("Received at gateway:", body); // Τυπώνει το request στο terminal του gateway

    // Επιστρέφει απλή απάντηση στο frontend
    return {
      message: "Request received by API Gateway!",
      receivedData: body
    };
  }
}
  */