# seedoubleyou.dev

The front page is a full-screen swarm of glowing ledworks.

- **Settings:** `src/swarm-config.ts` lists every setting with its default
  value, grouped into `ledwork` (magnets), `environment` (box size, glow,
  lighting) and `behavior` (start colours, drift, colour mixing, activity,
  breathing, spin and tap reactions), plus the number of ledworks and the hint
  text at the top. Change what you like; anything you delete uses its default.
- **The swarm itself** is the prebuilt, minified file
  `public/ledwork/ledwork-swarm.min.js`. To update it, rebuild it in the
  ledworkviz project and copy the new file over this one.
- **Projects:** the "projects" button opens a window listing the entries in
  `src/projects.ts` (images in `public/projects/`). Projects with
  `pinned: true` come first, then the rest by `published` date, newest first.
  `/kidster/` and
  `/striptease/` are served by their own repositories, not by this build.
- **ledwork page:** `ledwork/index.html` and `ledwork/ledwork.css`, images in
  `public/ledwork/img/`, copied from the old ledwork.org. Every extra page
  must be listed under `build.rollupOptions.input` in `vite.config.ts`.
- **Deploy:** push to `master` and the GitHub Action in
  `.github/workflows/deploy.yml` builds the site and publishes it to GitHub
  Pages. No build output is committed.
- **Build locally:** `npm install`, then `npm run build`. Vite writes the site
  to `dist/` (ignored by git); `npm run preview` serves it.
- **Develop:** `npm run dev`.
