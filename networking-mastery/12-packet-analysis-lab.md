# Packet Analysis Lab

Networking mastery lesson. Previous: [Networking track](../networking/README.md).

## Capture filters

`port 53`, `host 1.2.3.4`, `net 192.168.56.0/24`.

## Display filters

`dns`, `tcp.port==443`, `http.request.method=="POST"`.

## Streams

Follow TCP/HTTP/TLS streams.

## Commands

```bash
# Run in your lab VM / authorized network only
ip addr; ip route; ss -tulpn; dig example.com; curl -I http://127.0.0.1:8000
```

## Practice tasks

1. Capture DNS + TCP handshake + HTTP to lab.
2. Export a summary table.

## Security angle

Packets are ground truth.

## Checkpoint

Explain the concept in your own words and complete the tasks from memory.
