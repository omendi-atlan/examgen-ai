# ExamGen visual evidence

These assets are captured by the repository's `.github/workflows/visual-evidence.yml` workflow against the built Next.js application using headless Chromium.

## Captures

- `assets/screenshots/examgen-workspace.png` — actual student workspace and configuration controls.
- `assets/screenshots/examgen-validation.png` — client-side validation when an invalid 150-mark request is submitted.
- `assets/screenshots/examgen-api-boundary.png` — actual application response when the separate AI API URL is not configured.

## Provenance and limits

The workflow runs the project's existing tests, TypeScript check, lint and production build before capturing the running production server. These are browser captures of the real application, not designed mockups.

The API-boundary capture deliberately documents the current deployment boundary. It does **not** claim that a generated examination or live AI request was completed. A valid generated exam requires the separately deployed Worker, configured API URL and valid provider secret. Never put provider credentials in the website or repository.

The capture workflow runs only on a non-main feature branch and does not publish or deploy the application.
