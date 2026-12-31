import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, Unique } from 'typeorm';
import { User } from '../auth/user.entity';
import { GithubRepository } from './github-repository.entity';

@Entity({ name: 'github_installations' })
@Unique('uq_github_installations_installation_id', ['installationId'])
export class GithubInstallation {
  @PrimaryGeneratedColumn('uuid') id!: string;
  @Column({ name: 'installation_id', type: 'varchar', length: 100 }) installationId!: string;
  @Column({ name: 'account_login', type: 'varchar', length: 200 }) accountLogin!: string;
  @Column({ name: 'account_type', type: 'varchar', length: 30 }) accountType!: string;
  @Column({ name: 'created_at', type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' }) createdAt!: Date;
  @Column({ name: 'updated_at', type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' }) updatedAt!: Date;
  @ManyToOne(() => User, { onDelete: 'CASCADE' }) @JoinColumn({ name: 'user_id' }) user!: User;
  @OneToMany(() => GithubRepository, (repository) => repository.installation) repositories!: GithubRepository[];
}
