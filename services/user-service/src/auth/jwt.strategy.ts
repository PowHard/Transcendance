import { Injectable } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

//Structure of the decoded JWT payload.
type JwtPayload = { sub: string; email: string };
// //type JwtPayload = { sub: number; email: string };

// type JwtPayload = { sub: string; email: string };

// @Injectable()
// export class JwtStrategy extends PassportStrategy(Strategy) {
//     constructor() {
//         super({
//         jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
//         secretOrKey: process.env.JWT_SECRET || 'dev_secret',
//         });
//     }

//     async validate(payload: JwtPayload) {
//         // This becomes req.user
//         //return { id: payload.sub, email: payload.email };
//         return { sub: payload.sub, email: payload.email };
//     }
// }

// Passport strategy for JWT authentication.
@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      secretOrKey: process.env.JWT_SECRET || 'dev_secret',
    });
  }

  async validate(payload: JwtPayload) {
    return {
      id: payload.sub,
      email: payload.email,
    };
  }
}
