# Day 15 — Networking Basics on Linux

## Goal

ip, ss, ping, traceroute, dig, curl headers.

## Commands to master

| Command | Meaning |
|---|---|
| `ip addr` | Interfaces/IPs |
| `ip route` | Routing table |
| `ss -tulpn` | Listening sockets |
| `ping -c 4 1.1.1.1` | Reachability |
| `dig example.com` | DNS lookup |
| `curl -I https://example.com` | HTTP headers |
| `traceroute example.com` | Path |

## Try it

```bash
ip addr
ip route
ss -tulpn
ping -c 4 1.1.1.1
dig example.com
curl -I https://example.com
traceroute example.com
```

Type the commands in your VM. Change values (paths, usernames, file names) so you understand them instead of copying blindly.

## Practice tasks

1. List listening ports/processes.
2. Resolve a domain.
3. Fetch headers from a lab site.

## Security angle

Network inventory is the first defensive step.

## Checkpoint

Before moving on, you should be able to explain this day's commands without looking, run them from memory, and describe one mistake to avoid.

## Lab note prompt

Write 5–10 lines: What did you run? What surprised you? What would you check next in an incident?

## References

- External arsenal ideas: see [`../../arsenal/README.md`](../../arsenal/README.md).
- Related Linux guides: [`../linux-basics.md`](../linux-basics.md), [`../filesystem-permissions.md`](../filesystem-permissions.md), [`../networking-commands.md`](../networking-commands.md).
