import { Controller, Get } from '@nestjs/common';

@Controller()
export class HealthController {
    @Get('health')
    health() {
        console.log('🟢 user-service: /health called');

        return {
        service: 'user-service',
        status: 'ok',
        }; //we do this with DB for the real project
    }
}
