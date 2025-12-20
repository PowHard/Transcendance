import { Injectable } from '@nestjs/common';

@Injectable()
export class GameProxy {
    async health() {
        console.log('🔵 API Gateway → game-service');

        const res = await fetch(
        `${process.env.GAME_SERVICE_URL}/health`
        );

        return res.json();
    }
}
