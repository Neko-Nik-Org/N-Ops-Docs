---
title: Audit log
sidebar_position: 5
description: What N-Ops records, who can see it, and how to export it.
---

# Audit log

:::info[Planned]
The audit log is not working yet. This page describes what it is meant to do. See [Project status](/get-started/status).
:::

Everything is written down.

## What is recorded

- Sign-ins, successful and failed
- Secret reveals
- Commands, scripts and playbooks, with their results
- Terminal and SSH sessions, which are always logged and recorded
- Approvals: the request, the thread and the decision
- Changes to people, roles, tags, policies and settings

Sensitive values are redacted before anything is written.

## Who sees what

Each person sees the audit log filtered to their own permissions.

## Getting logs out

- **Download** from the web app.
- **Email on a schedule** with a [workflow](/guides/workflows).
