# Grok for Builders — reviewer notes

This repository is the **production source** for [watermelon-web.com](https://www.watermelon-web.com).

## Applicant

- **Name:** Malan de Beer  
- **Studio:** Watermelon Web  
- **X / Twitter:** [@m_d_br](https://x.com/m_d_br)  
- **GitHub:** [Malandebeer](https://github.com/Malandebeer)  
- **Live site:** [watermelon-web.com](https://www.watermelon-web.com)

## Built with Grok Build

**Grok Build** (Cursor’s Grok coding agent) is used to design, implement, and ship features in this repo: pages and layout, forms, email flows, Cloudflare worker behavior, styling, and deploy-related config. Work is reviewed and deployed to production from `main`.

## What to look at (about 30 seconds)

1. **Live site** — [https://www.watermelon-web.com](https://www.watermelon-web.com)  
   Marketing site, project brief, portfolio, pricing, motion and polish.

2. **This repo** — [https://github.com/Malandebeer/watermelon-web-website](https://github.com/Malandebeer/watermelon-web-website)  
   Next.js 16 + vinext, Cloudflare Workers, TypeScript.

3. **Representative areas in code**
   - `app/` — routes and page composition
   - `components/project-brief-form.tsx` + `app/api/contact/route.ts` — enquiry flow
   - `lib/email/` — transactional templates and delivery
   - `cloudflare-worker.ts` + `cloudflare.config.ts` — edge hosting

## Suggested application links (1–5)

Use these on [grok.com/builders](https://grok.com/builders):

1. https://www.watermelon-web.com  
2. https://github.com/Malandebeer/watermelon-web-website  
3. https://www.watermelon-web.com/work  
4. https://www.watermelon-web.com/start-project  
5. https://nieu-script.com (client site shipped from this studio; optional)

Form fields: applicant type **Builder or Creator**; X handle **@m_d_br**.

## Applicant type

**Builder or Creator** — solo studio site and client-facing product work.

## Security note for maintainers

Do not commit `.env*`, `.dev.vars`, billing build output, or API keys. See root `.gitignore`.