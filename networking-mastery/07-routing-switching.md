# Routing, Switching, VLANs

Networking mastery lesson. Previous: [Networking track](../networking/README.md).

## Switch

Layer-2 forwarding by MAC within broadcast domain.

## Router

Layer-3 forwarding between networks by IP routing table.

## VLAN

Logical segmentation; trunk/access ports. Misconfiguration can leak traffic between segments.

## Commands

```bash
# Run in your lab VM / authorized network only
ip addr; ip route; ss -tulpn; dig example.com; curl -I http://127.0.0.1:8000
```

## Practice tasks

1. Read routing table `ip route` / `route print`.
2. Draw home/lab topology with router, switches, VLANs.

## Security angle

Segmentation limits lateral movement.

## Checkpoint

Explain the concept in your own words and complete the tasks from memory.
