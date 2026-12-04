---
title: Building blocks
sidebar_position: 2
description: The words you will see across N-Ops, explained once.
---

# Building blocks

The words you will see across N-Ops, explained once.

:::note
Some of these aren't working yet, including servers, policies, workflows, approvals, API keys and the audit log. See [Project status](/get-started/status).
:::

## Organization

Everything in N-Ops belongs to one organization: people, servers, tags, secrets and the audit log.

## People and roles

Each person has a role. A role is a set of permissions that grants only what a job needs. See [People, roles & audit](/guides/people-roles-and-audit).

## Tags

Tags group things. A server can be tagged `production` and `web`; a person can be allowed to reveal secrets tagged `staging`. Access policies, secret reveals and the mobile app's filter all work by tag.

## Servers and the join ID

A server is any Linux machine running the [agent](/agent). You add it in the web app, which gives you a **join ID**; the agent uses it to connect the machine to your organization.

## Access policies

A policy attached to servers (through their tags) that limits what can happen on them: which commands may run, whether SSH is allowed, and what needs approval. See [Access policies](/guides/servers-and-access#access-policies).

## Command library

An organization-wide list of commands, made of the ones N-Ops ships with plus your own. Access policies pick from it.

## Tools and workflows

**Tools** are the things you run on servers by hand: the terminal, parallel commands, containers, services and files. **Workflows** chain steps together on a visual canvas and run on a schedule or a trigger. See [Automation workflows](/guides/workflows).

## Approvals

A request that waits for a second person before it runs. Each one is pending, approved or rejected, and is locked once decided. See [Approvals & sign-off](/guides/approvals).

## Vault, projects and environments

The [vault](/guides/vault) holds secrets and config. It is organized by **projects**, and inside a project everything is kept per **environment**. Files and SSH keys live at the organization level, outside any project.

## API keys

Read-only keys scoped to specific secrets, for apps and CI to pull config. See the [API](/api) section.

## Audit log

A searchable record of sign-ins, reveals, commands and changes, with sensitive values redacted. See [Audit log](/security/audit-log).
