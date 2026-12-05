---
title: Automation workflows
sidebar_label: Workflows
sidebar_position: 9
description: Build workflows on a visual canvas with schedules, triggers, commands, Ansible, API calls and AI steps.
---

# Automation workflows

:::info[Preview]
Workflows are a preview. The screens in the web app run on **sample data** because the Main API has no endpoints for this yet, so nothing is saved or enforced. This page describes the intended behaviour. See [Project status](/get-started/status).
:::

Automation you can see.

## What a workflow is

A workflow is a chain of steps on a visual canvas. It starts from a **schedule** or a **trigger**, and each step does one thing:

- run a command or script on servers,
- run an Ansible playbook,
- call an API,
- run an AI step,
- wait for an [approval](./approvals.md).

## Tools vs workflows

Use **tools** (the [terminal, containers and files](./terminal-containers-and-files.md)) for one-off work by hand. Use a **workflow** when the same steps should run again, on a schedule or in response to something.

## Examples

- Every night, email the day's audit log to the security lead.
- When a release is tagged, pull the new image on the `web` servers, one canary first.
- Every Monday, check disk usage and open an approval if a cleanup is needed.

## Runs are recorded

Every run, and every step in it, lands in the [audit log](/security/audit-log).
