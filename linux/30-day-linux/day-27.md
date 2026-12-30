# Day 27 — System Hardening II

## Goal

SSH, permissions, logging, backups.

## Commands to master

| Command | Meaning |
|---|---|
| `chmod 600 ~/.ssh/authorized_keys` | Key perms |
| `journalctl --disk-usage` | Log size |
| `rsync -av src/ backup/` | Backup copy (lab path) |
| `sha256sum backup.tar.gz` | Verify backup |

## Try it

```bash
chmod 600 ~/.ssh/authorized_keys
journalctl --disk-usage
rsync -av src/ backup/
sha256sum backup.tar.gz
```

Type the commands in your VM. Change values (paths, usernames, file names) so you understand them instead of copying blindly.

## Practice tasks

1. Verify SSH config.
2. Test a backup restore.
3. Check log retention.

## Security angle

Backups that are not tested do not exist.

## Checkpoint

Before moving on, you should be able to explain this day's commands without looking, run them from memory, and describe one mistake to avoid.

## Lab note prompt

Write 5–10 lines: What did you run? What surprised you? What would you check next in an incident?

## References

- External arsenal ideas: see [`../../arsenal/README.md`](../../arsenal/README.md).
- Related Linux guides: [`../linux-basics.md`](../linux-basics.md), [`../filesystem-permissions.md`](../filesystem-permissions.md), [`../networking-commands.md`](../networking-commands.md).
