# Day 11 — Processes and Services

## Goal

ps, top, htop, kill, systemd units, journalctl.

## Commands to master

| Command | Meaning |
|---|---|
| `ps aux` | Process list |
| `top` | Live processes |
| `pgrep nginx` | Find PID |
| `kill <PID>` | Terminate |
| `systemctl status ssh` | Service status |
| `systemctl enable --now nginx` | Enable+start |
| `journalctl -u nginx -f` | Service logs follow |

## Try it

```bash
ps aux
top
pgrep nginx
kill <PID>
systemctl status ssh
systemctl enable --now nginx
journalctl -u nginx -f
```

Type the commands in your VM. Change values (paths, usernames, file names) so you understand them instead of copying blindly.

## Practice tasks

1. Find a running service PID.
2. Restart a harmless lab service.
3. Read its last 50 log lines.

## Security angle

Persistence and malware often hide as services/processes.

## Checkpoint

Before moving on, you should be able to explain this day's commands without looking, run them from memory, and describe one mistake to avoid.

## Lab note prompt

Write 5–10 lines: What did you run? What surprised you? What would you check next in an incident?

## References

- External arsenal ideas: see [`../../arsenal/README.md`](../../arsenal/README.md).
- Related Linux guides: [`../linux-basics.md`](../linux-basics.md), [`../filesystem-permissions.md`](../filesystem-permissions.md), [`../networking-commands.md`](../networking-commands.md).
