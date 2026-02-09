import { createParamDecorator, ExecutionContext } from '@nestjs/common';

export const Domain = createParamDecorator(
  (data: unknown, ctx: ExecutionContext): string => {
    const request = ctx.switchToHttp().getRequest();

    // Try to get domain from various headers
    const host =
      request.headers.host ||
      request.headers['x-forwarded-host'] ||
      request.headers['x-original-host'] ||
      'localhost';

    // Remove port if present and return clean domain
    return host.split(':')[0];
  },
);
