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

## How metrics will be stored

:::note[Design direction, not final]
The design direction is to store time-series metrics, built-in and custom, in Parquet files. The schema, partitioning, compression, retention and query layer are still open decisions.
:::

- Metrics are collected at a set interval, for example every 10 seconds.
- Buffered records are flushed based on time, size or another policy.
- A file is rotated when it reaches a maximum row count. The proposed ceiling is 1,000,000 records per file.
- Schema information is stored with the data, so custom metric fields don't need a dedicated struct for each extension.

The design has to allow for schema changes, timestamps, server and metric identity, concurrent writers and fast time-range queries.
