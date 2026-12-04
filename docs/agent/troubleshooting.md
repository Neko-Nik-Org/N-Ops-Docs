---
title: Troubleshooting
sidebar_position: 4
description: What to check when the agent doesn't connect to the orchestrator.
---

# Troubleshooting the agent

## The agent keeps retrying

The log shows `disconnected, retrying`. Check that the orchestrator is running on the same machine, and that nothing else uses port `50051`.

## The server is marked offline

The orchestrator logs `server offline` with a reason:

| Reason | Meaning |
| --- | --- |
| `agent disconnected` | The agent stopped or the connection closed |
| `heartbeat timeout` | No heartbeat for 15 seconds |

## Two agents show as one

Give each agent its own `NOPS_SERVER_ID`.

## Still stuck?

[Open an issue](https://github.com/Neko-Nik-Org/N-Ops-Agent/issues) with both logs.
