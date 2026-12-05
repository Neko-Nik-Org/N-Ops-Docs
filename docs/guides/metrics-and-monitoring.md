---
title: Metrics & monitoring
sidebar_position: 8
description: CPU, RAM and disk metrics out of the box, plus your own custom metrics, graphs, trends and export.
---

# Metrics & monitoring

:::info[Planned]
Metrics and monitoring is not working yet. This page describes what it is meant to do. See [Project status](/get-started/status).
:::

Built-in and custom metrics.

## Built in

Every server with the [agent](/agent) reports CPU, RAM and disk usage. View them as graphs and trends, and export them.

## Custom metrics

Add your own metrics for the things that matter to your stack. One example is watching a Postfix mail queue, so a growing backlog shows up next to the server's other numbers.

{/* TODO: link the custom metrics reference once the extension format is final. */}

## Alerts

If a server stops reporting, N-Ops sends an email alert. See [Troubleshooting the agent](/agent/troubleshooting) for what to check.
