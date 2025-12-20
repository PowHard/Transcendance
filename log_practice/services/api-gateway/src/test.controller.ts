import { Controller, Get } from '@nestjs/common';
import { UserProxy } from './proxy/user.proxy';

@Controller()
export class TestController {
  constructor(
    private readonly userProxy: UserProxy,
  ) {}

  @Get('test')
  async test() {
    console.log('🔵 API Gateway: /test called');

    const user = await this.userProxy.health();

    console.log('🔵 API Gateway: responses received');

    return {
      from: 'api-gateway',
      user,
    };
  }
}



//for game
// import { Controller, Get } from '@nestjs/common';
// import { GameProxy } from './proxy/game.proxy';

// @Controller()
// export class TestController {
//   constructor(
//     private readonly gameProxy: GameProxy,
//   ) {}

//   @Get('test')
//   async test() {
//     console.log('🔵 API Gateway: /test called');

//     const game = await this.gameProxy.health();

//     console.log('🔵 API Gateway: responses received');

//     return {
//       from: 'api-gateway',
//       game,
//     };
//   }
// }
