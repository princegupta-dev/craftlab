import { useEffect, useState } from 'react';
import { ArrowRight, BookOpen, CheckCircle2, Code2, GitBranch, Layers3, ShieldCheck, TerminalSquare } from 'lucide-react';

type Health = { status: string; service: string; timestamp: string };
type LearningPath = { title: string; description: string; phaseCount: number };
type Challenge = { slug: string; title: string; description: string; status: string; phase: { number: number; title: string } };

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
  useEffect(() => {
    const base = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:3000';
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
  }, []);

  return <div className="app-shell">
    <header className="topbar">
      <a className="brand" href="#top"><span className="brand-mark"><Code2 size={19}/></span>craftlab<span className="brand-period">.</span></a>
      <nav><a href="#paths">Learning paths</a><a href="#method">How it works</a><a href="https://github.com" target="_blank" rel="noreferrer">GitHub <GitBranch size={14}/></a></nav>
      <a className="top-cta" href="#paths">Explore paths <ArrowRight size={15}/></a>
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
