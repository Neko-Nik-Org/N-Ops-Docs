---
title: Authentication
sidebar_position: 2
description: Sign in, manage sessions, sign in from a device and reset a password.
---

# Authentication

Signing in returns a `session_id`. Send it in the `x-nops-token` header. A session lasts **3 hours**.

```bash
curl "$NOPS_URL/auth/session" -H "x-nops-token: $NOPS_TOKEN"
```

## Sign in

`POST /auth/login`

| Header | Value |
| --- | --- |
| `cf-turnstile-token` | Cloudflare Turnstile response token |
| `x-real-ip` | Client IP address, normally set by your reverse proxy |

Your proxy must overwrite `x-real-ip`, because IP and country restrictions trust it.

```json
{
  "user_name": "jane",
  "password": "BASE64_PASSWORD",
  "remember_me": true
}
```

`remember_me` decides whether the session can be refreshed.

The response has `session_id`, `is_2fa_required`, `is_2fa_enforced` and a `data` object with the user, organization, permissions and tags.

:::warning[Two-factor sign-in is not finished]
If the account has two-factor sign-in turned on, the response has `is_2fa_required: true` and a `temporary_auth_token` instead of a session. The endpoints that verify the second factor are not available yet.
:::

## Sessions

| Method and path | What it does | Success |
| --- | --- | --- |
| `GET /auth/session` | Permissions, tags, allowed Linux users and approval rights of this session | `200` |
| `GET /auth/verify` | Checks that the session is valid | `204` |
| `POST /auth/refresh` | Replaces the session with a new one and returns its `session_id`. Only if signed in with `remember_me` | `200` |
| `DELETE /auth/logout` | Ends the session | `204` |

## Device sign-in

For apps that stay signed in, such as the mobile app. The account's [access restriction policy](./access.md#access-restriction-policies) must allow device logins.

1. While signed in, create a device token with [`POST /user/devices/generate`](./account.md#devices). It is valid for 5 minutes and one attempt.
2. The new device calls `POST /auth/device/login`:

   ```json
   {
     "user_id": 42,
     "device_token": "TOKEN_FROM_STEP_1",
     "device_name": "My phone",
     "device_type": "mobile",
     "device_identifier": "unique-device-id",
     "device_details": {}
   }
   ```

   The response contains a `refresh_token`. Store it securely.

3. The device calls `POST /auth/device/refresh` to get a session:

   ```json
   {
     "user_id": 42,
     "device_identifier": "unique-device-id",
     "refresh_token": "REFRESH_TOKEN",
     "current_session_key": "PREVIOUS_SESSION_ID"
   }
   ```

   `current_session_key` is the session to end. Send an empty string the first time.

`DELETE /auth/device/logout` (needs `x-nops-token`) ends a device session and removes the device. Returns `204`.

## Forgotten password

| Method and path | Body | Success |
| --- | --- | --- |
| `POST /auth/reset/password` | A JSON string with the email address. Needs the `cf-turnstile-token` and `x-real-ip` headers | `201`, a code is emailed |
| `PUT /auth/reset/password` | `{"otp": "...", "user_email": "...", "new_password": "BASE64"}` | `200` |

The email address must be verified. The code lasts 5 minutes, and a wrong code cancels the request.

## API keys

Read-only API keys for apps and pipelines are planned. The current API has no endpoint to create or use them.
