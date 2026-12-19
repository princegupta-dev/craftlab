import { Controller, Param, Post, Req, UseGuards } from '@nestjs/common';
import { AuthGuard, AuthenticatedRequest } from '../auth/auth.guard';
import { ProgressService } from './progress.service';

@Controller()
@UseGuards(AuthGuard)
export class ProgressController {
  constructor(private readonly progress: ProgressService) {}

  @Post('learning-paths/:pathSlug/enroll')
  enroll(@Req() request: AuthenticatedRequest, @Param('pathSlug') pathSlug: string) {
    return this.progress.enroll(request.user!, pathSlug);
  }

  @Post('learning-paths/:pathSlug/progress')
  getProgress(@Req() request: AuthenticatedRequest, @Param('pathSlug') pathSlug: string) {
    return this.progress.getProgress(request.user!, pathSlug);
  }

  @Post('learning-paths/:pathSlug/challenges/:challengeSlug/start')
  startChallenge(@Req() request: AuthenticatedRequest, @Param('pathSlug') pathSlug: string, @Param('challengeSlug') challengeSlug: string) {
    return this.progress.startChallenge(request.user!, pathSlug, challengeSlug);
  }
}
