# Firewalls, Proxies, NAT

Networking mastery lesson. Previous: [Networking track](../networking/README.md).

## Firewall types

Packet filter, stateful, application proxy/WAF, next-gen.

## NAT

Translates private to public IP; hides internal addressing partially, not a security boundary alone.

## Proxy

Intermediary for HTTP/internal access; logs and filters.

## Commands

```bash
# Run in your lab VM / authorized network only
ip addr; ip route; ss -tulpn; dig example.com; curl -I http://127.0.0.1:8000
```

## Practice tasks

1. List host firewall rules.
2. Trace a request through browser→proxy→lab server.

## Security angle

Rules must follow least privilege.

## Checkpoint

Explain the concept in your own words and complete the tasks from memory.
