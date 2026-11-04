import { defineConfig } from "vite";
import vinext from "vinext";
import { cloudflare } from "@cloudflare/vite-plugin";
import { imagesOptimizer } from "@vinext/cloudflare/images/images-optimizer";
import { statSync } from "node:fs";

export default defineConfig({
  define: { __FOOTER_VIDEO_BYTES__: statSync("public/art/footer-video.5a6f80759c7b.mp4").size },
  plugins: [
    vinext({ images: { optimizer: imagesOptimizer() } }),
    cloudflare({ viteEnvironment: { name: "rsc", childEnvironments: ["ssr"] } }),
  ],
});
