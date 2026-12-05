---
slug: /
title: What is N-Ops?
sidebar_label: Introduction
sidebar_position: 1
description: N-Ops is an open-source control plane for Linux servers, secrets, containers and jobs, so a whole team can work from one place.
---

# What is N-Ops?

N-Ops is an open-source control plane for Linux servers, secrets, containers and jobs. Your whole team works from one place, and each person only sees and does what their role allows.

Think of it as one shared screen for the whole team, with the right doors locked for each person.

## The three parts

| Part | What it is | Where it runs |
| --- | --- | --- |
| **Control plane** | Holds your inventory, rules, secrets, job queues and audit log, and decides what is allowed. | Your servers (self-hosted) or ours (managed). |
| **Agent** | A small program that connects a Linux server to the control plane, reports its health and runs approved jobs. | Every Linux server you manage. |
| **Web app** | The shared browser workspace: servers, secrets, containers, jobs, a terminal, files and the audit log. | Your browser. |

There is also an [N-Ops app for iOS and Android](/mobile) with a smaller set of features for when you are away from a desk.

:::tip[No CLI to learn]
Everything happens in the web app. There is no command-line tool to install on your laptop.
:::

## What works today

N-Ops is still being built. Sign-in, users and roles, tags, invitations, the secrets vault and phone linking work now. Servers, approvals, workflows and monitoring are not working yet. See [Project status](./status.md).

## What it covers

N-Ops is split into nine modules that share the same people, roles, tags and audit log:

- [People, roles & audit](/guides/people-roles-and-audit): roles, API keys, tags, multi-factor sign-in
- [Server inventory & access](/guides/servers-and-access): every machine, grouped by tag, with access policies
- [Terminal, containers & files](/guides/terminal-containers-and-files): act on one server or many at once
- [Databases & services](/guides/databases-and-services): PostgreSQL first, more to come
- [Secrets & config vault](/guides/vault): encrypted, versioned secrets and config
- [Approvals & sign-off](/guides/approvals): sensitive actions wait for a second person
- [Metrics & monitoring](/guides/metrics-and-monitoring): built-in and custom metrics
- [Automation workflows](/guides/workflows): schedules and triggers on a visual canvas
- [Custom service logs](/guides/service-logs): planned

## Open source

N-Ops is licensed under the [GNU GPL v3.0](https://www.gnu.org/licenses/gpl-3.0.html). You can use, study, change and share it, and run it on your own servers next to your own data. It is built by [Neko Nik](https://nekonik.org) and powered by [YSPL](https://yukthi.com), with the full source on [GitHub](https://github.com/Neko-Nik-Org/N-Ops-Main-API).

## Next steps

1. [Self-host or managed?](./self-host-or-managed.md) Pick where the control plane runs.
2. [Quickstart](./quickstart.md) Get a control plane running and connect your first server.
3. [How a request flows](./concepts/architecture.md) The five steps behind every action.
