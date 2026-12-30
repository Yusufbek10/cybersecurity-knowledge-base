# VPNs and Zero Trust Access

Networking mastery lesson. Previous: [Networking track](../networking/README.md).

## VPN tunnel

Encrypted tunnel to a network; authenticates user/device.

## ZTNA

Per-app access based on identity, device posture, context.

## Risk

VPN concentrators are high-value targets; patch and MFA them.

## Commands

```bash
# Run in your lab VM / authorized network only
ip addr; ip route; ss -tulpn; dig example.com; curl -I http://127.0.0.1:8000
```

## Practice tasks

1. Compare VPN vs ZTNA vs jump host.
2. Design MFA + device check for remote admin.

## Security angle

Remote access needs strong identity.

## Checkpoint

Explain the concept in your own words and complete the tasks from memory.
