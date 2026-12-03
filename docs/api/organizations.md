---
title: Organizations (super admin)
sidebar_label: Organizations
sidebar_position: 7
description: Create and manage organizations with the super admin key.
---

# Organizations (super admin)

For whoever runs the server. Every route needs the `x-nops-admin-key` header with the value of `SUPER_ADMIN_KEY`. Keep these routes off the public internet where you can.

All paths start with `/super-admin/organization`.

| Method and path | What it does |
| --- | --- |
| `GET /list` | Query: `limit`, `offset`, optional `organization_name` |
| `GET /get/{organization_id}` | One organization |
| `GET /check-name/{organization_name}` | `{"is_available": true}` |
| `POST /create` | Create an organization. Returns `201` |
| `PUT /state/{organization_id}/{is_active}` | `true` to enable, `false` to disable |
| `PUT /update/name/{organization_id}` | Body: JSON string |
| `PUT /update/basic/{organization_id}` | Body: any JSON, replaces `organization_info` |
| `PUT /update/billing/{organization_id}` | Body: any JSON, replaces `billing_info` |
| `PUT /update/quota/{organization_id}` | Body: the quota fields below |
| `DELETE /delete/{organization_id}` | Returns `204`, or `226` if nothing was deleted |
| `POST /invite/{organization_id}/admin` | Body: JSON string with an email. Invites a first admin with every permission. The invitation lasts 7 days |

`organization_id` is a UUID.

## Create an organization

```bash
curl -X POST "$NOPS_URL/super-admin/organization/create" \
  -H "x-nops-admin-key: $SUPER_ADMIN_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "organization_name": "Acme",
    "organization_info": {},
    "billing_info": {},
    "is_active": true,
    "allocated_ai_credit": 0,
    "allocated_storage_bytes": 1073741824,
    "user_limit": 10,
    "server_limit": 5,
    "workflow_limit": 5,
    "ss_project_limit": 5,
    "ss_keys_limit": 100,
    "ss_notes_limit": 100
  }'
```

The quota fields are everything from `allocated_ai_credit` down. `ss_keys_limit` and `ss_notes_limit` apply per vault project.
