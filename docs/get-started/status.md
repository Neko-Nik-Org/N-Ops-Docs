---
title: Project status
sidebar_position: 2.5
description: What works in N-Ops today, what is a preview on sample data and what is planned.
---

# Project status

N-Ops is in early development and has no tagged releases. This page was checked against the source on 4 December 2026. Where another page describes more than is listed here as working, it describes the plan.

- **Works**: connected to the Main API.
- **Preview**: the screen exists but runs on sample data. Nothing is saved or enforced.
- **Planned**: not built.

## Web app and API

| Area | Status |
| --- | --- |
| Sign-in with password and Turnstile, "keep me signed in" | Works |
| Forgot password with an emailed code | Works |
| Account: profile, email verification, username, password, anti-phishing code, deactivate | Works |
| Users, roles, tags, invitations | Works |
| Sign-in policies: IP ranges, countries, mobile app access | Works |
| Organizations and their limits (super admin) | Works |
| Linking and removing mobile devices | Works |
| Vault: projects and environment variables, versions, rollback, `.env` import | Works |
| Two-factor sign-in | Planned (the screens exist, the API endpoints don't) |
| Approvals | Preview |
| Server policies and command library | Preview |
| Vault: config files, notes, certificates, org-wide files, SSH keys | Preview |
| My vault (private files and notes, sharing) | Preview |
| Workflows | Preview |
| API keys, audit log | Preview, hidden from the menu |
| Home dashboard | Layout only |
| Servers, tools, databases, metrics, service logs, browser terminal, containers | Planned |

## Other parts

| Part | Status |
| --- | --- |
| [Agent](/agent) | Early development: connects and sends heartbeats to a test orchestrator |
| [Mobile app](/mobile) | Linking, app lock and the secrets vault work. Build it from source |
| [Breached password dataset](/self-hosting/pwned-passwords) | The downloader works. The Main API doesn't check passwords against it yet |
| Managed Cloud | Early access: [join the waitlist](https://nops.app/waitlist) |
