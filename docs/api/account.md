---
title: Your account and devices
sidebar_position: 3
description: Endpoints for the signed-in user's profile, password, email and devices.
---

# Your account and devices

All routes here need the `x-nops-token` header. No extra permission is needed.

## Profile

| Method and path | Body | What it does |
| --- | --- | --- |
| `GET /user/self/profile` | | Your profile, permissions and tags |
| `PUT /user/self/profile` | `{"display_name": "...", "primary_email": "..."}` (email optional) | Update name and email |
| `GET /user/self/details` | | Your free-form details object |
| `POST /user/self/details` | Any JSON | Replace the details object. Returns `202` |
| `GET /user/self/ui-info` | | Saved UI preferences |
| `POST /user/self/ui-info` | Any JSON | Replace UI preferences. Returns `202` |
| `GET /user/self/org-info` | | Your organization, its limits and usage |
| `GET /user/self/user-name/check/{username}` | | `200` if available, `409` if taken |
| `POST /user/self/change-username` | JSON string | Change your username |
| `POST /user/self/change-password` | JSON string, base64 | Change your password |
| `DELETE /user/self/deactivate` | | Deactivate your account and end the session. An admin can reactivate it |

Username and password rules are listed in [Errors](./errors.md).

## Email verification

| Method and path | Body | Result |
| --- | --- | --- |
| `POST /user/self/verify-email/send` | | `201`, a code is emailed. `409` if already verified |
| `POST /user/self/verify-email/validate` | JSON string with the code | `200` verified, `400` wrong code, `410` expired |

The code lasts 5 minutes. A wrong code cancels it.

## Anti-phishing code

A phrase shown in emails from N-Ops so you can tell they are real.

| Method and path | Body | What it does |
| --- | --- | --- |
| `GET /user/self/anti-phishing-secret` | | Read it |
| `PUT /user/self/anti-phishing-secret` | JSON string, 4 to 16 letters, digits, `-` or `_` | Change it. Returns `204` |

## Devices

| Method and path | What it does |
| --- | --- |
| `POST /user/devices/generate` | Create a one-time [device token](./authentication.md#device-sign-in). Only one can be active |
| `GET /user/devices/check/device-token` | `true` while a device token is waiting to be used |
| `DELETE /user/devices/revoke` | Cancel the waiting device token |
| `GET /user/devices/list` | Your signed-in devices |
| `GET /user/devices/get/{session_id}` | One device |
| `DELETE /user/devices/delete/{session_id}` | Remove a device. Returns `204` |

A device has `session_id`, `device_name`, `device_type`, `device_identifier`, `device_details`, `created_at` and `last_accessed_at`.
