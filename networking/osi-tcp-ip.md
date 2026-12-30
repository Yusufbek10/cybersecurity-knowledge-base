# OSI and TCP/IP Models

## OSI layers

| Layer | Name | Examples |
|---|---|---|
| 7 | Application | HTTP, DNS, SSH, FTP, SMTP |
| 6 | Presentation | TLS, encoding, compression |
| 5 | Session | Sessions, cookies, connection state |
| 4 | Transport | TCP, UDP |
| 3 | Network | IP, ICMP, routing |
| 2 | Data Link | Ethernet, MAC, ARP, switches |
| 1 | Physical | Cables, radio signals, connectors |

The OSI model is a teaching model. Real networks often map several layers together.

## TCP/IP model

A common practical mapping:

- Application: HTTP, DNS, SSH.
- Transport: TCP/UDP.
- Internet: IP/ICMP.
- Network access: Ethernet/Wi-Fi.

## TCP vs UDP

| TCP | UDP |
|---|---|
| Connection-oriented | Connectionless |
| Reliable and ordered | Best-effort |
| Handshake and acknowledgements | No handshake |
| HTTP, SSH, SMTP | DNS, VoIP, streaming |

## TCP handshake

```text
Client -> SYN -> Server
Client <- SYN/ACK <- Server
Client -> ACK -> Server
```

Firewalls and IDS use flags and connection state to understand sessions.

## IP addresses and subnets

An IPv4 address has four octets. A subnet mask separates network and host portions.

Example:

```text
192.168.1.0/24
```

- Network: `192.168.1.0`
- Usable hosts: `192.168.1.1`–`192.168.1.254`
- Broadcast: `192.168.1.255`

Private ranges include:

- `10.0.0.0/8`
- `172.16.0.0/12`
- `192.168.0.0/16`

## NAT and routing

A home router often uses NAT to share one public IP among private devices. Routers forward packets between networks using routing tables.

## Why this matters for security

- Ports identify exposed services.
- DNS can reveal internal naming and is often weakly filtered.
- TLS encrypts content but not necessarily metadata.
- Segmentation limits lateral movement.
- Firewall rules should follow least privilege.

## Lab

Use Wireshark or `tcpdump` to observe:

1. DNS query/response.
2. TCP handshake to a website.
3. TLS Client Hello.
4. HTTP request if using a local HTTP lab.
