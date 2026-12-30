# Computer Networks (CS View)

This page summarizes networking from a computer-science perspective. For the full security track, see [`../networking/README.md`](../networking/README.md).

## Layered architecture

- Application: HTTP, DNS, SSH.
- Transport: TCP/UDP.
- Network: IP routing.
- Link: Ethernet/Wi-Fi.

## Addressing and routing

Hosts use IP addresses and subnet masks. Routers forward packets along paths. NAT translates private addresses.

## Transport protocols

TCP provides reliability and ordering. UDP is lightweight and unreliable.

## Naming

DNS translates names to addresses and supports mail/security records.

## Web protocols

HTTP semantics, status codes, headers, cookies, TLS.

## Network security concepts

- Firewalls.
- Segmentation.
- Proxies.
- VPNs.
- IDS/IPS.
- Zero trust.

## Packet analysis

Use Wireshark to connect theory to packets. See [`../networking/wireshark.md`](../networking/wireshark.md).

## Practice

1. Explain a DNS lookup.
2. Capture a TCP handshake.
3. Inspect TLS handshake messages.
4. Map a local network you own.
