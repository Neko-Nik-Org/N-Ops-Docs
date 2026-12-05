---
title: Link your phone
sidebar_position: 2
description: Sign in to the mobile app with a QR code or one-time code from the web app. No password is typed on the phone.
---

# Link your phone

You never type a password into the mobile app. You link it to your account from the web app.

Your [access restriction policy](/api/access#access-restriction-policies) must allow device logins. If it doesn't, ask an admin.

## Scan the QR code

1. In the web app, open **Account → Devices → Link a mobile device** and choose **Get a code**.
2. Open N-Ops on your phone, choose **Link this phone** and point the camera at the QR code.
3. If the app asks **Link to this server?**, continue only if the address is your own N-Ops server.
4. [Create a PIN](./app-lock.md), then choose your preferences.

## Can't scan?

1. Tap **Can't scan? Type the code**.
2. Enter the **User ID** and **Device code** shown under the QR code.
3. Self-hosting? Tap **Self-hosted? Set server address** and enter your API's address. It must use HTTPS.

The code works once, for 5 minutes. A wrong user ID or code uses it up, so get a new one.

## Staying signed in

The app renews its session by itself. A phone that isn't used for 7 days has to be linked again.

## Unlink a phone

- **On the phone:** open your profile and choose to unlink. The app clears its saved sign-in and PIN.
- **In the web app:** remove the device under **Account → Devices**.

:::warning[Lost phone]
Removing a device in the web app stops it from renewing its sign-in, but a session it already has can keep working for **up to 3 hours**.
:::

The underlying endpoints are described in [device sign-in](/api/authentication#device-sign-in).
