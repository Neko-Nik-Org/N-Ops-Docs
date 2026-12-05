---
title: Sign-in and MFA
sidebar_position: 2
description: Passwords, sign-in policies with IP and country limits, password reset and the mobile app.
---

# Sign-in and MFA

## Password sign-in

People sign in with a username, password and a CAPTCHA check. A session lasts 3 hours and can be renewed with "keep me signed in". Passwords are stored as Argon2 hashes.

## Two-factor sign-in

:::warning[Not available yet]
Authenticator app and email codes are planned, along with security keys. The screens and policy switches exist, but the API can't verify a second factor. **Don't turn on 2FA enforcement yet.**
:::

## Sign-in policies

A policy is assigned to a user and can:

- limit sign-in to IP addresses or CIDR ranges, such as your office or VPN,
- limit sign-in to chosen countries (needs location data in the database),
- allow or refuse the mobile app.

See the [API reference](/api/access#access-restriction-policies).

## Forgotten password

**Forgot password** emails a code that lasts 5 minutes. The account's email must be verified. A verified address also gets a notice when the password changes.

## The mobile app

The mobile app never takes a password. It is linked from the web app with a QR code and protected with a PIN. See [Link your phone](/mobile/link-your-phone).
