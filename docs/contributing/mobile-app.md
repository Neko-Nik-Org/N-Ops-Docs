---
title: "Mobile app: start and UI structure"
sidebar_label: Mobile app
sidebar_position: 5
description: Run the N-Ops mobile app locally and find your way around its screens and source folders.
---

# Mobile app: start and UI structure

## Tech stack

React Native 0.88, React 19, TypeScript, React Navigation (native stack and drawer), Reanimated, Vision Camera and Jest.

This page is for developers. To use the app, see [Mobile](/mobile).

## Start it

You need Node.js 22.11 or newer, npm, the [React Native environment](https://reactnative.dev/docs/set-up-your-environment) for iOS (Xcode, CocoaPods) or Android (Android Studio, JDK), and a running [Main API](https://github.com/Neko-Nik-Org/N-Ops-Main-API) to link to.

```bash
git clone https://github.com/Neko-Nik-Org/N-Ops-Mobile-App.git
cd N-Ops-Mobile-App
npm install
cd ios && bundle install && bundle exec pod install && cd ..   # iOS only
npm start          # Metro
npm run ios        # or: npm run android
```

| Command | What it does |
| --- | --- |
| `npm start` | Start Metro |
| `npm run ios` | Build and run on iOS |
| `npm run android` | Build and run on Android |
| `npm run lint` | ESLint |
| `npm run typecheck` | Type-check |
| `npm test` | Jest |

Build settings, such as the default server, are in `src/lib/config.ts`. To connect the app, see [Link your phone](/mobile/link-your-phone).

## Screen flow

```mermaid
flowchart TD
  Splash --> Linked{Phone linked?}
  Linked -- no --> Welcome --> Scan[Scan QR or type the code] --> Pin[Create a PIN]
  Pin --> Setup[First-time setup]
  Linked -- yes --> Lock[Unlock with PIN or Face ID]
  Setup --> Drawer[Drawer pages]
  Lock --> Drawer
```

Every drawer page has a top bar with the menu button, tag picker, inbox and profile. On screens 900 px wide or more, the drawer stays open as a side panel.

| Group | Menu entries |
| --- | --- |
| (top) | Home |
| Infrastructure | Servers, Services |
| Observe | Metrics, Service logs |
| Automation | Workflows, Tools, Approvals |
| Security | Vault |

Server, Inbox and Profile are reached from elsewhere and aren't listed. The menu is defined in `src/lib/menu.ts`.

## Source folders

```text
App.tsx            providers and the screen stack
src/
  screens/         sign-in, linking and lock screens
    Tabs.tsx       the drawer navigator
    tabs/          one file per drawer page
  components/      shared UI (Page, Buttons, FormSheet, TopBar, PinPad, ...)
  lib/             API client, session, navigation, PIN and other logic
  theme/           colors, fonts, layout and motion
  assets/          fonts
__tests__/         Jest tests
```

Import from `src/` with the `@/` prefix, for example `@/lib/api`.

## Add a drawer page

1. Create the screen in `src/screens/tabs/`, using `Screen` from `@/components/Page`.
2. Add it to `MENU` (or `HIDDEN`) in `src/lib/menu.ts`.
3. Register the component under the same name in `src/screens/Tabs.tsx`.
