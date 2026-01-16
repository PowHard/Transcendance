import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import * as express from 'express'; // import για express
import { Logger } from 'nestjs-pino';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    bufferLogs: true,
  });
  app.useLogger(app.get(Logger));
  //add 1 lines in practice
  app.use(express.json()); // <- προσθέτουμε για να έχει req.body
  //end of new line
  app.enableCors({
    origin: 'http://localhost:5173',
    credentials: true,
  })
  await app.listen(3000, '0.0.0.0');
  const logger = app.get(Logger)
  console.log('API Gateway running on port 3000');
}
bootstrap();
