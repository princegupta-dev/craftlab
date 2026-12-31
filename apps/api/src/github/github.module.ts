import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from '../auth/auth.module';
import { Challenge } from '../learning-paths/challenge.entity';
import { GithubRepository } from './github-repository.entity';
import { Submission } from './submission.entity';
import { GithubInstallation } from './github-installation.entity';
import { GithubWebhookDelivery } from './github-webhook-delivery.entity';
import { GithubController } from './github.controller';
import { GithubService } from './github.service';
import { GithubWebhookController } from './github-webhook.controller';
import { GithubInstallationController } from './github-installation.controller';
import { User } from '../auth/user.entity';

@Module({
  imports: [AuthModule, TypeOrmModule.forFeature([GithubRepository, Submission, Challenge, GithubInstallation, GithubWebhookDelivery, User])],
  controllers: [GithubController, GithubWebhookController, GithubInstallationController],
  providers: [GithubService],
})
export class GithubModule {}
