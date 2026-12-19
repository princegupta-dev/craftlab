import { Column, Entity, JoinColumn, ManyToOne, OneToMany, Unique } from 'typeorm';
import { LearningPathVersion } from './learning-path-version.entity';
import { Challenge } from './challenge.entity';

@Entity({ name: 'phases' })
@Unique('uq_phases_version_number', ['learningPathVersion', 'number'])
export class Phase {
  @Column({ type: 'uuid', primary: true, generated: 'uuid' })
  id!: string;

  @Column({ type: 'integer' })
  number!: number;

  @Column({ type: 'varchar', length: 200 })
  title!: string;

  @Column({ type: 'text' })
  description!: string;

  @ManyToOne(() => LearningPathVersion, (version) => version.phases, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'learning_path_version_id' })
  learningPathVersion!: LearningPathVersion;

  @OneToMany(() => Challenge, (challenge) => challenge.phase)
  challenges!: Challenge[];
}
