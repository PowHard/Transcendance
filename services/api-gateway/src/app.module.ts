import { Module } from '@nestjs/common';
import { ProxyModule } from './proxy/proxy.module';
import { MetricsController } from './metrics/metrics.controller';

@Module({
  imports: [ProxyModule],
  controllers: [MetricsController],
})
export class AppModule {}
