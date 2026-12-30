# Networking Labs

## Lab 1 — Packet capture

Use Wireshark to capture DNS and HTTP traffic. Save the capture and annotate:

- Query name.
- Response IP.
- TCP handshake.
- HTTP status.

## Lab 2 — Port scan in an isolated network

Use Nmap only against a VM or lab range you own. Compare:

```bash
nmap -sn <lab-range>
nmap -sV <target-ip>
```

Do not scan public networks.

## Lab 3 — Firewall

Configure a host firewall to allow only SSH and one lab web port. Verify access and review logs.

## Lab 4 — DNS records

Use `dig` or `nslookup` to inspect A, MX, TXT, and NS records for a domain you own or a well-known public domain. Do not modify records unless it is your domain.

## Lab 5 — HTTP headers

Use `curl -I` against a local web server and a public website. Compare:

- Server header.
- Content-Type.
- Security headers.
- Redirects.

## Lab 6 — Troubleshooting path

Given a failure, work through layers:

1. Is the interface up?
2. Is there an IP and route?
3. Does ping work?
4. Does DNS resolve?
5. Is the port open?
6. Does the application respond?
7. Are firewall/proxy/TLS issues present?

Use [`../templates/lab-notes-template.md`](../templates/lab-notes-template.md).
