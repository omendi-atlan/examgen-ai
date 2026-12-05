# Implementation status — Roadmap to 100/100

This file records verified repository work. A planned feature is not complete until its acceptance tests pass.

## Baseline observed before this branch

- Next.js 15 static export deployed to GitHub Pages.
- Cloudflare Worker performs AI generation and request validation.
- Worker has edge rate limiting, but no configured D1/KV/R2 bindings.
- No authentication or durable user-owned attempts.
- The frontend stores the current exam and responses in React state only.
- Practice-mode answer/explanation fields are returned to the browser before submission.
- Docker files described a Next.js server runtime that conflicts with the static export deployment.
- No committed npm lockfile was present at audit time.

## Phase register

| Phase | Scope | Status | Evidence / blocker |
|---|---|---|---|
| P0 | Restore/verify production service and truthful deployment docs | BLOCKED | Requires Cloudflare secret access and a live production probe; unavailable through repository source access alone. |
| P1 | Reproducible engineering baseline, schemas, docs and tests | IN PROGRESS | Branch created; shared Zod contract and architecture decisions are being introduced. Lockfile generation and local CI execution require a package install/runtime. |
| P2 | Identity and persistent state | NOT STARTED | Requires Cloudflare D1/KV/R2 provisioning, auth secret configuration and migrations. |
| P3 | Server-side marking and attempt integrity | NOT STARTED | Depends on P2 persistence and server-side attempt lifecycle. |
| P4 | Source ingestion, question bank and PDF deliverables | NOT STARTED | Depends on R2 and persistent provenance records. |
| P5 | Adaptive learning, E2E, accessibility and performance | NOT STARTED | Requires the completed application workflows. |
| P6 | Observability, backups, staging, security and load testing | NOT STARTED | Requires production/staging bindings, secrets and deployment permissions. |

## Release rule

Do not claim a 100/100 score or production readiness while any mandatory phase is FAIL, NOT RUN, or BLOCKED. Final acceptance requires reproducible CI evidence, live deployment verification, tenant-isolation tests, integrity tests, accessibility/performance checks, and a rehearsed backup restore.
