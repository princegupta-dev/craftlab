import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LearningPathsController } from './learning-paths.controller';
import { LearningPathsService } from './learning-paths.service';
import { LearningPath } from './learning-path.entity';
import { LearningPathVersion } from './learning-path-version.entity';
import { Phase } from './phase.entity';
import { Challenge } from './challenge.entity';
import { ChallengeResource } from './challenge-resource.entity';

@Module({
  imports: [TypeOrmModule.forFeature([LearningPath, LearningPathVersion, Phase, Challenge, ChallengeResource])],
  controllers: [LearningPathsController],
  providers: [LearningPathsService],
})
export class LearningPathsModule {}

