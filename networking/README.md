# Networking

![OSI model](../assets/diagrams/osi-model.svg)

Networking knowledge turns security tools from magic buttons into understandable systems.

## Guides

1. [OSI and TCP/IP](osi-tcp-ip.md)
2. [Protocols and common ports](protocols-ports.md)
3. [Network tools](network-tools.md)
4. [Wireshark basics](wireshark.md)
5. [Firewalls, VPNs, and DNS](firewalls-vpns-dns.md)
6. [Networking labs](labs.md)

## Core mental model

```text
application data
    ↓
HTTP / DNS / SSH
    ↓
TCP/UDP ports
    ↓
IP addresses and routing
    ↓
Ethernet/Wi-Fi and physical media
```

Security controls exist at every layer: encryption, authentication, segmentation, filtering, monitoring, and policy.

## Related

- [Linux networking commands](../linux/networking-commands.md)
- [Web security](../web-security/how-web-works.md)
- [Home lab](../labs/home-lab.md)
