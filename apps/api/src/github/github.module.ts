import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module';
import { Challenge } from '../learning-paths/challenge.entity';
import { GithubRepository } from './github-repository.entity';
import { Submission } from './submission.entity';
import { GithubController } from './github.controller';
import { GithubService } from './github.service';

@Module({
  imports: [AuthModule, TypeOrmModule.forFeature([GithubRepository, Submission, Challenge])],
  controllers: [GithubController],
  providers: [GithubService],
})
export class GithubModule {}
