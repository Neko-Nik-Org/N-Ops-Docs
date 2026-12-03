---
slug: /
title: Security
sidebar_label: Overview
sidebar_position: 1
description: How N-Ops decides who gets in, what they can do, what stays secret and what gets written down.
---

# Security

N-Ops is built to be locked down and easy to check. The controls fall into four groups.

| Group | Controls | Read more |
| --- | --- | --- |
| **Who gets in** | Password plus MFA (authenticator app, security key or email code), IP allowlists, geo-restrictions | [Sign-in and MFA](./sign-in.md) |
| **What they can do** | Roles, server access policies, approvals, read-only API keys | [Access control](./access-control.md) |
| **What stays secret** | AES-256-GCM encryption, tag-based reveal, version history, redaction | [Secrets & encryption](./secrets-and-encryption.md) |
| **What gets written down** | Searchable audit log, recorded sessions, scheduled log delivery | [Audit log](./audit-log.md) |

Each control sits at a step of [how a request flows](/get-started/concepts/architecture): sign-in and permissions are checked at step 2, secrets are kept at step 3, and everything is recorded at step 5.

## Found a vulnerability?

Please report it privately. See [Reporting a vulnerability](./reporting-vulnerabilities.md).
