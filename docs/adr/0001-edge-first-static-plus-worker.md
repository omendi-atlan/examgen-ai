# ADR 0001: Edge-first static frontend and Worker API

- **Status:** Accepted
- **Date:** 2026-12-05

## Context

The application is deployed as a Next.js static export on GitHub Pages and a Cloudflare Worker API. This isolates the OpenAI credential from the browser and uses the existing low-cost hosting footprint. Static export intentionally does not support Next.js server routes, server sessions, or direct database access.

## Decision

Retain the static Next.js frontend and Cloudflare Worker API as the single deployment model. Add durable capabilities through Cloudflare bindings (D1, KV and R2) and explicit API contracts. Keep provider credentials in Worker secrets only. Do not introduce a second server-rendered Next.js deployment path as part of this roadmap.

## Consequences

- Frontend code must treat the Worker as the API boundary.
- User identity, authorization, persistence and marking must be enforced by the Worker.
- Static hosting remains suitable for the public client but is not itself a trusted security boundary.
- Local development and CI must run the static export and Worker together for integration tests.
- Infrastructure-dependent capabilities remain blocked until bindings and secrets are provisioned and tested.
