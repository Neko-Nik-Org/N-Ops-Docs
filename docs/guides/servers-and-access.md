---
title: Server inventory & access
sidebar_position: 3
description: Add servers with a join ID, group them by tag, and control what can happen on each one with access policies.
---

# Server inventory & access

:::info[Preview]
Adding servers isn't possible yet. **Server policies** and the **command library** can be tried in the web app, but they run on sample data and enforce nothing. See [Project status](/get-started/status).
:::

One view of every machine, and the rules for each one.

## What you can do

- See every server with its OS, kernel, architecture and live health.
- Group and filter servers by tag.
- Add a server with a **join ID** and the [agent](/agent).
- Get an email alert when a server goes quiet.
- Control what can happen on each server with **access policies**.

## Add a server

1. Add a server in the web app and copy its join ID.
2. [Install the agent](/agent/install) on the server with that join ID.
3. Tag the server so the right policies and people apply to it.

## Access policies

An access policy is attached to servers through their tags. An action on a server goes ahead only if **both** the person's role **and** the server's policy allow it.

### Commands

Each policy picks from the organization's **command library** (the commands N-Ops ships with plus your own):

| Setting | Effect |
| --- | --- |
| Block all | No commands run on these servers. |
| Selected commands | Only the chosen commands run. Each one can require approval. |
| Allow all | Any command can run. |

### SSH

SSH access is a separate yes or no, and can require [approval](./approvals.md). Every session is logged and recorded.

### Containers

Container management is its own policy module, so you can allow container restarts on a server without allowing arbitrary commands.

:::tip[Start strict]
Begin with **Selected commands** on production servers and widen it as your team finds what it needs. Approvals make the gaps easy to spot.
:::
