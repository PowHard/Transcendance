import { Injectable } from '@nestjs/common';

@Injectable()
export class UserProxy {
async health() {
    const url = `${process.env.USER_SERVICE_URL}/health`;

    for (let i = 0; i < 10; i++) {
        try {
        console.log(`🔵 API Gateway → user-service (attempt ${i + 1})`);
        const res = await fetch(url);
        return await res.json();
        } catch (e) {
        await new Promise(r => setTimeout(r, 1000));
        }
    }
    throw new Error("user-service not reachable");
    }
}
