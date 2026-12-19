import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, Unique } from 'typeorm';
import { User } from '../auth/user.entity';
import { GithubRepository } from './github-repository.entity';
import { Challenge } from '../learning-paths/challenge.entity';

@Entity({ name: 'submissions' })
@Unique('uq_submissions_challenge_repo_sha', ['challenge', 'repository', 'commitSha'])
export class Submission {
  @PrimaryGeneratedColumn('uuid') id!: string;
  @Column({ name: 'commit_sha', type: 'varchar', length: 64 }) commitSha!: string;
  @Column({ type: 'varchar', length: 20, default: 'pending' }) status!: 'pending' | 'evaluating' | 'passed' | 'failed';
  @Column({ name: 'created_at', type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' }) createdAt!: Date;
  @ManyToOne(() => User, { onDelete: 'CASCADE' }) @JoinColumn({ name: 'user_id' }) user!: User;
  @ManyToOne(() => GithubRepository, { onDelete: 'RESTRICT' }) @JoinColumn({ name: 'repository_id' }) repository!: GithubRepository;
  @ManyToOne(() => Challenge, { onDelete: 'RESTRICT' }) @JoinColumn({ name: 'challenge_id' }) challenge!: Challenge;
}
