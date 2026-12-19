# CraftLab — Product Requirements (v0.1)

## Vision
CraftLab helps developers become stronger engineers by building complete software products through progressive, independently verifiable challenges.

## Initial audience
Public, multi-user platform serving beginner, junior, intermediate and experienced developers. The first learning path is designed around a common product, with difficulty-specific guidance and acceptance criteria.

## Core learner journey
1. Discover a learning path.
2. Register and enroll.
3. Read the phase, challenge, concepts and acceptance criteria.
4. Implement locally in the learner's own IDE.
5. Push a commit to a connected GitHub repository.
6. Receive a trusted automated evaluation tied to the exact commit SHA.
7. Review feedback, iterate and unlock the next challenge when mandatory checks pass.

## MVP
- Public learning path catalogue.
- Authentication and enrollment.
- Versioned phases, challenges, challenge stages and learning resources.
- Beginner, intermediate and advanced challenge variants.
- GitHub App connection and repository association.
- Verified webhook ingestion and idempotent submission records.
- Trusted evaluation workflow and evaluation history.
- Learner progress dashboard.
- Basic admin content management.

## Explicitly out of scope for MVP
- In-browser IDE.
- Community and leaderboards.
- Paid subscriptions.
- AI mentor and generated code review.
- Multiple flagship learning paths.

## Product quality principles
- Tests prove specified behavior, not production readiness by themselves.
- Learners own their source code and work in their own environments.
- Progress is server-authoritative and based on persisted evaluation evidence.
- Evaluation results are immutable and tied to a commit SHA and challenge version.
- Never execute learner code on the CraftLab API host or expose production secrets to it.
