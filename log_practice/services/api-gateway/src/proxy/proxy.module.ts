import { Module } from '@nestjs/common';
import { UserProxy } from './user.proxy';

@Module({
    providers: [UserProxy],
    exports: [UserProxy],
})
export class ProxyModule {}

//for game
// import { Module } from '@nestjs/common';
// import { GameProxy } from './game.proxy';

// @Module({
//     providers: [GameProxy],
//     exports: [GameProxy],
// })
// export class ProxyModule {}
