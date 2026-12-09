# Building Watermelon Web with Grok

Hi, I'm Malan ([@m_d_br](https://x.com/m_d_br)). I run Watermelon Web, a one-person web studio in Riversdale, South Africa. This repo is the live source for [watermelon-web.com](https://www.watermelon-web.com).

## How I use Grok

I use [Grok Build](https://grok.com/build) as my day-to-day coding partner on this site. It's how I put together pages and layouts, the project brief form and its email flow, the Cloudflare Worker setup, styling tweaks, and deploy config. I review what it writes, and everything ships to production from `main`.

## Worth a look

- **The live site:** [watermelon-web.com](https://www.watermelon-web.com), especially [the work page](https://www.watermelon-web.com/work) and [the project brief](https://www.watermelon-web.com/start-project)
- **In the code:**
  - `app/`: routes and pages
  - `components/project-brief-form.tsx` and `app/api/contact/route.ts`: the enquiry flow
  - `lib/email/`: email templates and sending
  - `cloudflare-worker.ts` and `cloudflare.config.ts`: hosting on the edge
- **Client work:** [nieu-script.com](https://nieu-script.com), another site I shipped

Stack: Next.js 16 with vinext, React 19, TypeScript, Tailwind v4, Cloudflare Workers.

## A note for contributors

Please don't commit `.env*`, `.dev.vars`, billing build output, or API keys. The root `.gitignore` covers these.
