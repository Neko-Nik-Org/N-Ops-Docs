---
slug: /
title: Self-hosting
sidebar_label: Overview
sidebar_position: 1
description: Run the N-Ops control plane on your own servers with Docker or Podman.
---

# Self-hosting

Run the N-Ops control plane on your own servers, next to your own data. The software is the same as the managed service, under the [GNU GPL v3.0](https://www.gnu.org/licenses/gpl-3.0.html), with no feature walls.

:::note[Work in progress]
N-Ops is in active development. Requirements and settings on these pages may change before 1.0.
:::

## What you run

| Part | Image or source |
| --- | --- |
| Main API, port `8686` | `neko7nik/n-ops-main-api` |
| Web app, port `8080` | `neko7nik/n-ops-admin-ui` |
| PostgreSQL and Redis | Compose file in the Main API repository |
| RabbitMQ and an SMTP server | Your own, for email |
| [Breached password dataset](./pwned-passwords.md), optional | `neko7nik/n-ops-pld-cron` |

The [agent](/agent) for your servers is still in early development.

## Pick a runtime

| Runtime | Guide |
| --- | --- |
| Docker with Compose | [Self-host with Docker](./docker.md) |
| Podman | [Self-host with Podman](./podman.md) |
| Push notifications for the mobile app | [Push gateway](./push-gateway.md) |

## Before you go live

- [ ] Put the web app behind HTTPS on your own domain.
- [ ] Set up email, so invitations, verification codes and password resets reach people.
- [ ] Limit admin sign-ins by IP range. See [Sign-in and MFA](/security/sign-in).
- [ ] Schedule backups and test a restore. See [Upgrades & backups](./upgrades-and-backups.md).

{/* TODO: add minimum CPU, RAM and disk once measured. */}
