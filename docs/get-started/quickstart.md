---
title: Quickstart
sidebar_position: 3
description: Start the control plane, create your organization, invite your team and store your first secret.
---

# Quickstart

This page takes you from nothing to a running control plane with your team invited and a first secret stored.

:::note[Work in progress]
N-Ops is in early development. Connecting servers isn't possible yet. See [Project status](./status.md).
:::

## 1. Start the control plane

Follow [Self-hosting with Docker](/self-hosting/docker) or [Self-hosting with Podman](/self-hosting/podman).

On Managed Cloud, open the address you were given and skip to step 3.

## 2. Create your organization

1. Open `/super-admin` on your web app's address and unlock it with your `SUPER_ADMIN_KEY`. This page isn't linked from the menu.
2. Create an organization and set its limits.
3. Invite the organization's first admin by email.
4. Open the link in the email, choose a name, username and password, then sign in.

## 3. Secure your account

Verify your email under **Account → Profile**. You need a verified email to reset a forgotten password.

Two-factor sign-in isn't available yet. To limit who can sign in, add a [sign-in policy](/security/sign-in) with IP ranges.

## 4. Create tags

Tags group secrets by environment, such as `production` and `staging`. Roles are limited by tag, so create these first. See [Building blocks](./concepts/building-blocks.md#tags).

## 5. Invite your team

Create roles, then invite people by email and give each one a role. See [People, roles & audit](/guides/people-roles-and-audit).

## 6. Store a secret

Create a project in the [vault](/guides/vault), pick an environment, then add a variable or import a `.env` file.

## Next

- [Link the mobile app](/mobile/link-your-phone)
- [How a request flows](./concepts/architecture.md)
