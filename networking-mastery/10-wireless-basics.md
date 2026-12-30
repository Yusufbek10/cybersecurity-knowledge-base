# Wireless Security Basics (Authorized Labs Only)

Networking mastery lesson. Previous: [Networking track](../networking/README.md).

## Standards

WPA2/WPA3, enterprise 802.1X. Weak PSK and open networks are risks.

## Lab safety

Only test networks you own. Use a lab AP/router.

## Defenses

Strong passphrase/enterprise auth, disable WPS PIN, segment IoT/guest.

## Commands

```bash
# Run in your lab VM / authorized network only
ip addr; ip route; ss -tulpn; dig example.com; curl -I http://127.0.0.1:8000
```

## Practice tasks

1. Inventory your home/lab SSIDs and cipher types.
2. Explain WPA2 vs WPA3 handshake conceptually.

## Security angle

Wireless is a network edge.

## Checkpoint

Explain the concept in your own words and complete the tasks from memory.
