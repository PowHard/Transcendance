import { Injectable } from "@nestjs/common";

@Injectable()
export class HttpService {
    async forward(req: any, target: string) {
        const url = target + req.originalUrl.replace(/^\api\/\w+/, '');
        const res = await fetch(url, {
            method: req.method,
            headers: req.headers,
            body: ['GET', 'HEAD'].includes(req.method) ? undefined : req.body,
        });
        return res.json();
    }
}