import { Column, Entity, JoinColumn, ManyToOne, OneToMany, PrimaryGeneratedColumn, Unique } from 'typeorm';
import { User } from '../auth/user.entity';
import { LearningPath } from '../learning-paths/learning-path.entity';
import { ChallengeProgress } from './challenge-progress.entity';

@Entity({ name: 'enrollments' })
@Unique('uq_enrollments_user_path', ['user', 'learningPath'])
export class Enrollment {
  @PrimaryGeneratedColumn('uuid') id!: string;
  @Column({ name: 'created_at', type: 'timestamptz', default: () => 'CURRENT_TIMESTAMP' }) createdAt!: Date;
  @ManyToOne(() => User, (user) => user.enrollments, { onDelete: 'CASCADE' }) @JoinColumn({ name: 'user_id' }) user!: User;
  @ManyToOne(() => LearningPath, { onDelete: 'RESTRICT' }) @JoinColumn({ name: 'learning_path_id' }) learningPath!: LearningPath;
  @OneToMany(() => ChallengeProgress, (progress) => progress.enrollment) challengeProgress!: ChallengeProgress[];
}
