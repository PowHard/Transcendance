import { Injectable } from "@nestjs/common";

@Injectable()
export class HttpService {
    async forward(req: any, target: string) {
        const url = target + req.originalUrl.replace(/^\/api/, '');
        console.log('Forwarding to:', url, 'body:', req.body);
        const res = await fetch(url, {
            method: req.method,
            //headers: req.headers,
            headers: {
            'Content-Type': 'application/json',
          },
           // body: ['GET', 'HEAD'].includes(req.method) ? undefined : req.body,
           body: ['GET', 'HEAD'].includes(req.method) ? undefined : JSON.stringify(req.body),
        });
        return res.json();
    }
}

