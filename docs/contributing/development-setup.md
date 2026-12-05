---
title: Development workflow
sidebar_position: 3
description: Check your change to the N-Ops web or mobile app and open a pull request.
---

# Development workflow

How to contribute code to the web app and the mobile app. By taking part you agree to follow the [Code of Conduct](./code-of-conduct.md).

:::warning[Security issues]
Don't open a public issue. See [Reporting a vulnerability](/security/reporting-vulnerabilities).
:::

## Before you start

- Search the existing issues first: [web app](https://github.com/Neko-Nik-Org/N-Ops-Admin-UI/issues), [mobile app](https://github.com/Neko-Nik-Org/N-Ops-Mobile-App/issues).
- For anything bigger than a small fix, open an issue to agree on the approach before writing code.
- Both apps follow the [Main API](https://github.com/Neko-Nik-Org/N-Ops-Main-API). A change that needs a new or different endpoint usually starts there.

## Set up and check

| App | Start and UI structure | Run before pushing |
| --- | --- | --- |
| Web app | [Web app](./web-app.md) | `npm run test && npm run build` |
| Mobile app | [Mobile app](./mobile-app.md) | `npm run lint && npm run typecheck && npm test` |

- Fork the repository and branch from `main`, for example `fix/otp-paste` or `feat/tag-filter`.
- Add or update tests for what you changed: in `test/` (mirroring `src/`) for the web app, in `__tests__/` for the mobile app.
- In the web app, `npm run dev` shows type and lint errors as you code, and a Git hook checks staged files on commit.
- When you change the mobile UI, check it in portrait and landscape, on a phone and a tablet.

## All changes

- Every source file starts with the GPL-3.0 license header used in the existing files.
- Use [Conventional Commits](https://www.conventionalcommits.org/), for example `feat: add tag picker` or `fix: keep the top bar visible while scrolling`. Common types are `feat`, `fix`, `docs`, `refactor`, `test`, `chore` and `ci`.

## Open a pull request

- Describe what changed and why, and link the issue (`Closes #123`).
- Include screenshots or a short recording for UI changes: light and dark themes if colors changed, and portrait and landscape for the mobile app.
- Keep pull requests focused. Unrelated clean-ups belong in their own pull request.
- Add a line under **Unreleased** in `CHANGELOG.md` for changes users can see.

## Report a bug

Include the steps to reproduce, your browser or device, the version or commit, and any console or network output **with tokens, secrets and personal data removed**.
