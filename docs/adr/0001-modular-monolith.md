# ADR-0001: Start with a modular monolith

- Status: Accepted
- Date: 2026-12-19

## Context
The MVP needs clear domain boundaries but has a small team and an unproven product experience. Microservices would add deployment, observability and distributed transaction costs before they provide meaningful value.

## Decision
Use one NestJS API organized by domain modules, one React web application and PostgreSQL. Keep evaluation execution outside the API in GitHub Actions.

## Consequences
- Faster delivery and simpler local development.
- Domain boundaries can be tested and enforced inside one deployable backend.
- Evaluation workloads are isolated from the application server.
- Extract services only when measured scaling or ownership needs justify it.
