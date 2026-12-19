import 'reflect-metadata';
import { DataSource } from 'typeorm';
import { LearningPath } from '../learning-paths/learning-path.entity';
import { LearningPathVersion } from '../learning-paths/learning-path-version.entity';
import { Phase } from '../learning-paths/phase.entity';
import { Challenge } from '../learning-paths/challenge.entity';
import { CreateLearningContent1710000000000 } from './migrations/1710000000000-create-learning-content';

export default new DataSource({
  type: 'postgres',
  url: process.env.DATABASE_URL,
  entities: [LearningPath, LearningPathVersion, Phase, Challenge],
  migrations: [CreateLearningContent1710000000000],
  synchronize: false,
});
