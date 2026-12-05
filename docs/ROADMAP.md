# Roadmap

This roadmap tracks implementation rather than aspiration. See IMPLEMENTATION_STATUS.md for verified phase state.

## P0 — Restore and verify the showcase

- Verify the live Worker health endpoint and a safe five-mark generation request.
- Confirm the Cloudflare OpenAI secret is configured without exposing its value.
- Make deployment documentation consistent with static Pages + Worker.
- Add a post-deployment verification gate.

## P1 — Engineering baseline

- Commit a reproducible npm lockfile and use npm ci.
- Standardise Node 22.6+, linting, formatting and generated-file ignores.
- Use shared Zod contracts and OpenAI structured outputs.
- Expand unit and API regression tests.
- Keep README, architecture and roadmap aligned with actual code.

## P2 — Identity and persistent state

- Provision D1, KV and R2 bindings.
- Add authentication, session management and server-authoritative role checks.
- Persist exams, attempts and answers with ownership checks.
- Enforce per-user quotas and bot protection.
- Test cross-user access denial and refresh recovery.

## P3 — Assessment integrity and marking

- Keep answer keys server-side in both practice and simulation workflows.
- Enforce one-way submission and server-side duration expiry.
- Mark objective and numeric responses on the server.
- Route AI-assisted written marking to educator review.
- Test duplicate submission, timer expiry and answer-key non-disclosure.

## P4 — Content intelligence and deliverables

- Ingest approved PDF/DOCX sources with page-level provenance.
- Retrieve source-grounded material for generation.
- Build a moderated question bank.
- Export student papers, memoranda and revision notes to PDF.
- Modularise API routes and domain services.

## P5 — Personalisation and experience quality

- Add spaced repetition and topic-level adaptive difficulty from real attempt outcomes.
- Add component and browser E2E tests.
- Meet WCAG 2.2 AA with automated and manual keyboard checks.
- Establish measurable performance budgets.

## P6 — Production operations

- Add structured logs, error tracking, metrics and uptime alerts.
- Establish staging, production approval and rollback procedures.
- Back up D1 and rehearse restoration.
- Add secret scanning, dependency auditing, load and abuse tests.
- Complete an independent production readiness review.

## Release policy

A phase is complete only when its acceptance tests pass and evidence is recorded. Never claim a 100/100 score or production readiness while mandatory checks are FAIL, NOT RUN or BLOCKED.
