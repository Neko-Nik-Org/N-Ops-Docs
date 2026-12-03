---
slug: /
title: The agent
sidebar_label: Overview
sidebar_position: 1
description: The small program on each Linux server that connects it to N-Ops, reports its health and runs approved jobs.
---

# The agent

The agent is a small program on each Linux server. It connects the machine to the control plane, reports its health, and runs the jobs your team approves.

## What it does

- Reports the OS, kernel, architecture and live metrics.
- Runs approved commands, scripts and Ansible playbooks.
- Manages Docker, Podman, Compose and system services.
- Reconnects by itself after a dropped connection.

## How it gets work

The control plane keeps a first-in, first-out queue for each server. The agent picks up its next job, runs it and sends the result back. If the server is offline, its jobs wait in the queue until it returns. See [How a request flows](/get-started/concepts/architecture).

## In this section

- [Install the agent](./install.md)
- [Configuration](./configuration.md)
- [Troubleshooting](./troubleshooting.md)
