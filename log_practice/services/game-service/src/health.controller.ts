import { Controller, Get } from '@nestjs/common';

@Controller()
export class HealthController {
    @Get('health')
    health() {
        console.log('🟣 game-service: /health called');

        return {
        service: 'game-service',
        status: 'ok',
        };
    }
}
