---
title: "Web app: start and UI structure"
sidebar_label: Web app
sidebar_position: 4
description: Run the N-Ops web app locally and find your way around its screens and source folders.
---

# Web app: start and UI structure

## Tech stack

React 19, TypeScript, Vite, Tailwind CSS v4, TanStack Query, Jotai, React Router, React Hook Form with Yup, Recharts, Vitest with Testing Library, and oxlint.

## Start it

You need Node.js 22 (see `.nvmrc`), npm and a running [Main API](https://github.com/Neko-Nik-Org/N-Ops-Main-API) whose `ALLOWED_ORIGINS` includes `http://localhost:5173`.

```bash
git clone https://github.com/Neko-Nik-Org/N-Ops-Admin-UI.git
cd N-Ops-Admin-UI
cp .env.example .env    # set VITE_API_BASE_URL and VITE_TURNSTILE_SITE_KEY
npm install
npm run dev             # http://localhost:5173
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the dev server |
| `npm run build` | Type-check and build into `dist/` |
| `npm run preview` | Serve the production build locally |
| `npm run lint` | Lint with oxlint |
| `npm run typecheck` | Type-check |
| `npm run test` | Run the tests (Vitest) |

## Screen layout

```mermaid
flowchart TD
  App --> Providers[AppProviders: data cache, theme, toasts]
  Providers --> Router
  Router --> Auth[Sign-in pages]
  Router --> Shell[AppShell: sidebar and top bar]
  Shell --> Pages[Page for the current route]
```

The top bar has the tag picker, which scopes pages to one tag. The sidebar shows:

| Group | Entries |
| --- | --- |
| (top) | Home |
| Security | Approvals |
| Vault | Projects, Files, SSH keys, My vault |
| Access | Policies, Command library, Sign-in policies |
| Organization | Users, Invitations, Roles, Tags |

Some of these run on sample data; see [Project status](/get-started/status). Route paths and sidebar entries are both defined in `src/constants/routes.ts`.

## Source folders

```text
src/
  App.tsx, AppProviders.tsx   root component and app-wide providers
  routes/        router, guards and lazy page loading
  pages/         one folder per route (UI only)
  components/    UI used across features (AppShell/, form/, loading/)
  hooks/         every React hook
  api/           server requests
  store/         Jotai atoms and React contexts
  types/         app types
  constants/     fixed values and routes
  validation/    form validation
  utils/         pure helpers
  data/          sample data for endpoints that don't exist yet
  assets/        images, fonts and global CSS
test/            tests, mirroring src/
```

## Where a new file goes

- **It renders UI:** put it next to what uses it. One page: that page's folder. Used across features: `components/`.
- **It doesn't:** put it in the global folder for its kind, in the file for its area, such as `hooks/useVault.ts` or `utils/vault.ts`.
- **Imports go one way:** `routes` → `pages` → `components` → `hooks` → `api`. UI never imports from `api/` directly.

The full rules are in the [folder structure guidelines](https://github.com/Neko-Nik-Org/N-Ops-Admin-UI/blob/main/frontend-folder-structure-guidelines.md).
