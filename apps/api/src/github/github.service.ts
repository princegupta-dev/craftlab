import { ConflictException, Injectable, NotFoundException, ServiceUnavailableException, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { createHmac, randomBytes, timingSafeEqual } from 'node:crypto';
import { Repository } from 'typeorm';
import { User } from '../auth/user.entity';
import { Challenge } from '../learning-paths/challenge.entity';
import { GithubRepository } from './github-repository.entity';
import { Submission } from './submission.entity';
import { ConnectRepositoryDto, CreateSubmissionDto } from './github.dto';
import { GithubInstallation } from './github-installation.entity';
import { GithubWebhookDelivery } from './github-webhook-delivery.entity';

@Injectable()
export class GithubService {
  constructor(
    @InjectRepository(GithubRepository) private readonly repositories: Repository<GithubRepository>,
    @InjectRepository(Submission) private readonly submissions: Repository<Submission>,
    @InjectRepository(Challenge) private readonly challenges: Repository<Challenge>,
    @InjectRepository(GithubInstallation) private readonly installations: Repository<GithubInstallation>,
    @InjectRepository(GithubWebhookDelivery) private readonly deliveries: Repository<GithubWebhookDelivery>,
    @InjectRepository(User) private readonly users: Repository<User>,
  ) {}

  async connect(user: User, dto: ConnectRepositoryDto) {
    const fullName = dto.fullName.trim().toLowerCase();
    const existing = await this.repositories.findOne({ where: { user: { id: user.id }, fullName } });
    if (existing) throw new ConflictException('This repository is already connected');
    const [owner, name] = fullName.split('/');
    const repository = await this.repositories.save(this.repositories.create({ user, fullName, owner, name, defaultBranch: dto.defaultBranch ?? 'main', installationId: null, githubId: null, isPrivate: null, verifiedAt: null, lastVerifiedCommitSha: null, installation: null }));
    return { id: repository.id, fullName: repository.fullName, defaultBranch: repository.defaultBranch, status: 'connected' };
  }

  list(user: User) {
    return this.repositories.find({ where: { user: { id: user.id } }, order: { connectedAt: 'DESC' } });
  }

  async submit(user: User, dto: CreateSubmissionDto) {
    const repository = await this.repositories.findOne({ where: { id: dto.repositoryId, user: { id: user.id } } });
    if (!repository) throw new NotFoundException('Connected repository not found');
    if (!repository.verifiedAt || repository.lastVerifiedCommitSha !== dto.commitSha.toLowerCase()) {
      throw new ConflictException('The repository commit has not been verified by a signed GitHub push webhook');
    }
    const challenge = await this.challenges.findOne({ where: { slug: dto.challengeSlug }, relations: { phase: true } });
    if (!challenge) throw new NotFoundException('Challenge not found');
    const existing = await this.submissions.findOne({ where: { challenge: { id: challenge.id }, repository: { id: repository.id }, commitSha: dto.commitSha } });
    if (existing) return { id: existing.id, status: existing.status, duplicate: true };
    const submission = await this.submissions.save(this.submissions.create({ user, repository, challenge, commitSha: dto.commitSha.toLowerCase(), status: 'pending' }));
    return { id: submission.id, status: submission.status, duplicate: false, commitSha: submission.commitSha };
  }

  listSubmissions(user: User) {
    return this.submissions.find({ where: { user: { id: user.id } }, relations: { repository: true, challenge: true }, order: { createdAt: 'DESC' } });
  }

  installUrl(user: User) {
    const slug = process.env.GITHUB_APP_SLUG;
    if (!slug) throw new ServiceUnavailableException('GITHUB_APP_SLUG is not configured');
    const secret = process.env.GITHUB_APP_STATE_SECRET;
    if (!secret) throw new ServiceUnavailableException('GITHUB_APP_STATE_SECRET is not configured');
    const payload = Buffer.from(JSON.stringify({ userId: user.id, issuedAt: Date.now(), nonce: randomBytes(16).toString('hex') })).toString('base64url');
    const signature = createHmac('sha256', secret).update(payload).digest('base64url');
    return { url: `https://github.com/apps/${slug}/installations/new?state=${payload}.${signature}` };
  }

  async completeInstallation(installationId: string, state: string) {
    const secret = process.env.GITHUB_APP_STATE_SECRET;
    if (!secret) throw new ServiceUnavailableException('GITHUB_APP_STATE_SECRET is not configured');
    const [payload, signature] = state.split('.');
    if (!payload || !signature) throw new UnauthorizedException('Invalid GitHub installation state');
    const expected = createHmac('sha256', secret).update(payload).digest('base64url');
    const actualBuffer = Buffer.from(signature);
    const expectedBuffer = Buffer.from(expected);
    if (actualBuffer.length !== expectedBuffer.length || !timingSafeEqual(actualBuffer, expectedBuffer)) throw new UnauthorizedException('Invalid GitHub installation state');
    let parsed: { userId?: string; issuedAt?: number };
    try { parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as { userId?: string; issuedAt?: number }; } catch { throw new UnauthorizedException('Invalid GitHub installation state'); }
    if (!parsed.userId || !parsed.issuedAt || Date.now() - parsed.issuedAt > 10 * 60 * 1000) throw new UnauthorizedException('Expired GitHub installation state');
    const user = await this.users.findOneBy({ id: parsed.userId });
    if (!user) throw new UnauthorizedException('Installation user not found');
    let installation = await this.installations.findOne({ where: { installationId } });
    if (!installation) installation = this.installations.create({ installationId, accountLogin: 'pending-webhook', accountType: 'User', user });
    installation.user = user;
    await this.installations.save(installation);
    return { connected: true, installationId };
  }

  async handleWebhook(headers: { signature?: string; delivery?: string; event?: string }, rawBody: Buffer) {
    const secret = process.env.GITHUB_WEBHOOK_SECRET;
    if (!secret) throw new ServiceUnavailableException('GITHUB_WEBHOOK_SECRET is not configured');
    if (!headers.signature || !headers.delivery || !headers.event) throw new UnauthorizedException('Missing GitHub webhook headers');
    const expected = `sha256=${createHmac('sha256', secret).update(rawBody).digest('hex')}`;
    const actualBuffer = Buffer.from(headers.signature);
    const expectedBuffer = Buffer.from(expected);
    if (actualBuffer.length !== expectedBuffer.length || !timingSafeEqual(actualBuffer, expectedBuffer)) throw new UnauthorizedException('Invalid GitHub webhook signature');
    const duplicate = await this.deliveries.findOneBy({ deliveryId: headers.delivery });
    if (duplicate) return { received: true, duplicate: true };
    const delivery = await this.deliveries.save(this.deliveries.create({ deliveryId: headers.delivery, event: headers.event, status: 'received' }));
    const payload = JSON.parse(rawBody.toString('utf8')) as { action?: string; installation?: { id: number }; repository?: { id: number; full_name: string; name: string; owner: { login: string }; private: boolean; default_branch: string }; after?: string };
    if (headers.event !== 'push' || !payload.repository || !payload.after) {
      delivery.status = 'ignored'; await this.deliveries.save(delivery); return { received: true, ignored: true };
    }
    const installation = payload.installation?.id ? await this.installations.findOne({ where: { installationId: String(payload.installation.id) }, relations: { user: true } }) : null;
    let repository = await this.repositories.findOne({ where: { fullName: payload.repository.full_name.toLowerCase() }, relations: { installation: { user: true }, user: true } });
    if (repository && installation && repository.user.id !== installation.user.id) {
      delivery.status = 'ignored'; await this.deliveries.save(delivery); return { received: true, ignored: true };
    }
    if (!repository && installation) {
      repository = this.repositories.create({ user: installation.user, fullName: payload.repository.full_name.toLowerCase(), defaultBranch: payload.repository.default_branch, installationId: String(payload.installation!.id), installation, githubId: null, owner: null, name: null, isPrivate: null, verifiedAt: null, lastVerifiedCommitSha: null });
    }
    if (!repository) {
      delivery.status = 'ignored'; await this.deliveries.save(delivery); return { received: true, ignored: true };
    }
    repository.githubId = String(payload.repository.id);
    repository.owner = payload.repository.owner.login;
    repository.name = payload.repository.name;
    repository.isPrivate = payload.repository.private;
    repository.defaultBranch = payload.repository.default_branch;
    repository.installationId = payload.installation ? String(payload.installation.id) : repository.installationId;
    if (installation) repository.installation = installation;
    repository.verifiedAt = new Date();
    repository.lastVerifiedCommitSha = payload.after.toLowerCase();
    await this.repositories.save(repository);
    delivery.status = 'processed'; await this.deliveries.save(delivery);
    return { received: true, processed: true, repositoryId: repository.id, commitSha: repository.lastVerifiedCommitSha };
  }
}
