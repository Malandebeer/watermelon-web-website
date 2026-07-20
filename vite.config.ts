import vinext from "vinext";
import { defineConfig } from "vite";
import hostingConfig from "./.openai/hosting.json";
import { sites } from "./build/sites-vite-plugin";

const PLACEHOLDER_DATABASE_ID = "00000000-0000-4000-8000-000000000000";
const { d1, r2 } = hostingConfig;
const isCodexSeatbeltSandbox = process.env.CODEX_SANDBOX === "seatbelt";
const localBindingConfig = {
  main: "./worker/index.ts",
  compatibility_flags: ["nodejs_compat"],
  d1_databases: d1 ? [{ binding: d1, database_name: "watermelon-d1", database_id: PLACEHOLDER_DATABASE_ID }] : [],
  r2_buckets: r2 ? [{ binding: r2, bucket_name: "watermelon-r2" }] : [],
};

export default defineConfig(async ({ command }) => {
  process.env.WRANGLER_WRITE_LOGS ??= "false";
  process.env.WRANGLER_LOG_PATH ??= ".wrangler/logs";
  process.env.MINIFLARE_REGISTRY_PATH ??= ".wrangler/registry";
  const useCloudflareWorkerRuntime = command === "build" || process.env.CODEX_CLOUDFLARE_DEV === "1";
  const { cloudflare } = useCloudflareWorkerRuntime ? await import("@cloudflare/vite-plugin") : { cloudflare: null };
  return {
    server: {
      host: "0.0.0.0",
      ...(isCodexSeatbeltSandbox ? { watch: { useFsEvents: false, usePolling: true } } : {}),
    },
    plugins: [
      vinext(),
      sites(),
      ...(cloudflare ? [cloudflare({ inspectorPort: false, viteEnvironment: { name: "rsc", childEnvironments: ["ssr"] }, config: localBindingConfig })] : []),
    ],
  };
});
