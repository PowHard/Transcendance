import { Module } from '@nestjs/common';
import { ProxyModule } from './proxy/proxy.module';
import { MetricsController } from './metrics/metrics.controller';
import { LoggerModule } from 'nestjs-pino'

@Module({
  imports: [
    LoggerModule.forRoot({
      pinoHttp: {
        level: process.env.NODE_ENV === 'production' ? 'info' : 'debug',
      },
    }),
    ProxyModule],
  controllers: [MetricsController],
})
export class AppModule {}
