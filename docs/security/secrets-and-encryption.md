---
title: Secrets & encryption
sidebar_position: 4
description: How stored secrets are encrypted, revealed by tag, versioned and redacted.
---

# Secrets & encryption

:::note
Encryption, tag access and version history work for environment variables in the [vault](/guides/vault). Audit records, command output redaction and the private vault are not working yet.
:::

## Encrypted at rest

Stored secrets are encrypted with **AES-256-GCM**. On a self-hosted control plane, keep the encryption key backed up away from the machine. See [Configuration](/self-hosting/configuration).

## Revealed by tag

People only see the secrets their tags allow. Every reveal is recorded.

## Version history

Each secret keeps its past values and who changed them, so a bad change can be traced and undone.

## Redacted everywhere else

Sensitive values are masked in the audit log and in command output. A secret used by a job is pulled from the vault when the job runs, not copied into the job.

## Private and organization vaults

Each person has a private vault next to the organization's. See [Vault](/guides/vault).
