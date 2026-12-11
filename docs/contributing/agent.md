---
title: "Agent: build it"
sidebar_label: Agent
sidebar_position: 7
description: Build the N-Ops agent, org proxy and orchestrator from source.
---

# Agent: build it

The [N-Ops Agent](https://github.com/Neko-Nik-Org/N-Ops-Agent) repository holds three Go programs that talk over gRPC:

- **Agent**: the daemon on each managed Linux server. It runs typed plugin operations and sends heartbeats.
- **Org proxy**: one per organization. Agents connect out to it over mTLS.
- **Orchestrator**: validates server joins and records server status.

The agent is in early development.

## Build it

You need Go, [buf](https://buf.build), `protoc-gen-go` and `protoc-gen-go-grpc`.

```bash
buf lint        # check .proto files
buf generate    # generate Go code into gen/
go build ./...
```
