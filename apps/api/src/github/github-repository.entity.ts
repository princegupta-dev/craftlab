import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, Unique } from 'typeorm';
import { User } from '../auth/user.entity';

@Entity({ name: 'github_repositories' })
@Unique('uq_github_repositories_user_full_name', ['user', 'fullName'])
export class GithubRepository {
  @PrimaryGeneratedColumn('uuid') id!: string;
  @Column({ name: 'full_name', type: 'varchar', length: 200 }) fullName!: string;
  @Column({ name: 'default_branch', type: 'varchar', length: 100, default: 'main' }) defaultBranch!: string;
  @Column({ name: 'installation_id', type: 'varchar', length: 100, nullable: true }) installationId!: string | null;
  @Column({ name: 'connected_at', type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' }) connectedAt!: Date;
  @ManyToOne(() => User, { onDelete: 'CASCADE' }) @JoinColumn({ name: 'user_id' }) user!: User;
}
