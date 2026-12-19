import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';
import { Request } from 'express';
import { AuthService } from './auth.service';
import { User } from './user.entity';

type AuthenticatedRequest = Request & { user?: User };

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly auth: AuthService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const bearer = request.headers.authorization?.startsWith('Bearer ')
      ? request.headers.authorization.slice(7)
      : undefined;
    const token = request.cookies?.[AuthService.cookieName()] as string | undefined ?? bearer;
    if (!token) throw new UnauthorizedException('Authentication required');
    request.user = await this.auth.validateToken(token);
    return true;
  }
}

export type { AuthenticatedRequest };
