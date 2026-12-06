# Karthik Vepuri Live

Live-video portfolio for Karthik Vepuri: event livestreaming plus short vertical cuts.
Astro static site, deployed to GitHub Pages by `.github/workflows/deploy.yml` on every push to `main`.

Live: https://karthikvepuriphoto-gif.github.io/karthik-vepuri-live/

## Add a video
Everything lives in one list: `src/data/videos.ts`. Add an entry with the YouTube id.

- `kind: "live"`: full livestream (16:9). The first one is the large featured player; extra ones appear in a grid under it.
- `kind: "short"`: vertical 9:16 cut. All appear side by side in the short-cuts section. With none, the section shows an offer card (no example video).
- For Shorts, set `crop916: true` (YouTube's thumbnail is a letterboxed 16:9 frame).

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
