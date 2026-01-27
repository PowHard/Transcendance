import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as express from 'express';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.use(express.json());
  app.enableCors({
    origin: 'http://localhost:5173',
    credentials: true,
  })
  await app.listen(3000, '0.0.0.0');
//   console.log('API Gateway running on port 3000');
}
bootstrap();
