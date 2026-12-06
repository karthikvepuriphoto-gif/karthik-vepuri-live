import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Project site: https://karthikvepuriphoto-gif.github.io/karthik-vepuri-live/
// When a custom domain is connected, set `site` to it and `base` to "/".
export default defineConfig({
  site: "https://karthikvepuriphoto-gif.github.io",
  base: "/karthik-vepuri-live",
  trailingSlash: "always",
  integrations: [sitemap()],
});
