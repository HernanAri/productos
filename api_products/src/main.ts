import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import 'dotenv/config';
import { ValidationPipe } from '@nestjs/common';
import * as multer from 'multer';
import * as bodyParser from 'body-parser';
const multer = require('multer');


const PORT = process.env.PORT || 3000;

async function bootstrap() {
  const app = await NestFactory.create(AppModule, { cors: true });

const storage = multer.memoryStorage();
const uploadMiddleware = multer({ storage });
app.use(uploadMiddleware.any()); 

  app.useGlobalPipes(new ValidationPipe());
  app.enableCors();
  app.use(bodyParser.json({ limit: '100mb' }));
  await app.listen(PORT);
}
bootstrap();
