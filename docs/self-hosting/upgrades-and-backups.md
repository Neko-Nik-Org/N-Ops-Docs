---
title: Upgrades & backups
sidebar_position: 5
description: Back up a self-hosted control plane, restore it, and move to a new release.
---

# Upgrades & backups

## Back up

A full backup has two parts:

1. **The data**: the control plane's database.
2. **The settings**, including the encryption key.

Keep at least one copy off the machine, and test a restore now and then. A backup you have never restored is a guess.

## Upgrade

1. Read the [release notes](https://github.com/Neko-Nik-Org/N-Ops-Main-API/releases) for the version you are moving to.
2. Take a backup.
3. Pull the new images and restart.

```bash
docker compose pull
docker compose up -d
```

Agents reconnect by themselves once the control plane is back. Jobs for servers wait in their queues during the restart.

{/* TODO: document agent version compatibility once versioning is set. */}
