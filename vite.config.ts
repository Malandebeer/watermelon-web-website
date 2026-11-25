import { defineConfig } from "vite";
import vinext from "vinext";
import { cloudflare } from "@cloudflare/vite-plugin";
import { imagesOptimizer } from "@vinext/cloudflare/images/images-optimizer";
import { statSync } from "node:fs";
import { footerVideoFiles } from "./lib/footer-video";

export default defineConfig({
  define: {
    __FOOTER_VIDEO_BYTES__: JSON.stringify(
      Object.fromEntries(footerVideoFiles.map((file) => [file, statSync(`public${file}`).size])),
    ),
  },
  plugins: [
    vinext({ images: { optimizer: imagesOptimizer() } }),
    cloudflare({ viteEnvironment: { name: "rsc", childEnvironments: ["ssr"] } }),
  ],
});
