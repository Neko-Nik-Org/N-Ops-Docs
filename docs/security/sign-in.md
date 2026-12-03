---
title: Sign-in and MFA
sidebar_position: 2
description: Multi-factor sign-in, IP allowlists and geo-restrictions.
---

# Sign-in and MFA

## Multi-factor sign-in

Every sign-in needs the password plus a second factor:

| Factor | Notes |
| --- | --- |
| Authenticator app (TOTP) | Any standard authenticator app |
| Security key (WebAuthn / FIDO2) | Hardware keys and platform passkeys |
| Email code | A one-time code sent to the person's email |

:::tip
Security keys resist phishing best. Ask admins to use one.
:::

## IP allowlists

Limit sign-ins to trusted address ranges, such as your office or VPN.

## Geo-restrictions

Block sign-ins from countries where your team doesn't work.

## The mobile app

The mobile app never takes a password. It is linked from the web app with a QR code and protected with a PIN. See [Link your phone](/mobile/link-your-phone).
