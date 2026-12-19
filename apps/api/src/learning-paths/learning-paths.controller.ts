import { Controller, Get, Param } from '@nestjs/common';
import { LearningPathsService } from './learning-paths.service';

@Controller('learning-paths')
export class LearningPathsController {
  constructor(private readonly learningPathsService: LearningPathsService) {}

  @Get()
  findAll() {
    return this.learningPathsService.findAll();
  }

  @Get(':slug')
  findBySlug(@Param('slug') slug: string) {
    return this.learningPathsService.findBySlug(slug);
  }

  @Get(':slug/challenges/:challengeSlug')
  findChallenge(@Param('slug') slug: string, @Param('challengeSlug') challengeSlug: string) {
    return this.learningPathsService.findChallenge(slug, challengeSlug);
  }
}

