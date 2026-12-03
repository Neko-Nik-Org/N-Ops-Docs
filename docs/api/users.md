---
title: Users and invitations
sidebar_position: 4
description: Create and manage users, and invite people to an organization.
---

# Users and invitations

Routes need the `x-nops-token` header and the permissions shown.

## Users

| Method and path | Permissions | What it does |
| --- | --- | --- |
| `GET /user/admin/list` | `user:view` | List users. Query: `limit`, `offset`, optional `user_name` |
| `GET /user/admin/fetch/{user_id}` | `user:view` | One user |
| `POST /user/admin/create` | `user:view`, `user:create`, `user:role:view` | Create a user and send a welcome email |
| `PUT /user/admin/update/{user_id}` | `user:view`, `user:edit` | Body: `display_name`, `user_details`, optional `primary_email` |
| `PUT /user/admin/change-username/{user_id}` | `user:view`, `user:edit` | Body: JSON string |
| `PUT /user/admin/reset/password/{user_id}` | `user:view`, `user:edit` | Body: JSON string, base64. Active users only |
| `PATCH /user/admin/verify-email/{user_id}` | `user:view`, `user:edit` | Mark the email as verified |
| `PUT /user/admin/role/{user_id}/assign/{role_id}` | `user:view`, `user:edit`, `user:role:view` | Change a user's role. Not allowed on yourself |
| `PUT /user/admin/ar-policy/{user_id}/assign` | `user:view`, `user:edit`, `policy:ar:view` | Query: `access_restriction_policy_id`. Leave it out to remove the policy. Not allowed on yourself |
| `PATCH /user/admin/deactivate/{user_id}` | `user:view`, `user:edit` | Deactivate a user |
| `DELETE /user/admin/delete/{user_id}` | `user:view`, `user:delete` | Permanently delete a user and their data |

:::caution
`user:create` lets its holder create users with any role, regardless of their own role and tag limits. Grant it only to trusted people.
:::

### Create a user

```bash
curl -X POST "$NOPS_URL/user/admin/create" \
  -H "x-nops-token: $NOPS_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "user_name": "jane",
    "display_name": "Jane",
    "primary_email": "jane@example.com",
    "user_details": {},
    "is_active": true,
    "role_id": 3,
    "password": "BASE64_PASSWORD",
    "access_restriction_policy_id": null
  }'
```

A user has `user_id`, `user_name`, `display_name`, `user_details`, `primary_email`, `is_email_verified`, `is_active`, `role_id`, `access_restriction_policy_id`, `has_totp_2fa`, `has_email_2fa`, `created_at`, `updated_at` and `last_login_at`.

## Invitations

| Method and path | Permissions | What it does |
| --- | --- | --- |
| `GET /invite/list` | `user:invite:view` | Query: `limit`, `offset`, optional `email` |
| `POST /invite/new` | `user:invite:create`, `user:create` | Email an invitation. Returns `201` |
| `DELETE /invite/delete/{invitation_id}` | `user:invite:view`, `user:invite:delete` | Cancel an invitation. Returns `204` |
| `POST /invite/join/{invitation_code}` | None, no sign-in | Accept an invitation and create the account |

### Send an invitation

```json
{
  "invite_to_email": "sam@example.com",
  "invitation_notes": "Welcome to the team",
  "role_id": 3,
  "access_restriction_policy_id": null,
  "expiration_datetime": "2026-12-10T12:00:00Z"
}
```

The email must be lowercase and not already used or invited. The expiry must be between 1 hour and 21 days from now.

### Accept an invitation

The body has the same fields as [Create a user](#create-a-user). The email, role and policy come from the invitation: `primary_email`, `role_id` and `is_active` must still be present, but their values are ignored.
