import 'dotenv/config';

import { ValidationPipe } from '@nestjs/common';
import { AppModule } from './app.module.js';
import { HttpAdapterHost, NestFactory } from '@nestjs/core';
import { PrismaExceptionFilter } from './prisma/prisma-exception.filter.js';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
    }),
  );

  app.useGlobalFilters(
    new PrismaExceptionFilter(app.get(HttpAdapterHost)),
  );
  await app.listen(process.env.PORT ?? 3000);
}

await bootstrap();