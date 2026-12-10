---
title: Push notifications gateway
sidebar_label: Push gateway
sidebar_position: 7
description: Run the N-Ops push gateway that delivers end-to-end encrypted notifications to the mobile app through APNs and FCM.
---

# Push notifications gateway

The push gateway ([N-Ops Push API](https://github.com/Neko-Nik-Org/N-Ops-Push-API)) delivers notifications to the [mobile app](/mobile) through Apple Push Notification service (APNs) and Firebase Cloud Messaging (FCM). It is a small separate service you run next to the control plane.

:::note[Work in progress]
There are no tagged releases yet. Check [Project status](/get-started/status) for what the Main API and the app already do with it.
:::

## How it works

The Main API encrypts every notification for one device and signs it. The gateway checks the signature, then forwards the ciphertext to Apple or Google. Only the app on the phone holds the key that opens it.

1. The app creates a key pair and gets a push token from Apple or Google.
2. The Main API registers the device with the gateway. The gateway pins the signer key from the first registration.
3. For each event, the Main API encrypts and signs one notification per device and calls `Deliver` with up to 100 of them.
4. The gateway checks the token hash, the signature and replays, then sends the ciphertext to APNs or FCM.
5. The app decrypts the notification with its private key.

The gateway never sees the notification text. It stores only a device identifier, the pinned public key, the push token and its hash, and timestamps. No user, organization or IP address is stored.

## Before you start

- Docker with the Compose plugin, or Go and `protoc` to build from source.
- A PostgreSQL database. The bundled Compose file starts one.
- For iOS: an Apple Developer account, an APNs auth key (`.p8`) and the app's bundle id.
- For Android or web: a Firebase project and a service account key.

You need at least one provider. The other can be left out.

## Run it

```bash
git clone https://github.com/Neko-Nik-Org/N-Ops-Push-API.git
cd N-Ops-Push-API
cp .env.example .env
$EDITOR .env                  # API_KEYS, POSTGRES_PASSWORD, provider settings
docker compose up -d --build
docker compose ps             # shows (healthy) after a few seconds
```

Create an API key with `openssl rand -hex 32` and put the same key in the Main API's gateway settings.

## Configuration

All settings are environment variables.

| Variable | Default | Meaning |
| --- | --- | --- |
| `API_KEYS` | empty | Comma-separated keys accepted in the `x-api-key` header, each at least 32 characters. Empty refuses every call. |
| `RATE_LIMIT_PER_MINUTE` | `1200` | Calls per minute per API key. |
| `LISTEN_ADDR` | `:50051` | gRPC listen address. |
| `HEALTH_ADDR` | `127.0.0.1:8081` | Address of `GET /health`. |
| `DATABASE_URL` | none | PostgreSQL connection string. Required. The table is created on first start. |
| `TLS_CERT`, `TLS_KEY` | empty | Server certificate and key. Empty means plaintext. |
| `TLS_CLIENT_CA` | empty | When set, every caller must present a certificate signed by this CA (mTLS). |
| `GRPC_REFLECTION` | `false` | Lets `grpcurl` list the API. Development only. |
| `APNS_KEY_PATH`, `APNS_KEY_ID`, `APNS_TEAM_ID`, `APNS_TOPIC` | empty | APNs key file, key ID, team ID and the app's bundle id. Set all four or none. |
| `FCM_PROJECT_ID`, `FCM_SERVICE_ACCOUNT_PATH` | empty | Firebase project and service account JSON. Set both or neither. |

The gateway refuses to start with a half-configured provider, or with no provider at all.

## Set up the providers

**Apple.** In the Apple Developer portal, create a key with the Apple Push Notifications service capability and download the `.p8` file once. Note the Key ID and your Team ID. Set `APNS_TOPIC` to the app's bundle id. The app needs the Push Notifications capability and a Notification Service Extension that decrypts the payload.

**Firebase.** Use the Firebase project the Android app is built against, with the Cloud Messaging API (V1) enabled. Under **Project settings, Service accounts**, generate a new private key, mount the JSON read-only and point `FCM_SERVICE_ACCOUNT_PATH` at it.

## Secure it

- Use TLS whenever the Main API runs on another host, and mTLS if you can. Without `TLS_CERT` the gateway speaks plaintext and logs a warning.
- Keep `HEALTH_ADDR` and the published gRPC port on a private address.
- Run one gateway instance. The replay guard and rate limiter live in memory, so several instances weaken them.
- The database holds push tokens in clear text. Treat it and its backups as sensitive.

## Operate it

Logs are JSON on stdout. Provider failures include Apple's reason or FCM's error code.

| Message | Likely cause |
| --- | --- |
| `BadDeviceToken` | Dead token, or a development and production mismatch. |
| `BadTopic`, `DeviceTokenNotForTopic` | `APNS_TOPIC` is not the app's bundle id. |
| `InvalidProviderToken`, `ExpiredProviderToken` | Wrong Key ID or Team ID, a revoked key, or a wrong system clock. |
| `fcm: oauth exchange failed` | Wrong or revoked service account key, or a wrong clock. |
| `SENDER_ID_MISMATCH` | The token belongs to another Firebase project. |
| `push token hash does not match` | The Main API holds an old token and should re-register the device. |

The only state is the PostgreSQL database. Back it up like any other. If it is lost, the Main API re-registers the devices and service resumes.

To rotate a provider key, create the new key, mount it, restart, send a real notification, then revoke the old key. Devices need no change.

## More detail

The protocol, the encryption format and the full gRPC API are in the [repository README](https://github.com/Neko-Nik-Org/N-Ops-Push-API#readme) and [architecture notes](https://github.com/Neko-Nik-Org/N-Ops-Push-API/blob/main/docs/ARCHITECTURE.md).
