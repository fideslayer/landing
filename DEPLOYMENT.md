# Deployment

The site is deployed from GitHub Actions to Cloudflare Pages project `fideslayer-landing`.

## One-time setup

1. Create a Cloudflare Pages project named `fideslayer-landing` using Direct Upload.
2. Create a custom API token restricted to the target Cloudflare account with **Account → Cloudflare Pages → Edit**.
3. Create a GitHub Actions environment named `production` in `tupe12334/fideslayer-landing`.
4. Add these environment secrets:
   - `CLOUDFLARE_API_TOKEN`
   - `CLOUDFLARE_ACCOUNT_ID`
5. Configure the Pages custom domain for `fideslayer.com` (or the approved landing hostname) and verify DNS/TLS after the first deploy.
6. Protect the `production` environment if human approval is required.

The workflow does not rebuild in the deploy job: it deploys the exact `dist/` artifact produced by the validation job. The build accepts the non-secret `VITE_APP_URL` variable so each environment can point Login / Register at its matching FidesLayer app host.

## Verification boundary

A green build or successful secret configuration is not proof of production readiness. Verify all of the following after the first deployment:

- the Pages project name matches the workflow;
- the production workflow completed successfully;
- the custom domain is attached to the Pages project;
- DNS resolves to the intended provider;
- HTTPS serves the current landing artifact.
