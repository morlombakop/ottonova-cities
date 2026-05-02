import { Logger } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

import { ConfigService } from '@nestjs/config';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { useContainer } from 'class-validator';

import { AppConfig } from './config/app-config.type';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.setGlobalPrefix('api');

  useContainer(app.select(AppModule), { fallbackOnErrors: true });

  const configService: ConfigService<AppConfig> = app.get(
    ConfigService<AppConfig>,
  );

  app.enableShutdownHooks();

  const options = new DocumentBuilder()
    .setTitle('API')
    .setDescription('API docs')
    .setVersion('1.0')
    .build();

  const documentFactory = () => SwaggerModule.createDocument(app, options);
  SwaggerModule.setup('docs', app, documentFactory);

  const port = configService.getOrThrow('port', { infer: true });
  app.enableCors();
  await app.listen(port);

  const url = configService.getOrThrow('baseUrl', { infer: true });
  Logger.log(`Application is running on: ${url}`);
}

bootstrap();
