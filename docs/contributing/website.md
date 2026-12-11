---
title: "Website: start it"
sidebar_label: Website
sidebar_position: 6
description: Run the nops.app marketing site locally.
---

# Website: start it

The marketing site at [nops.app](https://nops.app) is built with [Astro](https://astro.build) and lives in [N-Ops-WebSite](https://github.com/Neko-Nik-Org/N-Ops-WebSite). You need Node.js 22.12 or newer. Pages are in `src/pages/`.

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Start the dev server at `localhost:4321` |
| `npm run build` | Build the production site into `./dist/` |
| `npm run preview` | Preview the production build locally |

`astro.config.mjs` sets `site` to `https://nops.app` for canonical URLs and the sitemap. Update it if the domain changes.
