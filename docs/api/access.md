---
title: Roles, policies and tags
sidebar_position: 5
description: Manage roles and permissions, access restriction policies and resource tags.
---

# Roles, policies and tags

Routes need the `x-nops-token` header and the permissions shown.

## Roles

| Method and path | Permissions | What it does |
| --- | --- | --- |
| `GET /user/roles/list` | `user:role:view` | Query: `limit`, `offset`, optional `role_name_search` |
| `GET /user/roles/fetch/{role_id}` | `user:role:view` | One role |
| `POST /user/roles/create` | `user:role:view`, `user:role:create` | Create a role. Returns `201` |
| `PATCH /user/roles/update/info/{role_id}` | `user:role:view`, `user:role:edit` | Body: `role_name`, `role_description` |
| `PUT /user/roles/update/permissions/{role_id}` | `user:role:view`, `user:role:edit` | Body: every field below except name and description |
| `DELETE /user/roles/delete/{role_id}` | `user:role:view`, `user:role:delete` | Delete a role with no users. Returns `204` |

```json
{
  "role_name": "Developer",
  "role_description": "Reads secrets for one team",
  "permissions": ["vault:project:view", "vault:keys:view"],
  "allowed_linux_users": ["deploy"],
  "allowed_tags": [1],
  "can_approve_approvals": false,
  "can_bypass_approvals": false
}
```

You can only create, change or delete a role that stays within your own permissions, Linux users, tags and approval rights. `permissions` cannot be empty. An empty `allowed_tags` or `allowed_linux_users` means no restriction.

### Permissions

| Area | Permissions |
| --- | --- |
| Tags | `tag:create`, `tag:edit`, `tag:delete` |
| Roles | `user:role:view`, `user:role:create`, `user:role:edit`, `user:role:delete` |
| Users | `user:view`, `user:create`, `user:edit`, `user:delete` |
| Invitations | `user:invite:view`, `user:invite:create`, `user:invite:delete` |
| Access restriction policies | `policy:ar:view`, `policy:ar:create`, `policy:ar:edit`, `policy:ar:delete` |
| Vault projects | `vault:project:view`, `vault:project:create`, `vault:project:edit`, `vault:project:delete` |
| Vault secret keys | `vault:keys:view`, `vault:keys:create`, `vault:keys:edit`, `vault:keys:delete` |

## Access restriction policies

| Method and path | Permissions | What it does |
| --- | --- | --- |
| `GET /policy/access-restriction/list` | `policy:ar:view` | Query: `limit`, `offset`, optional `policy_name` |
| `GET /policy/access-restriction/get/{policy_id}` | `policy:ar:view` | One policy |
| `GET /policy/access-restriction/check/{policy_id}` | `policy:ar:view` | Number of users on the policy |
| `POST /policy/access-restriction/create` | `policy:ar:view`, `policy:ar:create` | Create a policy. Returns `201` |
| `PUT /policy/access-restriction/update/{policy_id}` | `policy:ar:view`, `policy:ar:edit` | Body: `policy_name`, `description` |
| `PATCH /policy/access-restriction/update/{policy_id}` | `policy:ar:view`, `policy:ar:edit` | Body: every field below except name and description |
| `DELETE /policy/access-restriction/delete/{policy_id}` | `policy:ar:view`, `policy:ar:delete` | Delete a policy. Returns `204` |

```json
{
  "policy_name": "Office only",
  "description": "Sign in from the office network",
  "enforce_totp_2fa": false,
  "enforce_email_2fa": false,
  "allow_device_logins": true,
  "set_ip_restriction": true,
  "set_geo_restriction": false,
  "allowed_ips": ["203.0.113.0/24"],
  "allowed_geo_locations": []
}
```

`allowed_ips` uses CIDR ranges (IPv4 or IPv6). `allowed_geo_locations` uses ISO country codes. Responses name the fields `policy_description`, `has_ip_restriction` and `has_geo_restriction`.

## Tags

| Method and path | Permissions | What it does |
| --- | --- | --- |
| `GET /tag/list` | None | Tags you can access |
| `GET /tag/get/{tag_id}` | Access to the tag | One tag |
| `POST /tag/create` | `tag:create` | Body: `tag_name`, `tag_description`. Returns `201` |
| `PUT /tag/update` | `tag:edit` and access to the tag | Body: `tag_id`, `tag_name`, `tag_description`. Returns `201` |
| `DELETE /tag/delete/{tag_id}` | `tag:delete` and access to the tag | Delete a tag |
