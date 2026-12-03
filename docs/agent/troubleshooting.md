---
title: Troubleshooting
sidebar_position: 4
description: What to check when a server shows as offline or its jobs are not running.
---

# Troubleshooting the agent

## The server shows as offline

N-Ops sends an email alert when a server goes quiet. Check, in order:

1. **Is the machine up?** Can you reach it some other way?
2. **Is the agent running?** Check its system service on the server.
3. **Can it reach the control plane?** Outbound network, DNS and firewall rules.
4. **Has the control plane restarted?** The agent reconnects by itself; give it a moment.

## Jobs are waiting

Jobs for an offline server wait in its queue and run in order once it reconnects. Retries use backoff with jitter, so a job may not start the instant the server returns.

## A command was refused

That is usually a policy, not a fault. Check the server's [access policy](/guides/servers-and-access#access-policies) and whether the command needs [approval](/guides/approvals). The [audit log](/security/audit-log) shows why each request was allowed, held or refused.

## Still stuck?

[Open an issue](https://github.com/Neko-Nik-Org/N-Ops-Main-API/issues) with the agent version, the distribution and what the audit log shows.
