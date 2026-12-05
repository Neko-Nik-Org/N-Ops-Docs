---
title: Approvals & sign-off
sidebar_position: 7
description: Make sensitive actions wait for a second person, discuss them in a thread, and lock the decision.
---

# Approvals & sign-off

:::info[Preview]
Approvals are a preview. The screens in the web app run on **sample data** because the Main API has no endpoints for this yet, so nothing is saved or enforced. This page describes the intended behaviour. See [Project status](/get-started/status).
:::

Ask first, decide together.

## How an approval works

1. Someone asks for a sensitive action, such as a blocked command, an SSH session or a secret reveal.
2. N-Ops holds the request as **pending** and tells the people who can approve it.
3. They discuss it in the request's thread, with `@mentions`.
4. An approver marks it **approved** or **rejected**. The decision is then locked.
5. Approved work joins the server's queue; rejected work never runs.

Requests that nobody decides in time **expire**.

## In the preview

- A request is a command, a module action or an SSH session, with the server, the Linux user and a reason.
- You can't approve your own request.
- A request nobody decides on expires after **30 minutes**.
- An approver can leave a short note when denying.

## What needs approval

You choose. Approval can be required by:

- a server's [access policy](./servers-and-access.md#access-policies), per command or for SSH,
- a step in a [workflow](./workflows.md).

## On your phone

The [mobile app](/mobile) has a screen for requests. It stays empty until the API supports approvals.

## In the audit log

The request, the discussion, the decision and the result all land in the [audit log](/security/audit-log).
