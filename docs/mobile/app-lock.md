---
title: App lock
sidebar_position: 3
description: How the PIN, Face ID and fingerprint unlock, and auto-lock work in the N-Ops mobile app.
---

# App lock

The mobile app can reveal secrets, so it locks itself.

## PIN

You create a 6-digit PIN after linking. The app warns you about easy ones, such as repeated digits or straight runs; pick another, or enter it again to use it anyway. The PIN never goes to the server. Only a salted hash is kept, in the phone's secure storage.

Change it from your profile. The app asks for the current one first.

## Face ID and fingerprint

Turn them on to unlock without the PIN. You can always use the PIN instead. If a new face or fingerprint is added to the phone, biometric unlock switches off until you enter your PIN again.

## When it locks

- Every time the app starts.
- When you come back after it has been in the background. The default is 1 minute; your profile also offers immediately, 5 or 15 minutes.
- Straight away, with the lock button in the side menu.

In the app switcher, a plain cover hides what was on screen.

## Confirming it is you

Sensitive actions, such as copying a secret, ask for Face ID or fingerprint. Phones without biometrics set up ask for the PIN.

## Wrong PINs

| Wrong attempts | What happens |
| --- | --- |
| 3 | Wait 5 minutes |
| 6 | Wait 5 minutes again |
| 9 in a row | The phone unlinks itself and clears its saved sign-in |

## Forgot your PIN?

Choose **Forgot PIN?**. The phone is unlinked and its data cleared. Link it again with a new code.
