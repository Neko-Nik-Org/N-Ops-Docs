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

## Passwords from older builds

Passwords are now stored as Argon2 hashes. Accounts created by an older build can't sign in until the password is reset with **Forgot password** or by an admin. Phones linked before the change must be linked again.

## Upgrade

There are no tagged releases or automatic database migrations yet.

1. Check what changed in the repositories, including `docs/Schema/PGSQL.sql`.
2. Take a backup.
3. Apply any schema changes to the database by hand.
4. Pull the new images and recreate the containers.

```bash
docker pull neko7nik/n-ops-main-api:latest
docker rm -f n-ops-main-api    # then run it again, as in the Docker guide

cd N-Ops-Admin-UI && docker compose pull && docker compose up -d
```

{/* TODO: document agent version compatibility once versioning is set. */}
