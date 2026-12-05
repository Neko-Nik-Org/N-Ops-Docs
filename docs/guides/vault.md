---
title: Secrets & config vault
sidebar_label: Vault
sidebar_position: 6
description: Store secrets and config per project and environment, encrypted and versioned, and reveal them by tag.
---

# Secrets & config vault

Secrets and config, encrypted and versioned.

## What works today

- Create projects.
- Add environment variables per environment (tag), add new versions and roll back.
- Import a `.env` file. Names use letters, numbers and `_`; values can be up to 255 bytes.

:::info[Preview]
Config files, notes, certificates, organization-wide files, SSH keys, **My vault** with sharing, and reveal requests can be tried in the web app but run on sample data. **Don't put anything real in them.** See [Project status](/get-started/status).
:::

## What the vault is meant to do

- Keep env keys, config files, certificates and notes per **project** and **environment**.
- Import and export `.env` files.
- See every past value and who changed it.
- Let people reveal only the secrets their tags allow.
- Give apps a read-only [API key](/api) for just the secrets they need.

## How it is organized

```text
Organization
├── Projects
│   └── my-api
│       ├── production    env keys · config files · certificates · notes
│       └── staging       env keys · config files · certificates · notes
├── Files                 organization-wide
└── SSH keys              organization-wide
```

- Inside a project, **everything is per environment**. Pick the environment at the top of the screen and every list follows it.
- **Files** and **SSH keys** live at the organization level, not under a project.
- Alongside the organization vault, each person has a **private vault** that only they can see.

## Security

Stored secrets are encrypted with AES-256-GCM, and sensitive values are redacted from logs and command output. Who can do what in the vault, including API keys and approvals, comes from roles and policies rather than settings on each item. See [Secrets & encryption](/security/secrets-and-encryption).
