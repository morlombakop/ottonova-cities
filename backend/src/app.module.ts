import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
// eslint-disable-next-line @typescript-eslint/no-unused-vars
import { APP_GUARD, Reflector } from '@nestjs/core';

import { CitiesModule } from './cities/cities.module';
import { ApiKeyGuard } from './common/api-key.guard';
import appConfig from './config/app.config';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      load: [appConfig],
      envFilePath: '.env',
    }),
    CitiesModule,
  ],
  providers: [
    {
      provide: APP_GUARD,
      useClass: ApiKeyGuard,
    },
  ],
})
export class AppModule {}
