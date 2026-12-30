# TCP Deep Dive

Networking mastery lesson. Previous: [Networking track](../networking/README.md).

## Handshake

SYN → SYN-ACK → ACK. Sequence numbers, acknowledgements, window size.

## States

LISTEN, ESTABLISHED, TIME_WAIT, CLOSE_WAIT. `ss` shows them.

## Reliability

Retransmission, ordering, flow control, congestion control.

## Commands

```bash
# Run in your lab VM / authorized network only
ip addr; ip route; ss -tulpn; dig example.com; curl -I http://127.0.0.1:8000
```

## Practice tasks

1. Capture handshake in Wireshark/tcpdump on lab traffic.
2. List states with `ss -tan`.
3. Explain why filtered vs closed differs.

## Security angle

Firewalls and IDS reason about TCP state.

## Checkpoint

Explain the concept in your own words and complete the tasks from memory.
