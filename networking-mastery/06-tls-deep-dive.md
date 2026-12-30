# TLS and HTTPS Deep Dive

Networking mastery lesson. Previous: [Networking track](../networking/README.md).

## Handshake concept

ClientHello → ServerHello → certificate → key exchange → encrypted application data.

## Certificates

Leaf, intermediate, root chain. Validity, SAN names, issuer.

## What TLS hides

Body encrypted; IPs, timing, sizes, and often SNI/DNS may still be visible.

## Commands

```bash
# Run in your lab VM / authorized network only
ip addr; ip route; ss -tulpn; dig example.com; curl -I http://127.0.0.1:8000
```

## Practice tasks

1. Inspect a cert with openssl s_client in lab/allowed site.
2. Check expiry/SAN.
3. Capture TLS handshake in Wireshark.

## Security angle

TLS protects content, not authorization.

## Checkpoint

Explain the concept in your own words and complete the tasks from memory.
