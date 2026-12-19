import { Column, Entity, JoinColumn, ManyToOne, Unique } from 'typeorm';
import { Phase } from './phase.entity';

@Entity({ name: 'challenges' })
@Unique('uq_challenges_phase_slug', ['phase', 'slug'])
export class Challenge {
  @Column({ type: 'uuid', primary: true, generated: 'uuid' })
  id!: string;

  @Column({ type: 'varchar', length: 100 })
  slug!: string;

  @Column({ type: 'varchar', length: 200 })
  title!: string;

  @Column({ type: 'text' })
  description!: string;

  @Column({ type: 'varchar', length: 20, default: 'draft' })
  status!: string;

  @ManyToOne(() => Phase, (phase) => phase.challenges, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'phase_id' })
  phase!: Phase;
}
