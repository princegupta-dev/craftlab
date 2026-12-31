import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, Unique } from 'typeorm';
import { User } from '../auth/user.entity';
import { GithubInstallation } from './github-installation.entity';

@Entity({ name: 'github_repositories' })
@Unique('uq_github_repositories_user_full_name', ['user', 'fullName'])
export class GithubRepository {
  @PrimaryGeneratedColumn('uuid') id!: string;
  @Column({ name: 'full_name', type: 'varchar', length: 200 }) fullName!: string;
  @Column({ name: 'default_branch', type: 'varchar', length: 100, default: 'main' }) defaultBranch!: string;
  @Column({ name: 'installation_id', type: 'varchar', length: 100, nullable: true }) installationId!: string | null;
  @Column({ name: 'github_id', type: 'varchar', length: 100, nullable: true }) githubId!: string | null;
  @Column({ type: 'varchar', length: 100, nullable: true }) owner!: string | null;
  @Column({ type: 'varchar', length: 100, nullable: true }) name!: string | null;
  @Column({ name: 'is_private', type: 'boolean', nullable: true }) isPrivate!: boolean | null;
  @Column({ name: 'verified_at', type: 'timestamptz', nullable: true }) verifiedAt!: Date | null;
  @Column({ name: 'last_verified_commit_sha', type: 'varchar', length: 64, nullable: true }) lastVerifiedCommitSha!: string | null;
  @Column({ name: 'connected_at', type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' }) connectedAt!: Date;
  @ManyToOne(() => User, { onDelete: 'CASCADE' }) @JoinColumn({ name: 'user_id' }) user!: User;
  @ManyToOne(() => GithubInstallation, (installation) => installation.repositories, { nullable: true, onDelete: 'SET NULL' })
  @JoinColumn({ name: 'github_installation_id' }) installation!: GithubInstallation | null;
}
