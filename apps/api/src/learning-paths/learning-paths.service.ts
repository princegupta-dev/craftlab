import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import type { ChallengeDetail, LearningPathSummary } from '@craftlab/contracts';
import { LearningPath } from './learning-path.entity';
import { Challenge } from './challenge.entity';

@Injectable()
export class LearningPathsService {
  constructor(
    @InjectRepository(LearningPath)
    private readonly learningPaths: Repository<LearningPath>,
    @InjectRepository(Challenge)
    private readonly challenges: Repository<Challenge>,
  ) {}

  async findAll(): Promise<LearningPathSummary[]> {
    const paths = await this.learningPaths.find({
      relations: { versions: { phases: true } },
      where: { versions: { status: 'published' } },
    });

    return paths.map((path) => this.toSummary(path));
  }

  async findChallenge(pathSlug: string, challengeSlug: string): Promise<ChallengeDetail> {
    const challenge = await this.challenges
      .createQueryBuilder('challenge')
      .innerJoinAndSelect('challenge.phase', 'phase')
      .innerJoinAndSelect('phase.learningPathVersion', 'version')
      .innerJoinAndSelect('version.learningPath', 'path')
      .leftJoinAndSelect('challenge.resources', 'resource')
      .where('path.slug = :pathSlug', { pathSlug })
      .andWhere('version.status = :status', { status: 'published' })
      .andWhere('challenge.slug = :challengeSlug', { challengeSlug })
      .getOne();

    if (!challenge) {
      throw new NotFoundException(`Challenge '${challengeSlug}' was not found`);
    }

    return {
      id: challenge.id,
      slug: challenge.slug,
      title: challenge.title,
      description: challenge.description,
      status: challenge.status as ChallengeDetail['status'],
      phase: { number: challenge.phase.number, title: challenge.phase.title },
      resources: (challenge.resources ?? []).sort((a, b) => a.position - b.position).map((resource) => ({
        type: resource.type,
        title: resource.title,
        content: resource.content,
        position: resource.position,
      })),
    };
  }

  async findBySlug(slug: string): Promise<LearningPathSummary> {
    const learningPath = await this.learningPaths.findOne({
      relations: { versions: { phases: true } },
      where: { slug, versions: { status: 'published' } },
    });

    if (!learningPath) {
      throw new NotFoundException(`Learning path '${slug}' was not found`);
    }

    return this.toSummary(learningPath);
  }

  private toSummary(path: LearningPath): LearningPathSummary {
    const version = path.versions[0];
    return {
      id: version.id,
      slug: path.slug,
      title: version.title,
      description: version.description,
      phaseCount: version.phases.length,
      estimatedDays: version.estimatedDays ?? undefined,
    };
  }
}

