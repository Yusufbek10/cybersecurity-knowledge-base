# Day 30 — Capstone: Secure Linux Lab

## Goal

Build and document a hardened VM with web lab, logs, backups.

## Commands to master

| Command | Meaning |
|---|---|
| `ss -tulpn` | Final exposure |
| `ufw status` | Firewall |
| `systemctl --failed` | Failed units |
| `sha256sum evidence.tar.gz` | Evidence integrity |

## Try it

```bash
ss -tulpn
ufw status
systemctl --failed
sha256sum evidence.tar.gz
```

Type the commands in your VM. Change values (paths, usernames, file names) so you understand them instead of copying blindly.

## Practice tasks

1. Harden VM from Days 1–29.
2. Run a vulnerable app only on localhost/host-only.
3. Write capstone report with screenshots/commands.
4. Restore snapshot and repeat key checks.

## Security angle

Capstone proves skills: build, break safely in lab, detect, fix, document.

## Checkpoint

Before moving on, you should be able to explain this day's commands without looking, run them from memory, and describe one mistake to avoid.

## Lab note prompt

Write 5–10 lines: What did you run? What surprised you? What would you check next in an incident?

## References

- External arsenal ideas: see [`../../arsenal/README.md`](../../arsenal/README.md).
- Related Linux guides: [`../linux-basics.md`](../linux-basics.md), [`../filesystem-permissions.md`](../filesystem-permissions.md), [`../networking-commands.md`](../networking-commands.md).
