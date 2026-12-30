# UDP and Stateless Services

Networking mastery lesson. Previous: [Networking track](../networking/README.md).

## UDP model

No handshake, no reliability. Used by DNS, DHCP, NTP, QUIC, VoIP.

## ICMP unreachable

Port unreachable indicates closed UDP port; silence often means filtered/open|filtered.

## Scanning caution

UDP scans are slow and noisy; use sparingly in labs.

## Commands

```bash
# Run in your lab VM / authorized network only
ip addr; ip route; ss -tulpn; dig example.com; curl -I http://127.0.0.1:8000
```

## Practice tasks

1. Run `dig` and observe UDP 53.
2. List UDP listeners with `ss -uan`.
3. Explain open|filtered.

## Security angle

Missing UDP services are a common blind spot.

## Checkpoint

Explain the concept in your own words and complete the tasks from memory.
