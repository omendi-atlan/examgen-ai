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

## Work committed to roadmap/phase-0-1-foundation

- Added shared Zod object schemas and deterministic runtime refinements.
- Adopted the OpenAI Node SDK structured-output helper. Optional properties are explicit nullable fields because strict Structured Outputs requires every field to be present.
- Added deterministic checks for unique question IDs, objective answer-option consistency, question type/options compatibility, and exact mark reconciliation.
- Added schema boundary tests for totals 1, 99, 100, 101, 120, 149 and invalid totals including 150.
- Declared Node.js 22.6+, ESM package mode and .nvmrc.
- Generated and committed package-lock.json; CI and both deployment workflows now use npm ci.
- Split the monolithic frontend page into typed exam configuration and paper components, a generation hook, and shared exam types.
- Reused the Worker mark/duration validators in the frontend instead of duplicating the rules.
- Added Prettier configuration, Markdown linting and link validation to CI.
- Updated ESLint to ignore generated output.
- Added issue and pull-request templates and an MIT license.
- Corrected README and architecture/roadmap documentation to describe the actual static Pages + Worker deployment.
- Added ADRs recording the edge-first decision and deferral of OpenNext.
- Removed the Dockerfile and Compose configuration that advertised an incompatible Next.js server runtime.
- Updated Pages and Worker deployment workflows to install locked dependencies; Worker deploy now runs health and simulation answer-key probes after deployment.

## Verification evidence

- GitHub Actions run 885 passed: npm ci, Prettier format/check, Markdown lint, all 18 unit/API tests, TypeScript typecheck, ESLint, Next.js production build, and lychee link validation.
- Earlier runs exposed strict structured-output, fetch-mocking, Markdown lint and example-URL issues; each was corrected before run 885.
- The Pages/Worker deployment workflow edits were made after run 885 and need a fresh CI pass.

## Phase register

| Phase | Scope                                                          | Status      | Evidence / blocker                                                                                                                                                    |
| ----- | -------------------------------------------------------------- | ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| P0    | Restore/verify production service and truthful deployment docs | BLOCKED     | Post-deploy probes are committed on this branch but have not run on main. Cloudflare secret configuration and a live Worker generation probe still need verification. |
| P1    | Engineering baseline, schemas, docs and tests                  | COMPLETE    | Run 885 passed the full engineering baseline, including npm ci, 18 tests, typecheck, ESLint, build, Prettier, Markdown lint and lychee.                               |
| P2    | Identity and persistent state                                  | NOT STARTED | Requires P0 release path plus Cloudflare D1/KV/R2 provisioning, auth secret configuration and migrations.                                                             |
| P3    | Assessment integrity and marking                               | NOT STARTED | Practice answer/explanation data still reaches the browser. Secure key release requires persistence and server-side submission workflow.                              |
| P4    | Source ingestion, question bank and deliverables               | NOT STARTED | Requires R2 and persistent provenance records.                                                                                                                        |
| P5    | Adaptive learning, UX, accessibility and performance           | NOT STARTED | Requires completed assessment workflows.                                                                                                                              |
| P6    | Production operations, observability and security              | NOT STARTED | Requires production/staging bindings, secrets and deployment permissions.                                                                                             |

## Release rule

Do not claim a 100/100 score or production readiness while any mandatory phase is FAIL, NOT RUN, or BLOCKED. Final acceptance requires reproducible CI evidence, live deployment verification, tenant-isolation tests, integrity tests, accessibility/performance checks, and a rehearsed backup restore.
