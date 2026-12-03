---
title: Self-host with Podman
sidebar_label: Podman
sidebar_position: 3
description: Run the N-Ops control plane with Podman.
---

# Self-host with Podman

:::note Work in progress
The commands below are placeholders until the first release ships. They show the shape of the setup, not the final values.
:::

N-Ops runs on Podman as well as Docker. The steps match the [Docker guide](./docker.md), with `podman` in place of `docker`.

```bash title="On the control plane machine"
git clone https://github.com/Neko-Nik-Org/N-Ops-Main-API.git
cd N-Ops-Main-API
cp .env.example .env
podman compose up -d
```

{/* TODO: rootless notes, systemd units (Quadlet), SELinux labels. */}

## Next

- [Configuration](./configuration.md)
- [Upgrades & backups](./upgrades-and-backups.md)
