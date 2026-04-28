import { registerAs } from '@nestjs/config';
import {
  IsEnum,
  IsInt,
  IsOptional,
  IsString,
  IsUrl,
  Max,
  Min,
} from 'class-validator';

import packageJson from '../../package.json';
import validateConfig from '../common/validateConfig';
import { AppConfig } from './app-config.type';

enum Environment {
  Development = 'development',
  Production = 'production',
  Test = 'test',
}

class EnvironmentVariablesValidator {
  @IsEnum(Environment)
  @IsOptional()
  NODE_ENV: Environment;

  @IsInt()
  @Min(0)
  @Max(65535)
  @IsOptional()
  APP_PORT: number;

  @IsUrl({ require_tld: false })
  @IsOptional()
  BASE_URL: string;

  @IsString()
  APP_NAME: string;

  @IsString()
  API_KEY: string;
}

export default registerAs<AppConfig>('', () => {
  validateConfig(process.env, EnvironmentVariablesValidator);

  const port = process.env.APP_PORT
    ? parseInt(process.env.APP_PORT, 10)
    : process.env.PORT
      ? parseInt(process.env.PORT, 10)
      : 3000;

  return {
    port,
    nodeEnv: process.env.NODE_ENV || 'development',
    name: process.env.APP_NAME || 'Ottonova Cities',
    baseUrl: process.env.BASE_URL || `http://localhost:${port}`,
    version: packageJson.version,
    apiKey: process.env.API_KEY || '',
  };
});
