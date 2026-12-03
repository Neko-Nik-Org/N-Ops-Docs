---
title: Quickstart
sidebar_position: 3
description: Start the control plane, sign in, connect your first server and invite your team.
---

# Quickstart

This page takes you from nothing to a running control plane with one server connected and your team invited.

:::note Work in progress
N-Ops is in active development. Commands and screen names on this page may change before 1.0.
:::

## Before you start

- A Linux machine for the control plane, with Docker or Podman installed (skip this if you use Managed Cloud).
- At least one Linux server you want to manage.
- A domain name and TLS certificate if the web app will be reachable from outside your network.

## 1. Start the control plane

Follow [Self-hosting with Docker](/self-hosting/docker) or [Self-hosting with Podman](/self-hosting/podman). When it is running, open the web app in your browser.

On Managed Cloud, open the address you were given when your account was created.

## 2. Create the first admin

Create the admin account for your organization, then turn on multi-factor sign-in straight away: an authenticator app, a security key or an email code. See [Sign-in and MFA](/security/sign-in).

{/* TODO: describe the exact first-run screen once it is final. */}

## 3. Create a few tags

Tags group servers, secrets and people. Most rules in N-Ops point at tags rather than single servers, so a handful of tags such as `production`, `staging` and `web` will save time later. See [Building blocks](./concepts/building-blocks.md#tags).

## 4. Connect your first server

1. In the web app, add a server and copy its **join ID**.
2. On the server, install the agent with that join ID. See [Install the agent](/agent/install).
3. Back in the web app, the server appears with its OS, kernel, architecture and live metrics.

## 5. Invite your team

Invite people from the web app and give each one a role. Roles decide what a person can do; tags decide where. See [People, roles & audit](/guides/people-roles-and-audit).

## 6. Try it out

- Open a [browser terminal](/guides/terminal-containers-and-files) on the new server.
- Store a secret in the [vault](/guides/vault) and reveal it.
- Open the [audit log](/security/audit-log) and find both actions.

## Next

- [How a request flows](./concepts/architecture.md)
- [Servers & access policies](/guides/servers-and-access)
- [Link the mobile app](/mobile/link-your-phone)
