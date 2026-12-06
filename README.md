# Karthik Vepuri Live

Live-video portfolio for Karthik Vepuri: event livestreaming (the core service), with a highlight film, short vertical cuts and custom thumbnails offered as optional add-ons.
Astro static site, deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

Live: https://karthikvepuriphoto-gif.github.io/karthik-vepuri-live/

## Add a video
Everything lives in one list: `src/data/videos.ts`. Add an entry with the YouTube id.

- `kind: "live"`: full livestream (16:9). The first one is the large featured player; extra ones appear in a grid under it.
- Add-ons (highlight film, short cuts, custom thumbnails) are text cards in the `addons` array at the top of `src/pages/index.astro`; they have no example videos yet. The `short` kind and `crop916` flag remain in the data type for when examples exist.

Players are click-to-play facades; the YouTube embed (youtube-nocookie.com) only loads when a visitor clicks play.

## Settings
`src/data/site.ts`: email, location, link to the photography site, YouTube channel.
Contact is email only (a mailto form). Pricing is intentionally not on the site.

## Develop
```
npm install
npm run dev
npm run build
```
If a custom domain is added later, change `site` and set `base: "/"` in `astro.config.mjs`.
