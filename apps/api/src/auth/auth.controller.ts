import { Body, Controller, Get, Post, Req, Res, UseGuards } from '@nestjs/common';
import { Request, Response } from 'express';
import { AuthService } from './auth.service';
import { CredentialsDto } from './auth.dto';
import { AuthGuard } from './auth.guard';

@Controller('auth')
export class AuthController {
  constructor(private readonly auth: AuthService) {}

  @Post('register')
  async register(@Body() body: CredentialsDto, @Res({ passthrough: true }) response: Response) {
    return this.withSessionCookie(response, await this.auth.register(body.email, body.password));
  }

  @Post('login')
  async login(@Body() body: CredentialsDto, @Res({ passthrough: true }) response: Response) {
    return this.withSessionCookie(response, await this.auth.login(body.email, body.password));
  }

  @Post('logout')
  @UseGuards(AuthGuard)
  async logout(@Req() request: Request, @Res({ passthrough: true }) response: Response) {
    const token = request.cookies?.[AuthService.cookieName()] as string | undefined;
    if (token) await this.auth.revokeToken(token);
    response.clearCookie(AuthService.cookieName());
    return { status: 'ok' };
  }

  @Get('me')
  @UseGuards(AuthGuard)
  me(@Req() request: Request & { user?: { id: string; email: string } }) {
    return { user: request.user && { id: request.user.id, email: request.user.email } };
  }

  private withSessionCookie(response: Response, session: { token: string; expiresAt: Date; user: unknown }) {
    response.cookie(AuthService.cookieName(), session.token, {
      httpOnly: true,
      sameSite: 'lax',
      secure: process.env.NODE_ENV === 'production',
      expires: session.expiresAt,
      path: '/',
    });
    return { user: session.user, expiresAt: session.expiresAt };
  }
}
