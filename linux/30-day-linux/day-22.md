# Day 22 — SSH Deep Dive

## Goal

sshd_config, key auth, jump hosts concept, forwarding (authorized only), logs.

## Commands to master

| Command | Meaning |
|---|---|
| `sshd -T` | Effective config (path varies) |
| `ssh -v user@host` | Debug client |
| `journalctl -u ssh` | Server logs |
| `fail2ban concept` | Rate limiting/jail (lab) |

## Try it

```bash
sshd -T
ssh -v user@host
journalctl -u ssh
fail2ban concept
```

Type the commands in your VM. Change values (paths, usernames, file names) so you understand them instead of copying blindly.

## Practice tasks

1. Inspect effective SSH settings.
2. Disable password auth in VM safely.
3. Review auth logs.

## Security angle

SSH is the main admin door—harden it.

## Checkpoint

Before moving on, you should be able to explain this day's commands without looking, run them from memory, and describe one mistake to avoid.

## Lab note prompt

Write 5–10 lines: What did you run? What surprised you? What would you check next in an incident?

## References

- External arsenal ideas: see [`../../arsenal/README.md`](../../arsenal/README.md).
- Related Linux guides: [`../linux-basics.md`](../linux-basics.md), [`../filesystem-permissions.md`](../filesystem-permissions.md), [`../networking-commands.md`](../networking-commands.md).
