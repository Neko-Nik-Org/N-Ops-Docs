---
title: Configuration
sidebar_position: 4
description: Settings for a self-hosted N-Ops control plane.
---

# Configuration

The [Main API](/api) is configured with environment variables. It refuses to start if a required one is missing.

## Server and security

| Variable | Notes |
| --- | --- |
| `ALLOWED_ORIGINS` | Comma-separated web origins allowed by CORS, or `*` |
| `SUPER_ADMIN_KEY` | Key for the [super admin routes](/api/organizations). Use a long random value |
| `MASTER_ENCRYPTION_KEY` | Base64 key that protects each organization's encryption key. Generate with `openssl rand -base64 32` |
| `ANTI_PHISHING_WORDS` | Comma-separated words used to build anti-phishing codes |
| `API_WORKERS_COUNT` | Optional, default `4` |
| `RUST_LOG` | Optional log filter, default `info` |

:::danger[Back up the master encryption key]
Keep it somewhere outside the control plane machine. Without it, a backup of the database cannot be decrypted.
:::

## PostgreSQL

| Variable | Notes |
| --- | --- |
| `POSTGRES_DB_URL` | Connection URL |
| `PG_CONN_TIMEOUT`, `PG_POOL_WAIT_TIMEOUT`, `PG_POOL_NEW_CONNECTION_TIMEOUT`, `PG_POOL_RECYCLE_TIMEOUT` | Whole numbers |
| `PG_POOL_MAX_SIZE` | Largest pool size |
| `PG_POOL_WARM_POOL` | `true` or `false` |
| `PG_POOL_WARM_POOL_SIZE` | At most the pool size, and at most 128 when warming |
| `PG_SSL_ACCEPT_INVALID_CERTS`, `PG_SSL_ACCEPT_INVALID_HOSTNAMES` | Optional, default `false` |
| `PG_SSL_ROOT_CERT_PATH` | Optional CA certificate |

## Redis and in-memory cache

| Variable | Notes |
| --- | --- |
| `REDIS_URL` | Sessions and one-time codes |
| `IN_MEM_ORG_ENCRYPTION_KEYS_CACHE_SIZE`, `IN_MEM_ORG_ENCRYPTION_KEYS_CACHE_IDLE_TIME` | Entries, and idle seconds |
| `IN_MEM_ORG_TAGS_CACHE_SIZE`, `IN_MEM_ORG_TAGS_CACHE_IDLE_TIME` | Entries, and idle seconds |
| `IN_MEM_NUMBER_BASED_CACHE_SIZE`, `IN_MEM_NUMBER_BASED_CACHE_EXPIRATION_TIME` | Entries, and lifetime in seconds |

## Email and queue

| Variable | Notes |
| --- | --- |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER_NAME`, `SMTP_PASSWORD` | Mail server |
| `SMTP_FROM_EMAIL` | Sender, for example `N-Ops <no-reply@example.com>` |
| `SMTP_USE_TLS` | Optional, default `true` |
| `RABBITMQ_DOMAIN`, `RABBITMQ_USER_NAME`, `RABBITMQ_PASSWORD` | RabbitMQ HTTP API |
| `RABBITMQ_VIRTUAL_HOST`, `RABBITMQ_EXCHANGE_NAME`, `RABBITMQ_ROUTING_KEY` | Where messages are published |

## Sign-in codes and invitations

| Variable | Notes |
| --- | --- |
| `CLOUDFLARE_TURNSTILE_API_URL`, `CLOUDFLARE_TURNSTILE_SECRET_KEY` | CAPTCHA check on sign-in and password reset |
| `OTP_CHARSET` | Characters used in emailed codes |
| `OTP_HASH_SECRET` | Generate with `openssl rand -hex 32` |
| `DEVICE_TOKEN_CHARSET` | At least 32 characters |
| `DEVICE_TOKEN_HASH_SECRET` | Generate with `openssl rand -hex 32` |
| `ORG_INVITE_BASE_URL` | Web address used in invitation links |
| `ORG_INVITE_SECRET_CHARSET` | Characters used in invitation codes |
| `ORG_INVITE_HASH_SECRET` | Generate with `openssl rand -hex 32` |

## TLS

Put a reverse proxy with TLS in front of the API. It must set the `x-real-ip` header to the client's address.
