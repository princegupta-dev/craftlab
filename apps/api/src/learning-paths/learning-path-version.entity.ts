import { Column, Entity, JoinColumn, ManyToOne, OneToMany, Unique } from 'typeorm';
import { LearningPath } from './learning-path.entity';
import { Phase } from './phase.entity';

@Entity({ name: 'learning_path_versions' })
@Unique('uq_learning_path_versions_path_version', ['learningPath', 'version'])
export class LearningPathVersion {
  @Column({ type: 'uuid', primary: true, generated: 'uuid' })
  id!: string;

  @Column({ type: 'integer' })
  version!: number;

  @Column({ type: 'varchar', length: 200 })
  title!: string;

  @Column({ type: 'text' })
  description!: string;

  @Column({ name: 'estimated_days', type: 'integer', nullable: true })
  estimatedDays!: number | null;

  @Column({ type: 'varchar', length: 20, default: 'draft' })
  status!: string;

  @ManyToOne(() => LearningPath, (path) => path.versions, { onDelete: 'RESTRICT' })
  @JoinColumn({ name: 'learning_path_id' })
  learningPath!: LearningPath;

  @OneToMany(() => Phase, (phase) => phase.learningPathVersion)
  phases!: Phase[];
}
