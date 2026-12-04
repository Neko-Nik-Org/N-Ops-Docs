---
title: People, roles & audit
sidebar_position: 2
description: Invite people, give them roles, manage API keys and tags, and read the audit log.
---

# People, roles & audit

:::note
Users, roles, tags and invitations work today. API keys, multi-factor sign-in and the audit log are not working yet. See [Project status](/get-started/status).
:::

Who is in, what they can do, and what they did.

## What you can do

- Invite people and give each one a **role** (role-based access control).
- Create **tags** to group servers, secrets and people.
- Require **multi-factor sign-in** for everyone.
- Create **read-only API keys** scoped to specific secrets.
- Search the **audit log** for any sign-in, reveal, command or change.

## Invitations

Invite someone by email with a role, an optional sign-in policy, an expiry from 1 hour to 21 days and a note. Pending invitations can be revoked.

## Roles

A role is a set of permissions. Give each person the smallest role that covers their job; you can always widen it later. What a person can do on a given server also depends on that server's [access policy](./servers-and-access.md#access-policies): both have to allow an action.

## Tags

Tags are the glue between modules. The same `production` tag can group servers, limit who can reveal which secrets, and filter the mobile app.

## API keys

API keys are read-only and scoped to the secrets an app or pipeline needs. See [API authentication](/api/authentication).

## Audit log

Everything is written down, with sensitive values redacted. Each person sees the audit log filtered to their own permissions. See [Audit log](/security/audit-log) for what is recorded and how to export it.
