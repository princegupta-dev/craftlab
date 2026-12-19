import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { LearningPathVersion } from './learning-path-version.entity';

@Entity({ name: 'learning_paths' })
export class LearningPath {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'varchar', length: 100, unique: true })
  slug!: string;

  @OneToMany(() => LearningPathVersion, (version) => version.learningPath)
  versions!: LearningPathVersion[];
}
