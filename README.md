# FidesLayer Landing

The standalone marketing site for [FidesLayer](https://fideslayer.com): an AI-agent-driven QA control plane that turns product flows into evidence-backed release confidence.

This repository intentionally contains only the public landing page. The authenticated product UI, API, agent runtime, and infrastructure remain in their own repositories.

## Local development

Requirements: Node.js 20+ and pnpm 10.

```bash
pnpm install
pnpm dev
```

Useful checks:

```bash
pnpm lint
pnpm build
pnpm validate
```

The production artifact is written to `dist/`.

## Deployment

GitHub Actions validates pull requests and uploads the exact validated `dist/` artifact on pushes to `main`. The production deploy job publishes that artifact to the `fideslayer-landing` Cloudflare Pages project.

See [DEPLOYMENT.md](./DEPLOYMENT.md) for one-time Cloudflare, GitHub environment, secret, custom-domain, and DNS setup. Credentials are never stored in this repository.
