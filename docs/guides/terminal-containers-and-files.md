---
title: Terminal, containers & files
sidebar_position: 4
description: Use the browser terminal, run commands on many servers at once, and manage containers, services and files.
---

# Terminal, containers & files

:::info[Planned]
The terminal, containers and file manager module is not working yet. This page describes what it is meant to do. See [Project status](/get-started/status).
:::

Pick servers, then act on them. These are the **tools** you run by hand; to chain steps together, use [workflows](./workflows.md).

## Browser terminal

Open a terminal on any server you are allowed to reach, straight from the web app. Sessions are logged and recorded, and the server's [access policy](./servers-and-access.md#access-policies) decides which commands can run.

## Parallel commands

Select several servers, by hand or by tag, and run the same command on all of them. Each server works through its own queue, so a server that is offline picks the job up when it comes back.

## Containers

Manage Docker, Podman and Compose: list, start, stop, restart and inspect containers on one server or many.

## System services

Start, stop, restart and check the status of system services.

## File manager

Browse, upload, download and edit files on a server from the browser.

:::note[Everything is checked]
Each action goes through the same five steps as any other request. See [How a request flows](/get-started/concepts/architecture).
:::
