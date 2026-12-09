# EXAMGEN AI

AI-assisted examination generation and personalised revision platform.

## Current release: 0.2.0 foundation

This repository contains the first deployable application foundation: a responsive Next.js student workspace, configurable practice/simulation assessments, a server-side AI generation endpoint, objective scoring, Docker deployment files, and CI checks.

### Visual evidence

The captures below are produced from the built application in headless Chromium. They show the real configuration interface, client-side validation and the current external API configuration boundary.

![ExamGen student workspace](assets/screenshots/examgen-workspace.png)

![ExamGen validation state](assets/screenshots/examgen-validation.png)

![ExamGen API configuration boundary](assets/screenshots/examgen-api-boundary.png)

See [visual evidence provenance and limitations](docs/VISUAL_EVIDENCE.md).

### Stack
- Next.js App Router, React and TypeScript
- OpenAI API (server-side only)
- Zod request/response validation
- Docker / Docker Compose
- GitHub Actions

### Run locally
```bash
cp .env.example .env.local
# Set OPENAI_API_KEY in .env.local
npm install
npm run dev
```
Open http://localhost:3000.

### Run with Docker
```bash
cp .env.example .env
# Set OPENAI_API_KEY in .env
docker compose up --build
```

### Security
Never commit `.env.local`, `.env`, credentials, or API keys. Configure secrets in the deployment environment. If an API key has been exposed, revoke it and issue a replacement.

### Scope and accuracy
The sample assessment is demonstration content, not a verified curriculum paper. The current generation endpoint creates validated question sets. Objective items can be scored locally; written responses still require a rubric-based marking service. Authentication, persistent question-bank workflows, source-document ingestion, visual approval, adaptive revision scheduling and PDF exports are planned modules, not claimed as completed functionality.

See [architecture](docs/ARCHITECTURE.md) and [roadmap](docs/ROADMAP.md).
