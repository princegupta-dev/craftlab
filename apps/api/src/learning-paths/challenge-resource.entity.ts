import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, Unique } from 'typeorm';
import { Challenge } from './challenge.entity';

@Entity({ name: 'challenge_resources' })
@Unique('uq_challenge_resources_type_position', ['challenge', 'type', 'position'])
export class ChallengeResource {
  @PrimaryGeneratedColumn('uuid') id!: string;
  @Column({ type: 'varchar', length: 30 }) type!: 'requirements' | 'theory' | 'hint' | 'acceptance_criteria';
  @Column({ type: 'varchar', length: 200 }) title!: string;
  @Column({ type: 'text' }) content!: string;
  @Column({ type: 'integer' }) position!: number;
  @ManyToOne(() => Challenge, (challenge) => challenge.resources, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'challenge_id' }) challenge!: Challenge;
}
