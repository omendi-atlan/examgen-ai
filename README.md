# EXAMGEN AI

AI-assisted examination generation and personalised revision platform.

## Current architecture

EXAMGEN AI currently uses a **static Next.js frontend on GitHub Pages** and a **Cloudflare Worker API** for AI generation. The browser never receives the OpenAI provider key. The Worker validates requests and generated assessments against a shared Zod schema, including question uniqueness and exact mark reconciliation.

This is a foundation release, not yet a complete account-based examination platform. Authentication, durable user-owned exams and attempts, secure server-side marking, source ingestion, question-bank workflows, exports and operational monitoring are not yet implemented.

## Stack

- Next.js 15, React 19 and TypeScript (static export)
- Cloudflare Workers and Wrangler
- OpenAI Node SDK with structured outputs
- Zod schema validation
- Node.js 22.6+

## Local development

Install frontend dependencies with npm install.

Set NEXT_PUBLIC_EXAMGEN_API_URL to [http://localhost:8787](http://localhost:8787) in the frontend build environment.

Run the frontend with npm run dev. In a separate terminal, run the API with:

    cd worker
    npx wrangler dev

Configure the provider key as a Worker secret, never as a public frontend variable:

    cd worker
    npx wrangler secret put OPENAI_API_KEY

## Validation

    npm run test
    npm run typecheck
    npm run lint
    npm run build

## Deployment

- Frontend: GitHub Pages static export.
- API: Cloudflare Worker deployed from the worker directory.
- Provider credentials: Cloudflare Worker secrets.
- Production health and generation probes must pass after deployment; a successful build is not proof that the live service works.

## Security and current limitations

- Simulation generation strips answer and explanation fields before returning the student paper.
- Practice mode currently returns answer/explanation data in the generated payload. Do not use it for confidential or formal examinations until Phase 3 moves key release and marking behind a durable server-side submission workflow.
- Current rate limiting is per client IP. It is not a per-user quota and can affect users sharing a campus NAT.
- The browser's current exam and responses are session state only; refreshing loses them.
- No authentication, tenant isolation, D1 persistence, R2 source storage, or durable attempt lifecycle is currently claimed.

## Project documentation

- Architecture: docs/ARCHITECTURE.md
- Roadmap: docs/ROADMAP.md
- Implementation status: docs/IMPLEMENTATION_STATUS.md
- Architecture decisions: docs/adr/README.md
