import { Module } from '@nestjs/common';
import { UserProxyController } from './user.proxy';
import { GameProxyController } from './game.proxy';
import { HttpService } from '../common/http.service';

@Module({
    controllers: [UserProxyController, GameProxyController],
    providers: [HttpService],
    exports: [HttpService],
})
export class ProxyModule {}


//login -> /auth/login
//signup -> /auth/signup
//game -> /game/*