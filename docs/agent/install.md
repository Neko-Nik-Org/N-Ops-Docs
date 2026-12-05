---
title: Run the agent
sidebar_label: Run
sidebar_position: 2
description: Run the agent and orchestrator from source for development.
---

# Run the agent

:::note[No installer yet]
There are no packages or releases, and servers can't be added from the web app yet.
:::

You need Go.

```bash
git clone https://github.com/Neko-Nik-Org/N-Ops-Agent.git
cd N-Ops-Agent
go run ./cmd/orchestrator        # listens on port 50051
```

In a second terminal on the same machine:

```bash
NOPS_SERVER_ID=web-01 go run ./cmd/agent
```

The orchestrator logs `server online`, then a heartbeat every 5 seconds.

:::warning[Development only]
The orchestrator listens on every network interface and accepts any client. Block port `50051` from other machines.
:::
