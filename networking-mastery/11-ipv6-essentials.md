# IPv6 Essentials

Networking mastery lesson. Previous: [Networking track](../networking/README.md).

## Address

128-bit, hex groups, :: compression, fe80:: link-local.

## Extension header

Next Header chaining replaces IPv4 options style.

## Security

IPv6 may be enabled even if unused; monitor RA/DHCPv6 in labs.

## Commands

```bash
# Run in your lab VM / authorized network only
ip addr; ip route; ss -tulpn; dig example.com; curl -I http://127.0.0.1:8000
```

## Practice tasks

1. List IPv6 addresses on lab VM.
2. Ping loopback ::1.
3. Compare IPv4/IPv6 headers in Wireshark.

## Security angle

Shadow IPv6 can bypass IPv4-only controls.

## Checkpoint

Explain the concept in your own words and complete the tasks from memory.
