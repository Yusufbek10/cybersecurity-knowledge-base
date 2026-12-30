# Day 28 — Troubleshooting Method

## Goal

Logs first, change history, isolate layer, reproduce, fix, verify.

## Commands to master

| Command | Meaning |
|---|---|
| `journalctl -xe` | Recent errors |
| `systemctl status <svc>` | Service state |
| `ss -tulpn` | Port/process |
| `curl -v http://127.0.0.1` | App response |
| `dmesg | tail` | Kernel messages |

## Try it

```bash
journalctl -xe
systemctl status <svc>
ss -tulpn
curl -v http://127.0.0.1
dmesg | tail
```

Type the commands in your VM. Change values (paths, usernames, file names) so you understand them instead of copying blindly.

## Practice tasks

1. Break a lab service safely (snapshot first).
2. Diagnose using logs.
3. Restore and verify.

## Security angle

Method beats guessing: layer → logs → change → fix.

## Checkpoint

Before moving on, you should be able to explain this day's commands without looking, run them from memory, and describe one mistake to avoid.

## Lab note prompt

Write 5–10 lines: What did you run? What surprised you? What would you check next in an incident?

## References

- External arsenal ideas: see [`../../arsenal/README.md`](../../arsenal/README.md).
- Related Linux guides: [`../linux-basics.md`](../linux-basics.md), [`../filesystem-permissions.md`](../filesystem-permissions.md), [`../networking-commands.md`](../networking-commands.md).
