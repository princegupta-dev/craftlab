import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import { AuthGuard, AuthenticatedRequest } from '../auth/auth.guard';
import { ConnectRepositoryDto, CreateSubmissionDto } from './github.dto';
import { GithubService } from './github.service';

@Controller('github')
@UseGuards(AuthGuard)
export class GithubController {
  constructor(private readonly github: GithubService) {}
  @Post('repositories') connect(@Req() req: AuthenticatedRequest, @Body() body: ConnectRepositoryDto) { return this.github.connect(req.user!, body); }
  @Get('repositories') list(@Req() req: AuthenticatedRequest) { return this.github.list(req.user!); }
  @Get('install-url') installUrl(@Req() req: AuthenticatedRequest) { return this.github.installUrl(req.user!); }
  @Get('submissions') submissions(@Req() req: AuthenticatedRequest) { return this.github.listSubmissions(req.user!); }
  @Post('submissions') submit(@Req() req: AuthenticatedRequest, @Body() body: CreateSubmissionDto) { return this.github.submit(req.user!, body); }
}
