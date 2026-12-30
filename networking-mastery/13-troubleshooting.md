# Network Troubleshooting Method

Networking mastery lesson. Previous: [Networking track](../networking/README.md).

## Layers

Link → IP/route → DNS → port → TLS → app.

## Tools

ping, traceroute/tracert, dig, curl -v, ss/netstat, tcpdump/Wireshark.

## Commands

```bash
# Run in your lab VM / authorized network only
ip addr; ip route; ss -tulpn; dig example.com; curl -I http://127.0.0.1:8000
```

## Practice tasks

1. Break a lab service safely and walk layers.
2. Write troubleshooting notes.

## Security angle

Method beats guessing.

## Checkpoint

Explain the concept in your own words and complete the tasks from memory.
