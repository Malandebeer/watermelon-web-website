import { bindings, defineConfig, defineWorker, triggers } from "cf/config";

export default defineConfig({
  worker: defineWorker({
    name: "watermelon-web",
    workersDev: true,
    triggers: [
      triggers.fetch({ pattern: "watermelon-web.com/*", zone: "watermelon-web.com" }),
      triggers.fetch({ pattern: "www.watermelon-web.com/*", zone: "watermelon-web.com" }),
    ],
    entrypoint: "./cloudflare-worker.ts",
    compatibilityDate: "2026-11-04",
    compatibilityFlags: ["nodejs_compat"],
    observability: {
      enabled: true,
      redactQueryString: true,
      logs: { enabled: true },
      traces: { enabled: true, headSamplingRate: 0.1 },
    },
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: { ASSETS: bindings.assets(), EMAIL: bindings.sendEmail(), CONFIRMATION_LIMITER: bindings.rateLimit({ namespace: "741625001", simple: { limit: 3, period: 60 } }), IMAGES: bindings.images() },
  }),
});
