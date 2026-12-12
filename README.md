# website

This is my website. I forked it from Astro Nano because I liked the design but wanted to make some changes. Check out some of my posts, I promise they're interesting.

## Plain version

The whole site is also built under `/plain/` (see `src/layouts/PlainLayout.astro`) for slow connections and old browsers: text and links only — no JavaScript, no webfonts, no Tailwind, just inline system-font CSS. Footer links toggle between the two versions.

It needs no maintenance: plain pages render from the same sources as the pretty ones (content collections, `consts.ts`) at build time, so new posts, resume entries, and PGP keys show up in both automatically. Keep shared copy (like the home intro) in `consts.ts` and it can never drift. Plain pages canonical to their pretty counterparts and stay out of the sitemap.

The pretty site degrades gracefully on its own too — entrance animations are gated on `html.js` and `prefers-reduced-motion`, so everything is readable without JavaScript.
