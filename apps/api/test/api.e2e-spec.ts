import { INestApplication, ValidationPipe } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import { createHmac } from 'node:crypto';
import cookieParser = require('cookie-parser');
import request = require('supertest');
import { AppModule } from '../src/app.module';

describe('CraftLab API integration', () => {
  let app: INestApplication;
  let agent: ReturnType<typeof request.agent>;
  const email = `integration-${Date.now()}@example.test`;
  const password = 'correct horse battery staple';

  beforeAll(async () => {
    if (!process.env.DATABASE_URL) throw new Error('DATABASE_URL is required for integration tests');
    process.env.GITHUB_WEBHOOK_SECRET = 'integration-webhook-secret';
    process.env.GITHUB_APP_SLUG = 'craftlab-integration';
    const module = await Test.createTestingModule({ imports: [AppModule] }).compile();
    app = module.createNestApplication();
    app.setGlobalPrefix('api/v1');
    app.use(cookieParser());
    app.useGlobalPipes(new ValidationPipe({ whitelist: true, transform: true }));
    await app.init();
    agent = request.agent(app.getHttpServer());
  });

  afterAll(async () => app.close());

  it('reports health and database readiness', async () => {
    await agent.get('/api/v1/health').expect(200).expect(({ body }) => expect(body.status).toBe('ok'));
    await agent.get('/api/v1/health/ready').expect(200).expect(({ body }) => expect(body.dependencies.postgres).toBe('ready'));
  });

  it('returns versioned challenge resources', async () => {
    await agent.get('/api/v1/learning-paths/caseflow/challenges/challenge-001-domain-model')
      .expect(200)
      .expect(({ body }) => {
        expect(body.resources).toEqual(expect.arrayContaining([
          expect.objectContaining({ type: 'requirements' }),
          expect.objectContaining({ type: 'theory' }),
          expect.objectContaining({ type: 'hint' }),
          expect.objectContaining({ type: 'acceptance_criteria' }),
        ]));
      });
  });

  it('requires authentication and supports enrollment progress', async () => {
    await agent.post('/api/v1/learning-paths/caseflow/enroll').expect(401);
    await agent.post('/api/v1/auth/register').send({ email, password }).expect(201);
    await agent.get('/api/v1/auth/me').expect(200).expect(({ body }) => expect(body.user.email).toBe(email));
    await agent.post('/api/v1/learning-paths/caseflow/enroll').expect(201);
    await agent.post('/api/v1/learning-paths/caseflow/progress').expect(201).expect(({ body }) => expect(body.challenges[0].status).toBe('available'));
  });

  it('deduplicates commit-bound submissions', async () => {
    const repository = await agent.post('/api/v1/github/repositories').send({ fullName: `example/integration-${Date.now()}` }).expect(201);
    const commitSha = 'abcdef0123456789abcdef0123456789abcdef01';
    const fullName = repository.body.fullName;
    const [owner, name] = fullName.split('/');
    const webhookPayload = JSON.stringify({ after: commitSha, repository: { id: Date.now(), full_name: fullName, name, owner: { login: owner }, private: false, default_branch: 'main' } });
    const signature = `sha256=${createHmac('sha256', 'integration-webhook-secret').update(webhookPayload).digest('hex')}`;
    await agent.post('/api/v1/github/webhooks').set('Content-Type', 'application/json').set('x-github-event', 'push').set('x-github-delivery', `integration-${Date.now()}`).set('x-hub-signature-256', signature).send(webhookPayload).expect(201);
    const payload = { repositoryId: repository.body.id, challengeSlug: 'challenge-001-domain-model', commitSha };
    await agent.post('/api/v1/github/submissions').send(payload).expect(201).expect(({ body }) => expect(body.duplicate).toBe(false));
    await agent.post('/api/v1/github/submissions').send(payload).expect(201).expect(({ body }) => expect(body.duplicate).toBe(true));
  });
});
