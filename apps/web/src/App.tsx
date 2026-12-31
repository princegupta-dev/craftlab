import { useEffect, useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Code2, GitBranch, Layers3, ShieldCheck, TerminalSquare } from 'lucide-react';

type Health = { status: string; service: string; timestamp: string };
type LearningPath = { title: string; description: string; phaseCount: number };
type Challenge = { slug: string; title: string; description: string; status: string; phase: { number: number; title: string } };
type User = { id: string; email: string };
type Progress = { enrollmentId: string; challenges: { slug: string; title: string; phase: number; status: string }[] };
type Repository = { id: string; fullName: string; defaultBranch: string };

const phases = [
  { number: '01', title: 'Requirements & architecture', detail: 'Turn a real problem into a domain model, schema and technical plan.', tags: ['Domain modelling', 'PostgreSQL', 'TypeScript'], status: 'Start here' },
  { number: '02', title: 'Backend engineering', detail: 'Build investigation APIs with NestJS, validation and transactional persistence.', tags: ['Node.js', 'NestJS', 'REST'], status: 'Coming next' },
  { number: '03', title: 'Frontend engineering', detail: 'Create a responsive investigation workspace with reliable server state.', tags: ['React', 'TypeScript', 'UX'], status: 'Planned' },
  { number: '04', title: 'Security & authorization', detail: 'Implement identity, RBAC, auditability and secure application boundaries.', tags: ['JWT', 'RBAC', 'OWASP'], status: 'Planned' },
];

export default function App() {
  const [health, setHealth] = useState<'checking' | 'online' | 'offline'>('checking');
  const [learningPath, setLearningPath] = useState<LearningPath | null>(null);
  const [challenge, setChallenge] = useState<Challenge | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [progress, setProgress] = useState<Progress | null>(null);
  const [repositories, setRepositories] = useState<Repository[]>([]);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('register');
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authError, setAuthError] = useState('');
  const [repoName, setRepoName] = useState('');
  const base = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3000';
  const api = async <T,>(path: string, init?: RequestInit): Promise<T> => {
    const response = await fetch(`${base}${path}`, { ...init, credentials: 'include', headers: { 'Content-Type': 'application/json', ...(init?.headers ?? {}) } });
    if (!response.ok) throw new Error((await response.json()).message ?? 'Request failed');
    return response.json() as Promise<T>;
  };
  useEffect(() => {
    fetch(`${base}/api/v1/health`).then((r) => r.ok ? r.json() as Promise<Health> : Promise.reject())
      .then(() => setHealth('online')).catch(() => setHealth('offline'));
    fetch(`${base}/api/v1/learning-paths/caseflow`)
      .then((r) => r.ok ? r.json() as Promise<LearningPath> : Promise.reject())
      .then(setLearningPath)
      .catch(() => setLearningPath(null));
    fetch(`${base}/api/v1/learning-paths/caseflow/challenges/challenge-001-domain-model`)
      .then((r) => r.ok ? r.json() as Promise<Challenge> : Promise.reject())
      .then(setChallenge)
      .catch(() => setChallenge(null));
    api<{ user: User }>('/api/v1/auth/me').then((result) => setUser(result.user)).catch(() => setUser(null));
  }, []);

  useEffect(() => {
    if (!user) return;
    api<Progress>('/api/v1/learning-paths/caseflow/progress', { method: 'POST' }).then(setProgress).catch(() => setProgress(null));
    api<Repository[]>('/api/v1/github/repositories').then(setRepositories).catch(() => setRepositories([]));
  }, [user]);

  async function submitAuth(event: FormEvent) {
    event.preventDefault(); setAuthError('');
    try {
      const result = await api<{ user: User }>(`/api/v1/auth/${authMode}`, { method: 'POST', body: JSON.stringify({ email: authEmail, password: authPassword }) });
      setUser(result.user); setAuthPassword('');
    } catch (error) { setAuthError(error instanceof Error ? error.message : 'Unable to authenticate'); }
  }

  async function enroll() {
    try { await api('/api/v1/learning-paths/caseflow/enroll', { method: 'POST' }); const next = await api<Progress>('/api/v1/learning-paths/caseflow/progress', { method: 'POST' }); setProgress(next); } catch (error) { setAuthError(error instanceof Error ? error.message : 'Unable to enroll'); }
  }

  async function startChallenge() {
    await api('/api/v1/learning-paths/caseflow/challenges/challenge-001-domain-model/start', { method: 'POST' });
    setProgress(await api<Progress>('/api/v1/learning-paths/caseflow/progress', { method: 'POST' }));
  }

  async function connectRepository(event: FormEvent) {
    event.preventDefault();
    const repository = await api<Repository>('/api/v1/github/repositories', { method: 'POST', body: JSON.stringify({ fullName: repoName }) });
    setRepositories((current) => [repository, ...current]); setRepoName('');
  }

  async function installGithubApp() {
    const result = await api<{ url: string }>('/api/v1/github/install-url');
    window.location.assign(result.url);
  }

  return <div className="app-shell">
    <header className="topbar">
      <a className="brand" href="#top"><span className="brand-mark"><Code2 size={19}/></span>craftlab<span className="brand-period">.</span></a>
      <nav><a href="#paths">Learning paths</a><a href="#method">How it works</a><a href="https://github.com" target="_blank" rel="noreferrer">GitHub <GitBranch size={14}/></a></nav>
      <a className="top-cta" href={user ? '#dashboard' : '#account'}>{user ? 'Dashboard' : 'Start learning'} <ArrowRight size={15}/></a>
    </header>

    <main id="top">
      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse"/> PROJECT-BASED ENGINEERING LEARNING</div>
          <h1>Don't just learn code.<br/><span>Build the real thing.</span></h1>
          <p className="hero-lede">Go from requirements to production. Build complete software systems, make engineering decisions, and prove what works with automated challenges.</p>
          <div className="hero-actions"><a className="button button-primary" href="#paths">Explore the first path <ArrowRight size={17}/></a><a className="button button-secondary" href="#method">See how it works</a></div>
          <div className="hero-proof"><div className="proof-avatars"><span>TS</span><span>DB</span><span>API</span></div><span>Learn by building. Validate with GitHub.</span></div>
        </div>
        <div className="hero-visual">
          <div className="visual-glow"/>
          <div className="terminal-card">
            <div className="terminal-head"><div className="window-dots"><i/><i/><i/></div><span>craftlab / caseflow</span><span className="terminal-live">● LIVE PREVIEW</span></div>
            <div className="terminal-body"><div className="terminal-line muted">// your engineering journey</div><div className="terminal-line"><span className="purple">const</span> project = <span className="green">"CaseFlow"</span>;</div><div className="terminal-gap"/><div className="terminal-line muted">// build. test. understand.</div><div className="terminal-line"><span className="purple">await</span> craftlab.<span className="blue">challenge</span>({`{`}</div><div className="terminal-line indent">phase: <span className="orange">01</span>,</div><div className="terminal-line indent">goal: <span className="green">"Model the domain"</span>,</div><div className="terminal-line indent">verify: <span className="green">"GitHub Actions"</span></div><div className="terminal-line">{`}`});</div><div className="terminal-gap"/><div className="terminal-result"><CheckCircle2 size={15}/> Your progress is backed by evidence.</div></div>
            <div className="terminal-footer"><span><span className="footer-dot"/> TypeScript</span><span>main · caseflow</span><span>UTF-8</span></div>
          </div>
          <div className="float-card float-top"><Layers3 size={16}/><span><b>10 phases</b><small>One complete product</small></span></div>
          <div className="float-card float-bottom"><ShieldCheck size={17}/><span><b>Verified progress</b><small>Tests, not guesswork</small></span></div>
        </div>
      </section>

      <section className="signal-row"><div><strong>01</strong><span>Real-world projects</span></div><div><strong>02</strong><span>Incremental challenges</span></div><div><strong>03</strong><span>GitHub-verified work</span></div><div className="api-signal"><span className={`status-dot ${health}`}/><span>API {health === 'online' ? 'connected' : health === 'offline' ? 'not connected' : 'checking'}</span></div></section>

      <section className="account-section" id={user ? 'dashboard' : 'account'}>
        {user ? <div className="dashboard-card">
          <div className="dashboard-heading"><div><div className="eyebrow">LEARNER DASHBOARD</div><h2>Keep building, {user.email.split('@')[0]}.</h2><p>Your progress is stored by CraftLab and unlocked by backend state.</p></div><div><button className="small-button" type="button" onClick={installGithubApp}>Install GitHub App</button><span className="path-pill">SIGNED IN</span></div></div>
          {!progress ? <div className="empty-state"><h3>Start CaseFlow</h3><p>Enroll to create your learner progress record and unlock the first challenge.</p><button className="button button-primary" onClick={enroll}>Enroll in CaseFlow</button></div> : <div className="dashboard-grid"><div className="progress-panel"><div className="eyebrow">CASEFLOW PROGRESS</div>{progress.challenges.map((item) => <div className="progress-row" key={item.slug}><span className={`progress-status ${item.status}`}/><div><b>{item.title}</b><small>Phase {item.phase} · {item.status.replace('_', ' ')}</small></div>{item.status === 'available' && <button className="small-button" onClick={startChallenge}>Start</button>}</div>)}</div><div className="repo-panel"><div className="eyebrow">GITHUB REPOSITORY</div><p>Install the CraftLab GitHub App to verify repository ownership and receive signed push evidence.</p><button className="small-button" type="button" onClick={installGithubApp}>Install GitHub App</button><p>Or associate a repository manually:</p><form onSubmit={connectRepository}><input aria-label="GitHub repository" placeholder="owner/repository" value={repoName} onChange={(event) => setRepoName(event.target.value)} required/><button className="small-button" type="submit">Connect</button></form>{repositories.map((repo) => <div className="repo-row" key={repo.id}><GitBranch size={14}/>{repo.fullName}<small>{repo.defaultBranch}</small></div>)}</div></div>}
        </div> : <div className="auth-card"><div><div className="eyebrow">YOUR LEARNING ACCOUNT</div><h2>Save your progress.</h2><p>Register to enroll in CaseFlow, track challenge progress and connect your GitHub repository.</p></div><form onSubmit={submitAuth}><div className="auth-tabs"><button type="button" className={authMode === 'register' ? 'active' : ''} onClick={() => setAuthMode('register')}>Register</button><button type="button" className={authMode === 'login' ? 'active' : ''} onClick={() => setAuthMode('login')}>Log in</button></div><input type="email" placeholder="you@example.com" value={authEmail} onChange={(event) => setAuthEmail(event.target.value)} required/><input type="password" placeholder="12+ character password" value={authPassword} onChange={(event) => setAuthPassword(event.target.value)} minLength={12} required/><button className="button button-primary" type="submit">{authMode === 'register' ? 'Create account' : 'Log in'} <ArrowRight size={16}/></button>{authError && <small className="form-error">{authError}</small>}</form></div>}
      </section>

      <section className="paths-section" id="paths">
        <div className="section-heading"><div><div className="eyebrow">YOUR FIRST BUILD</div><h2>Learn through a real product.</h2><p>{learningPath?.description ?? 'Start with a meaningful engineering problem. Finish with software you can explain and demonstrate.'}</p></div><span className="section-count">LEARNING PATH 001</span></div>
        <article className="path-feature">
          <div className="path-art"><div className="art-grid"/><div className="case-window"><div className="case-window-top"><span/><span/><span/></div><div className="case-window-content"><div className="case-sidebar"><i/><i/><i/><i/></div><div className="case-main"><div className="case-title-line"/><div className="case-sub-line"/><div className="case-stats"><i/><i/><i/></div><div className="case-table"><i/><i/><i/><i/></div></div></div></div><div className="art-label">CASEFLOW / INVESTIGATIONS</div></div>
          <div className="path-info"><div className="path-meta"><span className="path-pill">FLAGSHIP PROJECT</span><span className="muted-meta">Full-stack · Intermediate friendly</span></div><h3>Build {learningPath?.title ?? 'CaseFlow'}</h3><p>Design and build an investigation management platform from the ground up. Learn domain modelling, backend architecture, security, event-driven systems, testing and deployment along the way.</p><div className="tag-list"><span>React</span><span>NestJS</span><span>PostgreSQL</span><span>Redis</span><span>Kafka</span><span>Docker</span></div><div className="path-bottom"><div className="path-stats"><span><BookOpen size={15}/> {learningPath?.phaseCount ?? 10} phases</span><span><TerminalSquare size={15}/> Hands-on challenges</span></div><a className="text-link" href="#method">View learning approach <ArrowRight size={16}/></a></div></div>
        </article>
        <section className="challenge-workspace" id="challenge">
          <div className="challenge-workspace-copy">
            <div className="eyebrow">FIRST CHALLENGE</div>
            <h3>{challenge?.title ?? 'Model the Investigation Domain'}</h3>
            <p>{challenge?.description ?? 'Read the requirements, model the domain and explain the engineering decisions behind your design.'}</p>
            <div className="challenge-meta"><span>Phase {challenge?.phase.number ?? 1}</span><span>{challenge?.phase.title ?? 'Requirements & architecture'}</span><span>{challenge?.status ?? 'published'}</span></div>
          </div>
          <a className="button button-primary" href="#challenge">View challenge workspace <ArrowRight size={16}/></a>
        </section>
        <div className="phase-preview"><div className="phase-preview-head"><h3>Inside the learning path</h3><span>PHASE PREVIEW</span></div><div className="phase-grid">{phases.map((phase) => <div className="phase-card" key={phase.number}><div className="phase-card-top"><span>{phase.number}</span><small>{phase.status}</small></div><h4>{phase.title}</h4><p>{phase.detail}</p><div className="mini-tags">{phase.tags.map(tag => <span key={tag}>{tag}</span>)}</div></div>)}</div></div>
      </section>

      <section className="method-section" id="method"><div className="eyebrow">THE CRAFTLAB METHOD</div><h2>Every step creates evidence.</h2><p className="method-lede">You own the code. CraftLab gives you the structure, feedback and validation to keep moving forward.</p><div className="method-grid"><div><span>01</span><h3>Understand</h3><p>Start with requirements, concepts and engineering context.</p></div><div><span>02</span><h3>Implement</h3><p>Build locally in your own editor and own your decisions.</p></div><div><span>03</span><h3>Verify</h3><p>Push to GitHub and run trusted automated evaluations.</p></div><div><span>04</span><h3>Progress</h3><p>Review feedback, improve your solution and unlock the next stage.</p></div></div></section>
    </main>
    <footer><a className="brand" href="#top"><span className="brand-mark"><Code2 size={17}/></span>craftlab<span className="brand-period">.</span></a><span>Build real software. Understand every decision.</span><span>Early development · v0.1.0</span></footer>
  </div>;
}
