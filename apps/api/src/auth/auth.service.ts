import { ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { createHash, randomBytes } from 'node:crypto';
import * as bcrypt from 'bcryptjs';
import { IsNull, Repository } from 'typeorm';
import { User } from './user.entity';
import { Session } from './session.entity';

const SESSION_COOKIE = 'craftlab_session';
const SESSION_TTL_MS = 1000 * 60 * 60 * 24 * 30;

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User) private readonly users: Repository<User>,
    @InjectRepository(Session) private readonly sessions: Repository<Session>,
  ) {}

  async register(email: string, password: string) {
    const normalizedEmail = email.trim().toLowerCase();
    const existing = await this.users.findOneBy({ email: normalizedEmail });
    if (existing) throw new ConflictException('An account with this email already exists');
    const user = await this.users.save(this.users.create({
      email: normalizedEmail,
      passwordHash: await bcrypt.hash(password, 12),
    }));
    return this.createSession(user);
  }

  async login(email: string, password: string) {
    const user = await this.users.findOneBy({ email: email.trim().toLowerCase() });
    if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
      throw new UnauthorizedException('Invalid email or password');
    }
    return this.createSession(user);
  }

  async validateToken(token: string): Promise<User> {
    const session = await this.sessions.findOne({
      where: { tokenHash: this.hashToken(token), revokedAt: IsNull() },
      relations: { user: true },
    });
    if (!session || session.expiresAt.getTime() <= Date.now()) throw new UnauthorizedException('Session is invalid or expired');
    return session.user;
  }

  async revokeToken(token: string): Promise<void> {
    await this.sessions.update({ tokenHash: this.hashToken(token) }, { revokedAt: new Date() });
  }

  private async createSession(user: User) {
    const token = randomBytes(32).toString('base64url');
    const expiresAt = new Date(Date.now() + SESSION_TTL_MS);
    await this.sessions.save(this.sessions.create({ tokenHash: this.hashToken(token), expiresAt, revokedAt: null, user }));
    return { token, expiresAt, user: { id: user.id, email: user.email } };
  }

  hashToken(token: string): string {
    return createHash('sha256').update(token).digest('hex');
  }

  static cookieName(): string { return SESSION_COOKIE; }
}
