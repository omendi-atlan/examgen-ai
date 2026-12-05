# ADR 0002: Defer OpenNext / server-rendered Next.js on Cloudflare

- **Status:** Accepted (deferred)
- **Date:** 2026-12-05

## Context

OpenNext can run supported Next.js server features on Cloudflare Workers. The current product already has a separate Worker API and static Pages deployment. Running both deployment models would create two competing backend and operational stories.

## Decision

Do not adopt OpenNext in the current roadmap. Reconsider only if a documented product requirement needs server rendering, server components at request time, or streaming that cannot be served by the static client plus Worker API.

## Consequences

- Keep the static export and GitHub Pages as the frontend deployment contract.
- Do not advertise Next.js server routes or next start as the production runtime.
- Remove or repair Docker instructions so they match the static export architecture.
