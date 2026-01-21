import { Module } from "@nestjs/common";
import { GameController } from "./game.controller";
import { GameService } from "./game.service";
import { PrismaService } from "../../prisma/prisma.service";
import { PongGateway } from "./pong/pong.gatewat";

@Module({
    controllers: [GameController],
    providers: [GameService, PrismaService, PongGateway],
})
export class GameModule {}