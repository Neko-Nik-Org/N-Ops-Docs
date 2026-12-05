---
slug: /
title: API
sidebar_label: Overview
sidebar_position: 1
description: HTTP API reference for the N-Ops Main API.
---

# API

Reference for the [N-Ops Main API](https://github.com/Neko-Nik-Org/N-Ops-Main-API), the control-plane backend. The web and mobile apps use these endpoints.

:::note[In active development]
This reference follows the current source. Paths and fields may still change between releases.
:::

## Conventions

- The server listens on port `8686`. There is no path prefix or version segment.
- Request bodies are JSON. Send `Content-Type: application/json`. Where the body is "a JSON string", send a quoted value such as `"hello"`.
- Passwords are sent **base64 encoded**. This is not encryption, so always use HTTPS.
- List endpoints take `limit` and `offset` query parameters. Both are required.
- Dates are ISO 8601 in UTC.

The examples assume:

```bash
export NOPS_URL=https://nops.example.com
export NOPS_TOKEN=your-session-id
```

## Authentication types

| Routes | Header |
| --- | --- |
| Most routes | `x-nops-token: <session_id>`, see [Authentication](./authentication.md) |
| `/super-admin/...` | `x-nops-admin-key: <SUPER_ADMIN_KEY>` |
| Health, login, password reset, device login and refresh, joining an invite | None |

## Health check

`GET /health/service`

Returns `200` with `All services are running!`. Returns `412` with code `E111` (database) or `E101` (Redis) when a dependency is down.

```bash
curl "$NOPS_URL/health/service"
```

## Reference

| Section | Base path |
| --- | --- |
| [Authentication](./authentication.md) | `/auth` |
| [Your account and devices](./account.md) | `/user/self`, `/user/devices` |
| [Users and invitations](./users.md) | `/user/admin`, `/invite` |
| [Roles, policies and tags](./access.md) | `/user/roles`, `/policy/access-restriction`, `/tag` |
| [Vault](./vault.md) | `/vault/project`, `/vault/secret/keys` |
| [Organizations (super admin)](./organizations.md) | `/super-admin/organization` |
| [Errors](./errors.md) | |
