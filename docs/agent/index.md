---
slug: /
title: The agent
sidebar_label: Overview
sidebar_position: 1
description: The program on each Linux server that connects it to N-Ops. In early development.
---

# The agent

The [agent](https://github.com/Neko-Nik-Org/N-Ops-Agent) is a small program, written in Go, that runs on each Linux server and connects it to N-Ops.

:::note[Early development]
You can't manage real servers with it yet. It isn't connected to the Main API, and the connection is **not encrypted or authenticated**. Run it only for development.
:::

## The parts

| Part | Job | Today |
| --- | --- | --- |
| Agent | Runs on each server, sends heartbeats | Works against the orchestrator over gRPC |
| Orchestrator | Records which servers are online | Keeps this in memory only |
| Org proxy | One per organization; agents connect out to it over mTLS | Planned |

## What it does today

- Says hello with its server ID, hostname, OS and architecture.
- Sends CPU use, memory use and uptime every 5 seconds.
- Reconnects after a dropped connection, with backoff and jitter, up to about a minute.
- The orchestrator marks a server offline when the connection drops or no heartbeat arrives for 15 seconds.

## Planned

Joining a server from the web app, running approved commands and workflows, and managing containers and services.

## In this section

- [Run the agent](./install.md)
- [Configuration](./configuration.md)
- [Troubleshooting](./troubleshooting.md)
