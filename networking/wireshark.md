# Wireshark Basics

Wireshark captures and decodes network packets. It is one of the best tools for understanding protocols.

## First capture

1. Open Wireshark.
2. Select the correct network interface.
3. Start capturing.
4. Generate traffic: open a website, run `ping`, or make a DNS query.
5. Stop capture and apply filters.

## Useful display filters

| Filter | Shows |
|---|---|
| `dns` | DNS traffic |
| `http` | HTTP requests/responses |
| `tls` | TLS records |
| `tcp.port == 443` | HTTPS-related TCP traffic |
| `ip.addr == 192.168.1.10` | Traffic to/from one IP |
| `tcp.flags.syn == 1 && tcp.flags.ack == 0` | TCP SYN packets |
| `http.request.method == "GET"` | HTTP GET requests |
| `arp` | ARP traffic |

Display filters are not capture filters. Capture filters use a simpler syntax and decide what is recorded.

## Follow a stream

Right-click a packet → **Follow** → **TCP/HTTP/TLS stream**. This reconstructs a conversation.

## What to observe

- DNS query and response.
- TCP three-way handshake.
- TLS Client Hello and certificate exchange.
- HTTP headers in a local unencrypted lab.
- ARP requests on the local network.

## TLS limitation

TLS encrypts application content. You may still see:

- Destination IP and port.
- SNI/domain name in Client Hello in many deployments.
- Packet sizes and timing.
- DNS queries unless DNS over HTTPS/TLS is used.

Do not expect to read HTTPS request bodies without a trusted lab interception proxy and explicit authorization.

## Lab

Capture while running:

```bash
dig example.com
ping -c 2 example.com
curl -I http://example.com
```

Then answer:

1. Which DNS server was queried?
2. What IP addresses were returned?
3. How many TCP handshake packets appear?
4. What HTTP status and server header were returned?
