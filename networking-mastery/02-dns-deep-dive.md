# DNS Deep Dive

Networking mastery lesson. Previous: [Networking track](../networking/README.md).

## Resolution flow

Browser cache → OS cache → recursive resolver → root → TLD → authoritative → answer.

## Record types

A, AAAA, CNAME, MX, TXT, NS, SOA, PTR, SRV, CAA.

## Security clues

TXT often reveals SPF/DKIM/DMARC and verification tokens. CNAME to forgotten cloud resources can mean takeover risk.

## Commands

```bash
# Run in your lab VM / authorized network only
ip addr; ip route; ss -tulpn; dig example.com; curl -I http://127.0.0.1:8000
```

## Practice tasks

1. dig example.com A/MX/TXT/NS examples.
2. Reverse lookup with dig -x.
3. Read SPF/DKIM/DMARC concept

## Security angle

DNS is both reconnaissance and a detection source.

## Checkpoint

Explain the concept in your own words and complete the tasks from memory.
