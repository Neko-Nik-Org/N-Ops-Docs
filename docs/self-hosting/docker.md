---
title: Self-host with Docker
sidebar_label: Docker
sidebar_position: 2
description: Run the N-Ops Main API and web app with Docker.
---

# Self-host with Docker

:::note[Work in progress]
There are no tagged releases yet. The `latest` images follow the `main` branch. For anything you want to keep stable, pin an image tagged with a commit hash.
:::

## Before you start

- Docker with the Compose plugin.
- A RabbitMQ HTTP API and an SMTP server, for email. The Compose files below don't include them.
- Cloudflare Turnstile keys, for the CAPTCHA on sign-in.

## 1. Start PostgreSQL and Redis

```bash
git clone https://github.com/Neko-Nik-Org/N-Ops-Main-API.git
cd N-Ops-Main-API
docker network create n-ops-network
docker compose -f docker-compose-db.yaml up -d
```

Change the database password in `docker-compose-db.yaml` before you start it.

## 2. Load the database schema

The API doesn't create its tables. Load them once:

```bash
docker exec -i n-ops-pgsql psql -U nops -d n_ops < docs/Schema/PGSQL.sql
```

## 3. Write the settings

Create `n-ops.env` with every required variable from [Configuration](./configuration.md), one `NAME=value` per line, without quotes. The database and Redis addresses for the setup above are:

```ini title="n-ops.env (excerpt)"
POSTGRES_DB_URL=postgres://nops:YOUR_DB_PASSWORD@n-ops-pgsql:5432/n_ops
REDIS_URL=redis://n-ops-redis:6379
ALLOWED_ORIGINS=https://nops.example.com
```

## 4. Start the API

```bash
docker run -d --name n-ops-main-api --restart unless-stopped \
  --network n-ops-network --env-file n-ops.env \
  -p 127.0.0.1:8686:8686 \
  neko7nik/n-ops-main-api:latest

curl http://127.0.0.1:8686/health/service
```

## 5. Start the web app

```bash
cd ..
git clone https://github.com/Neko-Nik-Org/N-Ops-Admin-UI.git
cd N-Ops-Admin-UI
cp .env.example .env    # set API_BASE_URL and TURNSTILE_SITE_KEY
docker compose up -d    # serves on http://127.0.0.1:8080
```

`API_BASE_URL` is the public address of the API, without a trailing slash. The web app's address must be listed in the API's `ALLOWED_ORIGINS`. The Turnstile key in `.env.example` is Cloudflare's test key; use your own in production.

The web app container reads these settings when it starts. None are baked into the image, and it won't start if a required one is missing.

| Docker (`.env` / compose) | Local dev (`.env`, Vite) | Description |
| --- | --- | --- |
| `API_BASE_URL` | `VITE_API_BASE_URL` | Main API base URL, no trailing slash. **Required.** |
| `TURNSTILE_SITE_KEY` | `VITE_TURNSTILE_SITE_KEY` | Cloudflare Turnstile site key for the sign-in widget. **Required.** |
| — | `DEV_ALLOWED_HOSTS` | Optional. Extra dev-server hostnames, comma-separated (for example when tunnelling). |

To build the image yourself, run `docker build -t neko7nik/n-ops-admin-ui:latest .` in the web app repository.

## 6. Add HTTPS

Both containers listen on `127.0.0.1` only. Put a reverse proxy with TLS in front of them. For the API it must set the `x-real-ip` header.

Then carry on with step 2 of the [Quickstart](/get-started/quickstart#2-create-your-organization).
