---
title: Configuration
sidebar_position: 3
description: Settings for the N-Ops agent.
---

# Agent configuration

:::note Work in progress
The agent's settings will be listed here once the first release is out.
:::

{/* TODO: config file path, settings table, environment overrides. */}

Most of what the agent does is decided by the control plane, not by settings on the server: what may run comes from roles and [access policies](/guides/servers-and-access#access-policies), and what to run comes from the server's queue. The agent's own settings are about how it connects.

| Setting | What it controls |
| --- | --- |
| Control plane address | Where the agent connects |
| Join ID | Which organization the server belongs to |
| Log level | How much the agent writes to its own log |
