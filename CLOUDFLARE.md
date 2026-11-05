# Production hosting

Production: https://www.watermelon-web.com

Hosting and DNS are on Cloudflare. Domain registration and renewal billing stay at Vercel. Runtime database and email credentials are Cloudflare Worker secrets, not repository files.

Use Node 24 and `npm ci`, then `npm run build:cloudflare` and `npm run deploy:cloudflare`. The build must finish before deploying with `--prebuilt`. GitHub Actions validates the migration branch and pull requests and deploys pushes to `main` using the repository's `CLOUDFLARE_API_TOKEN` secret. Existing Worker secrets are retained during normal deploys; do not replace them with local development values.

Vercel automatic Git deployments are disabled. Previous deployments remain available for rollback. A code rollback does not roll back database or storage data.

Transactional email uses only the native Cloudflare `EMAIL` binding. Existing templates and sender settings are preserved; no external email API key is required.
