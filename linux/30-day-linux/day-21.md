# Day 21 — Editors and Config Files

## Goal

nano/vim basics, config syntax, backups before edits.

## Commands to master

| Command | Meaning |
|---|---|
| `cp config config.bak` | Backup first |
| `nano file` | Simple editor |
| `vim file` | Powerful editor: i, Esc, :wq |
| `grep -n pattern file` | Line numbers |
| `diff old new` | Compare configs |

## Try it

```bash
cp config config.bak
nano file
vim file
grep -n pattern file
diff old new
```

Type the commands in your VM. Change values (paths, usernames, file names) so you understand them instead of copying blindly.

## Practice tasks

1. Edit a lab config after backup.
2. Use diff to show change.
3. Find a setting line number.

## Security angle

Most Linux incidents involve config changes.

## Checkpoint

Before moving on, you should be able to explain this day's commands without looking, run them from memory, and describe one mistake to avoid.

## Lab note prompt

Write 5–10 lines: What did you run? What surprised you? What would you check next in an incident?

## References

- External arsenal ideas: see [`../../arsenal/README.md`](../../arsenal/README.md).
- Related Linux guides: [`../linux-basics.md`](../linux-basics.md), [`../filesystem-permissions.md`](../filesystem-permissions.md), [`../networking-commands.md`](../networking-commands.md).
