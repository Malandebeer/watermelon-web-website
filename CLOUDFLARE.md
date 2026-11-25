# Production hosting

Production: https://www.watermelon-web.com

Hosting and DNS are on Cloudflare. Domain registration and renewal billing stay at Vercel. Runtime database and email credentials are Cloudflare Worker secrets, not repository files.

Use Node 24 and `npm ci`, then `npm run build:cloudflare` and `npm run deploy:cloudflare`. The build must finish before deploying with `--prebuilt`. GitHub Actions validates the migration branch and pull requests and deploys pushes to `main` using the repository's `CLOUDFLARE_API_TOKEN` secret. Existing Worker secrets are retained during normal deploys; do not replace them with local development values.

The site is no longer hosted on Vercel and the repository carries no Vercel configuration or packages. Roll back through Cloudflare Worker versions. A code rollback does not roll back database or storage data.

Transactional email uses only the native Cloudflare `EMAIL` binding. Existing templates and sender settings are preserved; no external email API key is required.

Client receipts contain controlled confirmation copy and the selected project type; arbitrary submitted text and links stay in the owner notification. Both HTML and plain text versions are sent. `CONFIRMATION_LIMITER` limits repeated valid submissions for a SHA-256 hash of the recipient address to approximately 3/minute per Cloudflare location, in addition to the existing IP limiter and honeypot. Provider message IDs are logged with the enquiry ID for diagnosis; acceptance is not proof of inbox placement. Cloudflare manages bounce retries and suppression. Preserve the authenticated sending subdomain and the owner's no-reporting-address DMARC preference.
