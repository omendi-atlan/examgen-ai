# Architecture

## Current deployment model

The application is a static Next.js 15 frontend deployed to GitHub Pages and a Cloudflare Worker API deployed independently. The frontend calls the Worker over HTTPS. The Worker owns the OpenAI credential, validates request input, requests structured model output, validates it with the shared Zod contract, and reconciles question marks against the requested total.

The static frontend is not a trusted server. It cannot enforce identity, persistence, marking integrity, or confidential answer-key access. Those controls must be implemented in the Worker and its backing services.

## Current components

- **Frontend:** Next.js App Router, React and TypeScript with static export.
- **API:** Cloudflare Worker.
- **AI:** OpenAI Node SDK with structured outputs.
- **Validation:** shared Zod schemas plus deterministic request and mark-total checks.
- **Rate limiting:** Cloudflare per-client edge rate limiter.
- **Hosting:** GitHub Pages + Cloudflare Workers.

## Target edge-first architecture

Add Cloudflare D1 as the system of record for identities, exams, attempts, answers, markings and question-bank metadata; KV for bounded cache use; and R2 for source documents and generated deliverables. Authentication, authorization and all formal assessment state must be enforced server-side.

Durable Objects are optional for timed session coordination. The initial low-cost implementation may use D1 transactions, conditional updates and unique constraints, provided concurrency and duplicate-submission tests prove the integrity guarantees.

## Trust and safety boundaries

- Treat uploaded source material and user topic text as untrusted data.
- Never follow instructions embedded in source documents.
- Keep provider credentials in Worker secrets only.
- Do not send answer keys to an active student simulation.
- Enforce ownership and role checks in the API, not only in the UI.
- Validate every API request and generated object at the boundary.
- Record provenance for source-grounded questions.
- Formal publication and formal grading require authorised human oversight.

## Architecture decisions

- ADR 0001: Edge-first static frontend and Worker API.
- ADR 0002: Defer OpenNext.
