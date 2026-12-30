# Day 02 — Navigation and Files

## Goal

Directories, absolute vs relative paths, listing, hidden files.

## Commands to master

| Command | Meaning |
|---|---|
| `ls -la` | Long list including hidden files |
| `cd /etc` | Absolute path |
| `cd ..` | Parent directory |
| `cd ~` | Home directory |
| `tree /usr/share/doc | head` | Tree view (may need install) |
| `find . -maxdepth 2 -type d` | Find directories |
| `stat file` | File metadata |

## Try it

```bash
ls -la
cd /etc
cd ..
cd ~
tree /usr/share/doc | head
find . -maxdepth 2 -type d
stat file
```

Type the commands in your VM. Change values (paths, usernames, file names) so you understand them instead of copying blindly.

## Practice tasks

1. Create ~/kb-lab/day02 with nested folders.
2. List files with sizes/dates.
3. Find all `.txt` files under your lab.

## Security angle

Attackers and defenders both navigate filesystems; know where configs/logs live.

## Checkpoint

Before moving on, you should be able to explain this day's commands without looking, run them from memory, and describe one mistake to avoid.

## Lab note prompt

Write 5–10 lines: What did you run? What surprised you? What would you check next in an incident?

## References

- External arsenal ideas: see [`../../arsenal/README.md`](../../arsenal/README.md).
- Related Linux guides: [`../linux-basics.md`](../linux-basics.md), [`../filesystem-permissions.md`](../filesystem-permissions.md), [`../networking-commands.md`](../networking-commands.md).
