---
title: Improve the docs
sidebar_position: 2
description: How docs.nops.app is organized, how to run it locally, and how to add pages and sections.
---

# Improve the docs

docs.nops.app is a [Docusaurus](https://docusaurus.io) 3.10 site. Every section in the top menu is its own folder under `docs/`, with its own sidebar and URL.

## Run it locally

```bash
npm install
npm start          # dev server at http://localhost:3000
npm run build      # production build, fails on broken links
npm run serve      # preview the production build
```

## How it is organized

```text
docs/
├── get-started/     → /get-started    (the default docs instance)
├── guides/          → /guides
├── self-hosting/    → /self-hosting
├── agent/           → /agent
├── api/             → /api
├── mobile/          → /mobile
├── security/        → /security
└── contributing/    → /contributing
changelog/           → /changelog      (the blog, used as a changelog)
src/pages/index.tsx  → /               (the home page)
src/data/home.ts     → all the home page copy
```

Each section is a separate docs plugin instance, listed once in the `SECTIONS` array at the top of `docusaurus.config.ts`.

## Add a page

1. Create a `.md` file in the right section folder.
2. Add front matter:

   ```md
   ---
   title: Page title
   sidebar_position: 3
   description: One sentence for search results and link previews.
   ---
   ```

3. The sidebar updates by itself. Order folders with a `_category_.json` file.

## Add a section

1. Add `{id: 'my-section', label: 'My section'}` to `SECTIONS` in `docusaurus.config.ts`.
2. Create `docs/my-section/index.md` with `slug: /` in its front matter.
3. Add a card for it in `src/data/home.ts` if it should appear on the home page.

The new section gets its own menu item, sidebar, search coverage and URL automatically.

## Version a section

Sections are versioned on their own, so the API can be on v2 while the guides are on v1:

```bash
npm run docusaurus docs:version:api 1.0          # the API section
npm run docusaurus docs:version 1.0              # Get Started (default instance)
```

## Deploy

The site is deployed as Cloudflare Workers static assets, configured in `wrangler.jsonc`. Wrangler needs Node.js 22.12 or newer.

```bash
npx wrangler login   # once
npm run preview      # build and serve locally with Wrangler
npm run deploy       # build and publish
```

## Writing style

- Short sentences. One idea per paragraph.
- Write for the person doing the task, not about the software.
- Put unconfirmed details behind a `:::note[Work in progress]` box (titles go in square brackets), and leave a `{/* TODO */}` comment saying what is missing.
- Diagrams: use a code block with the language set to `mermaid`.
