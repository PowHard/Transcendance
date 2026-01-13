import { Module } from "@nestjs/common";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { PrismaModule } from "../prisma/prisma.module";
import { MetricsController } from "./metrics/metrics.controller";
import { GameModule } from "./game/game.module";
import { AuthModule } from './auth/auth.module';


@Module({
  imports: [PrismaModule, GameModule, AuthModule],
  providers: [AppService],
  controllers: [MetricsController],
})
export class AppModule {}
