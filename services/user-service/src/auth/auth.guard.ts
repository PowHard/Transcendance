import { Injectable } from '@nestjs/common';
import { AuthGuard } from '@nestjs/passport';

// Guard that protects routes requiring authentication.
@Injectable()
export class JwtAuthGuard extends AuthGuard('jwt') {}

/*
 	- Intercepts incoming requests before they reach the controller.
    - Triggers JwtStrategy to validate the Bearer token.
    - If valid: populates req.user with JWT payload and allows access.
  	- If invalid/missing: returns HTTP 401 Unauthorized. 
*/
