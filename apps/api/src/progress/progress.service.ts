import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { User } from '../auth/user.entity';
import { LearningPath } from '../learning-paths/learning-path.entity';
import { Challenge } from '../learning-paths/challenge.entity';
import { Enrollment } from './enrollment.entity';
import { ChallengeProgress } from './challenge-progress.entity';

@Injectable()
export class ProgressService {
  constructor(
    private readonly dataSource: DataSource,
    @InjectRepository(LearningPath) private readonly paths: Repository<LearningPath>,
    @InjectRepository(Challenge) private readonly challenges: Repository<Challenge>,
    @InjectRepository(Enrollment) private readonly enrollments: Repository<Enrollment>,
    @InjectRepository(ChallengeProgress) private readonly progress: Repository<ChallengeProgress>,
  ) {}

  async enroll(user: User, pathSlug: string) {
    const path = await this.paths.findOne({ where: { slug: pathSlug }, relations: { versions: true } });
    if (!path) throw new NotFoundException(`Learning path '${pathSlug}' was not found`);
    const existing = await this.enrollments.findOne({ where: { user: { id: user.id }, learningPath: { id: path.id } } });
    if (existing) throw new ConflictException('You are already enrolled in this learning path');

    const challenges = await this.challenges.createQueryBuilder('challenge')
      .innerJoinAndSelect('challenge.phase', 'phase')
      .innerJoinAndSelect('phase.learningPathVersion', 'version')
      .innerJoinAndSelect('version.learningPath', 'path')
      .where('path.id = :pathId', { pathId: path.id })
      .andWhere('version.status = :status', { status: 'published' })
      .andWhere('challenge.status = :challengeStatus', { challengeStatus: 'published' })
      .orderBy('phase.number', 'ASC')
      .getMany();

    const enrollment = await this.dataSource.transaction(async (manager) => {
      const created = await manager.save(Enrollment, manager.create(Enrollment, { user, learningPath: path }));
      await manager.save(ChallengeProgress, challenges.map((challenge, index) => manager.create(ChallengeProgress, {
        enrollment: created,
        challenge,
        status: index === 0 ? 'available' : 'locked',
        startedAt: null,
        completedAt: null,
      })));
      return created;
    });
    return { id: enrollment.id, pathSlug, status: 'active' };
  }

  async getProgress(user: User, pathSlug: string) {
    const enrollment = await this.enrollments.findOne({
      where: { user: { id: user.id }, learningPath: { slug: pathSlug } },
      relations: { learningPath: true, challengeProgress: { challenge: { phase: true } } },
    });
    if (!enrollment) throw new NotFoundException('Enrollment not found');
    return {
      enrollmentId: enrollment.id,
      pathSlug: enrollment.learningPath.slug,
      challenges: enrollment.challengeProgress.map((item) => ({
        slug: item.challenge.slug,
        title: item.challenge.title,
        phase: item.challenge.phase.number,
        status: item.status,
        startedAt: item.startedAt,
        completedAt: item.completedAt,
      })),
    };
  }

  async startChallenge(user: User, pathSlug: string, challengeSlug: string) {
    const item = await this.progress.findOne({
      where: { enrollment: { user: { id: user.id }, learningPath: { slug: pathSlug } }, challenge: { slug: challengeSlug } },
      relations: { enrollment: true, challenge: true },
    });
    if (!item) throw new NotFoundException('Challenge progress not found');
    if (item.status === 'locked') throw new ConflictException('This challenge is still locked');
    if (item.status === 'available') {
      item.status = 'in_progress';
      item.startedAt = new Date();
      await this.progress.save(item);
    }
    return { slug: item.challenge.slug, status: item.status, startedAt: item.startedAt };
  }
}
