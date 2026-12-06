import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

// Project site: https://karthikvepuriphoto-gif.github.io/kvlive/
// When a custom domain is connected, set `site` to it and `base` to "/".
export default defineConfig({
  site: "https://karthikvepuriphoto-gif.github.io",
  base: "/kvlive",
  trailingSlash: "always",
  integrations: [sitemap()],
});
