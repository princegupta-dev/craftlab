import 'reflect-metadata';
import { config } from 'dotenv';
import { resolve } from 'node:path';
import { DataSource } from 'typeorm';

config({ path: resolve(__dirname, '../../../../.env') });

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error('DATABASE_URL is required. Add it to the repository-root .env before running migrations.');
}
import { LearningPath } from '../learning-paths/learning-path.entity';
import { LearningPathVersion } from '../learning-paths/learning-path-version.entity';
import { Phase } from '../learning-paths/phase.entity';
import { Challenge } from '../learning-paths/challenge.entity';
import { CreateLearningContent1710000000000 } from './migrations/1710000000000-create-learning-content';
import { CreateLearnerAccounts1710000001000 } from './migrations/1710000001000-create-learner-accounts';
import { CreateChallengeResources1710000002000 } from './migrations/1710000002000-create-challenge-resources';
import { ChallengeResource } from '../learning-paths/challenge-resource.entity';
import { GithubRepository } from '../github/github-repository.entity';
import { Submission } from '../github/submission.entity';
import { User } from '../auth/user.entity';
import { Session } from '../auth/session.entity';
import { Enrollment } from '../progress/enrollment.entity';
import { ChallengeProgress } from '../progress/challenge-progress.entity';
import { CreateGithubSubmissions1710000003000 } from './migrations/1710000003000-create-github-submissions';
import { GithubInstallation } from '../github/github-installation.entity';
import { GithubWebhookDelivery } from '../github/github-webhook-delivery.entity';
import { CreateGithubAppMetadata1710000004000 } from './migrations/1710000004000-create-github-app-metadata';

export default new DataSource({
  type: 'postgres',
  url: databaseUrl,
  entities: [LearningPath, LearningPathVersion, Phase, Challenge, ChallengeResource, User, Session, Enrollment, ChallengeProgress, GithubRepository, Submission, GithubInstallation, GithubWebhookDelivery],
  migrations: [CreateLearningContent1710000000000, CreateLearnerAccounts1710000001000, CreateChallengeResources1710000002000, CreateGithubSubmissions1710000003000, CreateGithubAppMetadata1710000004000],
  synchronize: false,
});
