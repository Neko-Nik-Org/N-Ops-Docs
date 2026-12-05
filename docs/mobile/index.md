---
slug: /
title: Mobile app
sidebar_label: Overview
sidebar_position: 1
description: The N-Ops app for iOS and Android, what works today, and how to build it.
---

# Mobile app

The [N-Ops mobile app](https://github.com/Neko-Nik-Org/N-Ops-Mobile-App) is for when you are away from a desk. It runs on phones and tablets, in portrait and landscape: iOS 15.1 or newer, Android 7.0 (API 24) or newer.

:::note[Early development]
There are no releases yet, so the app is not in the App Store or Google Play. To try it, [build it from source](#build-from-source).
:::

## What works today

| Area | Status |
| --- | --- |
| [Linking a phone](./link-your-phone.md) and unlinking it | Works |
| [App lock](./app-lock.md): PIN, Face ID or fingerprint, auto-lock | Works |
| Vault: projects and secrets | Works |
| Tags | The tag list loads and scopes the Vault |
| Profile and appearance (system, light, dark) | Works |
| Home, Servers, Approvals, Metrics, Inbox, Workflows | Screens are built but stay empty until the API provides the data |
| Services, Service logs | Placeholder screens |
| Tools | Lists the tools, but cannot run them yet |
| Push notifications | Not available yet |

Users, roles, permissions, invitations and tags are managed in the web app.

## Vault on your phone

- Create, edit and delete projects.
- Add secrets under a tag, add new versions, roll back and delete. Create tags in the web app first.
- Secret names use letters, numbers and `_`, and cannot start with a number. Values can be up to 255 bytes.
- Copying a secret asks for Face ID, fingerprint or your PIN. The clipboard is cleared after 30 seconds if it still holds the secret.
- A hidden secret can be used but never shown or copied.
- Deleting and rolling back ask you to confirm it is you.

What you can do depends on your [role](/api/access).

## Build from source

You need Node.js 22.11 or newer, the [React Native environment](https://reactnative.dev/docs/set-up-your-environment) for your platform, and a running [Main API](/api).

```bash
git clone https://github.com/Neko-Nik-Org/N-Ops-Mobile-App.git
cd N-Ops-Mobile-App
npm install
cd ios && bundle install && bundle exec pod install && cd ..   # iOS only
npm start          # Metro
npm run ios        # or: npm run android
```
