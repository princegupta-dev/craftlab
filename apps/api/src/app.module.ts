import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { resolve } from 'node:path';
import { HealthModule } from './health/health.module';
import { LearningPathsModule } from './learning-paths/learning-paths.module';
import { LearningPath } from './learning-paths/learning-path.entity';
import { LearningPathVersion } from './learning-paths/learning-path-version.entity';
import { Phase } from './learning-paths/phase.entity';
import { Challenge } from './learning-paths/challenge.entity';
import { ChallengeResource } from './learning-paths/challenge-resource.entity';
import { User } from './auth/user.entity';
import { Session } from './auth/session.entity';
import { Enrollment } from './progress/enrollment.entity';
import { ChallengeProgress } from './progress/challenge-progress.entity';
import { AuthModule } from './auth/auth.module';
import { ProgressModule } from './progress/progress.module';
import { GithubModule } from './github/github.module';
import { GithubRepository } from './github/github-repository.entity';
import { Submission } from './github/submission.entity';
import { GithubInstallation } from './github/github-installation.entity';
import { GithubWebhookDelivery } from './github/github-webhook-delivery.entity';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true, envFilePath: resolve(__dirname, '../../../.env') }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres' as const,
        url: config.getOrThrow<string>('DATABASE_URL'),
        entities: [LearningPath, LearningPathVersion, Phase, Challenge, ChallengeResource, User, Session, Enrollment, ChallengeProgress, GithubRepository, Submission, GithubInstallation, GithubWebhookDelivery],
        migrations: ['dist/database/migrations/*.js'],
        synchronize: false,
        migrationsRun: false,
      }),
    }),
    HealthModule,
    LearningPathsModule,
    AuthModule,
    ProgressModule,
    GithubModule,
  ],
})
export class AppModule {}
