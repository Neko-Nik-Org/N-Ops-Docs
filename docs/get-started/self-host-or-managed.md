---
title: Self-host or managed?
sidebar_position: 2
description: Run the N-Ops control plane on your own servers, or let the N-Ops team host it for you.
---

# Self-host or managed?

The control plane can run on your own servers or be hosted for you. Either way, the agent runs on your Linux servers and the features are the same: there are no feature walls.

| | Self-hosted | Managed Cloud |
| --- | --- | --- |
| Who runs the control plane | You | The N-Ops team |
| Where your data lives | On your servers | In the managed service |
| Container runtime | Docker or Podman | Nothing to install |
| Upgrades and backups | You run them ([guide](/self-hosting/upgrades-and-backups)) | Handled for you |
| License | GNU GPL v3.0 | GNU GPL v3.0 software, hosted service |
| Status | Available, in active development | Early access ([join the waitlist](https://nops.app/waitlist)) |

## Choose self-hosting if

- your data must stay inside your own network,
- you already run containers with Docker or Podman, or
- you want to change the source and run your own build.

Start with the [Self-Hosting](/self-hosting) section.

## Choose managed if

- you would rather not run another service yourself, or
- you want upgrades and backups handled for you.

See [pricing on nops.app](https://nops.app/pricing) and [join the waitlist](https://nops.app/waitlist).

:::info[Moving later]
You can start self-hosted and move to managed later, or the other way round. A migration guide will be added here once Managed Cloud leaves early access.
:::
