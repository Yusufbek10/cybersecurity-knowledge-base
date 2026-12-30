# Day 13 — Disk and Filesystem

## Goal

df, du, lsblk, mounts, inode basics.

## Commands to master

| Command | Meaning |
|---|---|
| `df -h` | Filesystem usage |
| `du -sh .` | Directory size |
| `du -h --max-depth=1` | Subdir sizes |
| `lsblk` | Block devices |
| `mount | column -t` | Mounts |
| `inode check: df -i` | Inode usage |

## Try it

```bash
df -h
du -sh .
du -h --max-depth=1
lsblk
mount | column -t
inode check: df -i
```

Type the commands in your VM. Change values (paths, usernames, file names) so you understand them instead of copying blindly.

## Practice tasks

1. Find largest directories.
2. Check disk/inode usage.
3. Explain mount vs folder.

## Security angle

Disk exhaustion and hidden data are common incidents.

## Checkpoint

Before moving on, you should be able to explain this day's commands without looking, run them from memory, and describe one mistake to avoid.

## Lab note prompt

Write 5–10 lines: What did you run? What surprised you? What would you check next in an incident?

## References

- External arsenal ideas: see [`../../arsenal/README.md`](../../arsenal/README.md).
- Related Linux guides: [`../linux-basics.md`](../linux-basics.md), [`../filesystem-permissions.md`](../filesystem-permissions.md), [`../networking-commands.md`](../networking-commands.md).
