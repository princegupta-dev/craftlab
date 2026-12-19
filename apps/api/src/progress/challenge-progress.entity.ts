import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, Unique } from 'typeorm';
import { Enrollment } from './enrollment.entity';
import { Challenge } from '../learning-paths/challenge.entity';

@Entity({ name: 'challenge_progress' })
@Unique('uq_challenge_progress_enrollment_challenge', ['enrollment', 'challenge'])
export class ChallengeProgress {
  @PrimaryGeneratedColumn('uuid') id!: string;
  @Column({ type: 'varchar', length: 20, default: 'locked' }) status!: 'locked' | 'available' | 'in_progress' | 'completed';
  @Column({ name: 'started_at', type: 'timestamptz', nullable: true }) startedAt!: Date | null;
  @Column({ name: 'completed_at', type: 'timestamptz', nullable: true }) completedAt!: Date | null;
  @ManyToOne(() => Enrollment, (enrollment) => enrollment.challengeProgress, { onDelete: 'CASCADE' }) @JoinColumn({ name: 'enrollment_id' }) enrollment!: Enrollment;
  @ManyToOne(() => Challenge, { onDelete: 'RESTRICT' }) @JoinColumn({ name: 'challenge_id' }) challenge!: Challenge;
}
