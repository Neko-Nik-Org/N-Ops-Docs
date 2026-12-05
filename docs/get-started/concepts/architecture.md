---
title: How a request flows
sidebar_label: Architecture
sidebar_position: 1
description: The five steps every request in N-Ops goes through, from the browser to your server and into the audit log.
---

# How a request flows

:::note[The design]
This is how N-Ops is designed to work. Server queues, approvals and the audit log are not working yet. See [Project status](/get-started/status).
:::

Every action in N-Ops takes the same five steps, whether it is restarting a container, running a script on fifty servers or revealing a password. Once you know them, most of N-Ops makes sense: who may do what, why some things wait, and where to look afterwards.

```mermaid
sequenceDiagram
    autonumber
    actor You
    participant CP as Control plane
    participant Q as Server queue
    participant A as Agent (your server)
    You->>CP: Ask: restart, run, reveal…
    CP->>CP: Check identity, role, MFA, IP and geo rules, server policy
    opt Sensitive action
        CP-->>You: Hold until an admin approves
    end
    CP->>Q: Queue the job (first in, first out)
    A->>Q: Pick up the next job
    A->>A: Run it
    A->>CP: Send the result
    CP->>CP: Record every step, secrets redacted
    CP-->>You: Show the result
```

## 1. You ask

A team member asks for something in the web app, the browser terminal, the file manager or through a read-only API key.

## 2. N-Ops checks

The control plane checks who is asking: their identity, their role and their sign-in conditions (MFA, IP ranges and geo rules). It also checks the target server's [access policy](/guides/servers-and-access#access-policies). An action goes ahead only if both the person's permissions **and** the server's policy allow it.

Sensitive actions wait for an admin's [approval](/guides/approvals).

## 3. The work is queued

Approved work goes into a first-in, first-out queue for each server. Secrets are pulled from the encrypted [vault](/guides/vault) only when needed.

- Jobs for an offline server wait until it comes back.
- Retries use backoff with jitter.
- Canary rollouts can hit a few servers first.

## 4. Your server does it

The [agent](/agent) picks up its next job and runs it: a command, a script, an Ansible playbook, or a change to containers or services. It also reports the OS, kernel, architecture and metrics, and reconnects by itself after a dropped connection.

## 5. Everything is recorded

Results come back to the screen. Every step goes into a searchable [audit log](/security/audit-log) with sensitive values redacted. If a server goes quiet, N-Ops sends an email alert. Logs can be downloaded in the app or emailed on a schedule.
