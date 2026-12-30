# Day 26 — System Hardening I

## Goal

Updates, accounts, services, firewall review.

## Commands to master

| Command | Meaning |
|---|---|
| `apt update && apt list --upgradable` | Updates pending |
| `ss -tulpn` | Exposure review |
| `systemctl list-units --type=service` | Services |
| `find /home -perm -o+w -type f 2>/dev/null` | World-writable files |

## Try it

```bash
apt update && apt list --upgradable
ss -tulpn
systemctl list-units --type=service
find /home -perm -o+w -type f 2>/dev/null
```

Type the commands in your VM. Change values (paths, usernames, file names) so you understand them instead of copying blindly.

## Practice tasks

1. Inventory services/ports.
2. Remove/disable a test service.
3. Patch VM snapshot.

## Security angle

Hardening = reduce surface + keep patched.

## Checkpoint

Before moving on, you should be able to explain this day's commands without looking, run them from memory, and describe one mistake to avoid.

## Lab note prompt

Write 5–10 lines: What did you run? What surprised you? What would you check next in an incident?

## References

- External arsenal ideas: see [`../../arsenal/README.md`](../../arsenal/README.md).
- Related Linux guides: [`../linux-basics.md`](../linux-basics.md), [`../filesystem-permissions.md`](../filesystem-permissions.md), [`../networking-commands.md`](../networking-commands.md).
