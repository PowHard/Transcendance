import { Injectable } from "@nestjs/common";
import type { Request } from "express";

@Injectable()
export class HttpService {
    async forward(req: Request, target: string) {
        const path = req.originalUrl.replace(/^\/api\/\w+/, "");
        const url = target + path;

        console.log("🟦 Gateway forward:");
        console.log("   method:", req.method);
        console.log("   from:", req.originalUrl);
        console.log("   to:", url);

        const headers = new Headers();
        for (const [k, v] of Object.entries(req.headers)) {
        if (!v) continue;
        if (k.toLowerCase() === "host") continue;
        if (k.toLowerCase() === "content-length") continue;
        headers.set(k, Array.isArray(v) ? v.join(",") : v);
        }

        let body: string | undefined;
        if (!["GET", "HEAD"].includes(req.method)) {
        body = typeof req.body === "string" ? req.body : JSON.stringify(req.body ?? {});
        if (!headers.has("content-type")) headers.set("content-type", "application/json");
        }

        const res = await fetch(url, { method: req.method, headers, body });

        const text = await res.text();
        console.log("🟦 Upstream status:", res.status);

        try {
        return JSON.parse(text);
        } catch {
        return { raw: text };
        }
    }
}
