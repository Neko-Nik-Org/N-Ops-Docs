---
title: Self-host with Docker
sidebar_label: Docker
sidebar_position: 2
description: Run the N-Ops control plane with Docker and Docker Compose.
---

# Self-host with Docker

:::note Work in progress
The file names and commands below are placeholders until the first release ships its Compose file. They show the shape of the setup, not the final values.
:::

## 1. Get the files

```bash title="On the control plane machine"
git clone https://github.com/Neko-Nik-Org/N-Ops-Main-API.git
cd N-Ops-Main-API
```

{/* TODO: point at the release's compose file and .env example. */}

## 2. Configure

Copy the example settings and fill them in. See [Configuration](./configuration.md) for every setting.

```bash
cp .env.example .env
```

## 3. Start

```bash
docker compose up -d
docker compose ps
```

## 4. Open the web app

Open the address you configured in your browser, create the admin account and turn on MFA. Then carry on with step 3 of the [Quickstart](/get-started/quickstart#3-create-a-few-tags).

## Updating

See [Upgrades & backups](./upgrades-and-backups.md).
