import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ConfigService } from '@nestjs/config';

import { AppConfig } from '../config/app-config.type';
import { API_KEY_ONLY } from './api-key.decorator';

@Injectable()
export class ApiKeyGuard implements CanActivate {
  constructor(
    private readonly reflector: Reflector,
    private readonly configService: ConfigService<AppConfig>,
  ) {}

  canActivate(context: ExecutionContext): boolean {
    const isApiKeyRequired = this.reflector.getAllAndOverride<boolean>(
      API_KEY_ONLY,
      [context.getHandler(), context.getClass()],
    );

    // If the decorator isn't present, allow access
    if (!isApiKeyRequired) {
      return true;
    }

    const request = context
      .switchToHttp()
      .getRequest<{ headers: Record<string, string> }>();
    const apiKey = request.headers['x-api-key'];
    const secret = this.configService.get<string>('apiKey', {
      infer: true,
    });

    if (apiKey !== secret) {
      throw new UnauthorizedException('Invalid or missing API Key');
    }

    return true;
  }
}
