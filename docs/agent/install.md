---
title: Install the agent
sidebar_label: Install
sidebar_position: 2
description: Add a server in the web app, copy its join ID and install the agent.
---

# Install the agent

:::note Work in progress
The install command is a placeholder until the agent's first release. Copy the real command from the web app when you add a server.
:::

## 1. Add the server in the web app

Add a server and copy its **join ID**. The join ID ties this machine to your organization.

## 2. Install on the server

Run the install command shown in the web app on the server, as a user that can install system services.

```bash title="On the server (placeholder)"
# Copy the real command from the web app. It includes your join ID.
nops-agent join --id YOUR_JOIN_ID
```

{/* TODO: replace with the real install command, package names and supported distributions. */}

## 3. Check it in the web app

Within a few moments the server shows as online, with its OS, kernel, architecture and metrics.

## 4. Tag it

Add tags so the right [access policies](/guides/servers-and-access#access-policies) and people apply.

## Requirements

- Linux.
- Outbound access from the server to your control plane.
- Docker or Podman, only if you want to manage containers on this server.
