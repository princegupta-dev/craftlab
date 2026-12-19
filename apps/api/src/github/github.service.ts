import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../auth/user.entity';
import { Challenge } from '../learning-paths/challenge.entity';
import { GithubRepository } from './github-repository.entity';
import { Submission } from './submission.entity';
import { ConnectRepositoryDto, CreateSubmissionDto } from './github.dto';

@Injectable()
export class GithubService {
  constructor(
    @InjectRepository(GithubRepository) private readonly repositories: Repository<GithubRepository>,
    @InjectRepository(Submission) private readonly submissions: Repository<Submission>,
    @InjectRepository(Challenge) private readonly challenges: Repository<Challenge>,
  ) {}

  async connect(user: User, dto: ConnectRepositoryDto) {
    const fullName = dto.fullName.trim().toLowerCase();
    const existing = await this.repositories.findOne({ where: { user: { id: user.id }, fullName } });
    if (existing) throw new ConflictException('This repository is already connected');
    const repository = await this.repositories.save(this.repositories.create({ user, fullName, defaultBranch: dto.defaultBranch ?? 'main', installationId: null }));
    return { id: repository.id, fullName: repository.fullName, defaultBranch: repository.defaultBranch, status: 'connected' };
  }

  list(user: User) {
    return this.repositories.find({ where: { user: { id: user.id } }, order: { connectedAt: 'DESC' } });
  }

  async submit(user: User, dto: CreateSubmissionDto) {
    const repository = await this.repositories.findOne({ where: { id: dto.repositoryId, user: { id: user.id } } });
    if (!repository) throw new NotFoundException('Connected repository not found');
    const challenge = await this.challenges.findOne({ where: { slug: dto.challengeSlug }, relations: { phase: true } });
    if (!challenge) throw new NotFoundException('Challenge not found');
    const existing = await this.submissions.findOne({ where: { challenge: { id: challenge.id }, repository: { id: repository.id }, commitSha: dto.commitSha } });
    if (existing) return { id: existing.id, status: existing.status, duplicate: true };
    const submission = await this.submissions.save(this.submissions.create({ user, repository, challenge, commitSha: dto.commitSha.toLowerCase(), status: 'pending' }));
    return { id: submission.id, status: submission.status, duplicate: false, commitSha: submission.commitSha };
  }
}
