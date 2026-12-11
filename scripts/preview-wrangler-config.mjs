// Turns the cf build output into a wrangler config for `wrangler versions upload`.
import { readFileSync, writeFileSync } from "node:fs";
const dir = process.argv[2];
const c = JSON.parse(readFileSync(`${dir}/worker.config.json`, "utf8"));
const e = c.env;
const cfg = {
  name: c.name,
  main: "bundle/index.js",
  base_dir: "bundle",
  compatibility_date: c.compatibilityDate,
  compatibility_flags: c.compatibilityFlags,
  no_bundle: true,
  find_additional_modules: true,
  rules: [{ type: "ESModule", globs: ["**/*.js", "**/*.mjs"], fallthrough: true }],
  workers_dev: true,
  preview_urls: true,
  observability: { enabled: true, logs: { enabled: true }, traces: { enabled: true, head_sampling_rate: c.observability.traces.headSamplingRate } },
  assets: {
    directory: "assets",
    binding: "ASSETS",
    html_handling: c.assets.htmlHandling,
    not_found_handling: c.assets.notFoundHandling,
    run_worker_first: c.assets.runWorkerFirst,
  },
  send_email: [{ name: "EMAIL" }],
  images: { binding: "IMAGES" },
  ratelimits: [{ name: "CONFIRMATION_LIMITER", namespace_id: e.CONFIRMATION_LIMITER.namespace, simple: e.CONFIRMATION_LIMITER.simple }],
};
if (cfg.name !== "watermelon-web") throw new Error("unexpected worker name");
writeFileSync(`${dir}/wrangler.json`, JSON.stringify(cfg, null, 2));
console.log(JSON.stringify(cfg, null, 2));
