import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module';
import { LearningPath } from '../learning-paths/learning-path.entity';
import { Challenge } from '../learning-paths/challenge.entity';
import { Enrollment } from './enrollment.entity';
import { ChallengeProgress } from './challenge-progress.entity';
import { ProgressService } from './progress.service';
import { ProgressController } from './progress.controller';

@Module({
  imports: [AuthModule, TypeOrmModule.forFeature([LearningPath, Challenge, Enrollment, ChallengeProgress])],
  controllers: [ProgressController],
  providers: [ProgressService],
})
export class ProgressModule {}
