---
title: Breached password dataset
sidebar_position: 6
description: Keep a local, scheduled copy of the Have I Been Pwned password hashes with N-Ops-PLD-Cron.
---

# Breached password dataset

[N-Ops-PLD-Cron](https://github.com/Neko-Nik-Org/N-Ops-PLD-Cron) downloads the [Have I Been Pwned](https://haveibeenpwned.com/Passwords) Pwned Passwords hashes and keeps them up to date, so an API can check passwords by reading local files.

:::note[Not used by N-Ops yet]
The Main API doesn't check passwords against this dataset yet. You don't need it to run N-Ops.
:::

## What it needs

| | |
| --- | --- |
| Disk | About 13 GB per dataset. Allow 26 GB during an update, and about 1 million inodes |
| Network | Outbound HTTPS to `api.pwnedpasswords.com`. The first full download is about 45 GB |

## Try it

```bash
git clone https://github.com/Neko-Nik-Org/N-Ops-PLD-Cron.git
cd N-Ops-PLD-Cron
docker compose up -d --build
docker compose logs -f hibp-fetch
```

The included Compose file runs a **dry run** that downloads about 100 MB. For the full dataset, remove `HIBP_DRY_RUN` and mount a data folder with enough space. The default schedule refreshes every 5 days at 03:00.

The [repository README](https://github.com/Neko-Nik-Org/N-Ops-PLD-Cron#readme) covers every setting, the file format and rollback.

Password data is by Have I Been Pwned, licensed CC BY 4.0.
