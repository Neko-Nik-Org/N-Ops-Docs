---
title: Access control
sidebar_position: 3
description: Roles, server access policies, approvals and read-only API keys.
---

# Access control

:::note
**Roles** and tags work today. Server access policies, approvals and API keys are not working yet. See [Project status](/get-started/status).
:::

## Two checks, both must pass

An action on a server goes ahead only if:

1. the person's **role** allows it, **and**
2. the server's **access policy** allows it.

```mermaid
flowchart TD
    R[Request] --> P{Role allows it?}
    P -- no --> X[Refused]
    P -- yes --> S{Server policy allows it?}
    S -- no --> X
    S -- needs approval --> A[Held for approval]
    S -- yes --> Q[Queued]
    A -- approved --> Q
    A -- rejected --> X
```

## Roles

Roles grant only what each job needs. See [People, roles & audit](/guides/people-roles-and-audit).

## Server access policies

Attached to servers through tags. They decide which commands may run, whether SSH is allowed, and what needs approval. See [Access policies](/guides/servers-and-access#access-policies).

## Approvals

Sensitive actions are held until an admin approves them. Decisions are final and locked. See [Approvals & sign-off](/guides/approvals).

## API keys

Read-only and scoped to specific secrets. See [API authentication](/api/authentication).
