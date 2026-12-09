# FidesLayer Landing

The standalone marketing site for [FidesLayer](https://fideslayer.com): an AI-agent-driven QA control plane that turns product flows into evidence-backed release confidence.

This repository intentionally contains only the public landing page. The authenticated product UI, API, agent runtime, and infrastructure remain in their own repositories.

## Local development

Requirements: Node.js 20+ and pnpm 10.6.3.

The site imports brand assets from the [`fideslayer/assets`](https://github.com/fideslayer/assets) repository through the `assets/` git submodule, so initialize submodules before building:

```bash
git submodule update --init
pnpm install --frozen-lockfile
pnpm dev
```

Useful checks:

```bash
pnpm lint
pnpm lint:a11y
pnpm format:check
pnpm test:wcag
pnpm validate
pnpm screenshots:test
pnpm test:package-safety
```

## Visual regression screenshots

The landing page has committed Playwright screenshots for desktop and mobile under [`docs/screenshots/pre-push/`](./docs/screenshots/pre-push/). The pre-push hook runs accessibility lint, formatting, the WCAG browser audit, lint/build validation, and screenshot verification. If a UI change is intentional, refresh the baselines and stage them with the UI change:

```bash
pnpm screenshots:update
# inspect the generated images, then stage them
```

Before each push, the pre-push hook regenerates the screenshots when your change needs it, then checks them. If the push stops because screenshot baselines changed, inspect the images under `docs/screenshots/pre-push/`, stage them, and push again. CI runs the WCAG audit and the screenshot check on pull requests.

The public app destination is configured through `VITE_APP_URL`. Production defaults to `https://app.fideslayer.com`; set the variable to an environment-specific host such as `https://app.staging.fideslayer.com` for another deployment environment. An unset, empty, or whitespace-only value also uses the production default.

## Deployment

GitHub Actions validates pull requests and uploads the exact validated `dist/` artifact on pushes to `main`. The production deploy job publishes that artifact to the `fideslayer-landing` Cloudflare Pages project.

See [DEPLOYMENT.md](./DEPLOYMENT.md) for one-time Cloudflare, GitHub environment, secret, custom-domain, and DNS setup. Credentials are never stored in this repository.
