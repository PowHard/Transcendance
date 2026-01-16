import { Module } from "@nestjs/common";
import { PrismaModule } from "../prisma/prisma.module";
import { MetricsController } from "./metrics/metrics.controller";
import { GameModule } from "./game/game.module";
import { AuthModule } from './auth/auth.module';
import { LoggerModule } from "nestjs-pino";


@Module({
  imports: [ LoggerModule.forRoot({
    pinoHttp: {
      level: process.env.NODE_ENV === 'production' ? 'info' : 'debug',
    },
  }),
    PrismaModule, GameModule, AuthModule],
  controllers: [MetricsController],
})
export class AppModule {}
