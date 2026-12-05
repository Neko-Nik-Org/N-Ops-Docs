---
title: Vault
sidebar_position: 6
description: Manage vault projects, secrets and secret versions.
---

# Vault

Secrets belong to a **project** and carry a **tag**. Values are encrypted with the organization's key. Routes need the `x-nops-token` header and the permissions shown.

## Projects

| Method and path | Permissions | What it does |
| --- | --- | --- |
| `GET /vault/project/list` | `vault:project:view` | Query: `limit`, `offset`, optional `project_name` |
| `GET /vault/project/detail/{project_id}` | `vault:project:view` | One project |
| `POST /vault/project/create` | `vault:project:view`, `vault:project:create` | Body: `project_name`, `details` (any JSON). Returns `201` |
| `PUT /vault/project/update/{project_id}` | `vault:project:view`, `vault:project:edit` | Same body as create |
| `DELETE /vault/project/delete/{project_id}` | `vault:project:view`, `vault:project:delete` | Delete the project and everything in it |

## Secrets

| Method and path | Permissions | What it does |
| --- | --- | --- |
| `POST /vault/secret/keys/create` | `vault:keys:view`, `vault:keys:create`, tag access | Create a secret. Returns `201` |
| `PUT /vault/secret/keys/update` | `vault:keys:view`, `vault:keys:edit`, tag access | Add a new version and make it current. Returns `201` |
| `GET /vault/secret/keys/list` | `vault:keys:view`, tag access | Query: `project_id`, `tag_id`, `limit`, `offset` |
| `GET /vault/secret/keys/list-versions` | `vault:keys:view`, tag access | Query: `project_id`, `secret_id`, `tag_id`, `limit`, `offset` |
| `GET /vault/secret/keys/read/{secret_id}/{version_number}` | `vault:keys:view`, tag access | Read one value |
| `PATCH /vault/secret/keys/rollback/{secret_id}/{version_number}` | `vault:keys:edit`, tag access | Make an older version current |
| `DELETE /vault/secret/keys/delete` | `vault:keys:view`, `vault:keys:delete`, tag access | Query: `project_id`, `tag_id`, `secret_id`. Removes all versions. Returns `204` |

Both list endpoints return `{"total_count": 0, "data": []}`. Lists never include values.

### Create a secret

```bash
curl -X POST "$NOPS_URL/vault/secret/keys/create" \
  -H "x-nops-token: $NOPS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "project_id": 1,
    "tag_id": 1,
    "secret_name": "DATABASE_PASSWORD",
    "secret_value": "s3cret",
    "hide_from_ui": false,
    "details": {}
  }'
```

- `secret_name`: letters, digits, `_` and `-` only. Unique per project and tag.
- `secret_value`: not empty, at most 255 bytes.

For a new version, send the same body with `secret_id` in place of `secret_name`.

### Read a secret

```bash
curl "$NOPS_URL/vault/secret/keys/read/12/1" -H "x-nops-token: $NOPS_TOKEN"
```

The response has `project_id`, `secret_id`, `tag_id`, `secret_value`, `hide_from_ui` and `details`.

:::note[Hidden secrets]
A version saved with `hide_from_ui: true` returns `404` here. Reading hidden values needs API keys, which are [not available yet](./authentication.md#api-keys).
:::
