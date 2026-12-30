# Day 03 — Creating, Copying and Moving

## Goal

touch, mkdir -p, cp, mv, rm safety, wildcards.

## Commands to master

| Command | Meaning |
|---|---|
| `touch a.txt` | Create empty file |
| `mkdir -p a/b/c` | Nested directories |
| `cp a.txt b.txt` | Copy file |
| `cp -r dir dir2` | Copy directory |
| `mv old new` | Move/rename |
| `rm file` | Delete file |
| `rm -ir dir` | Interactive recursive delete |
| `ls -la` | Verify changes |

## Try it

```bash
touch a.txt
mkdir -p a/b/c
cp a.txt b.txt
cp -r dir dir2
mv old new
rm file
rm -ir dir
ls -la
```

Type the commands in your VM. Change values (paths, usernames, file names) so you understand them instead of copying blindly.

## Practice tasks

1. Create 5 files and 2 folders.
2. Copy a folder recursively.
3. Rename one file; delete a test file safely.

## Security angle

Wildcards and recursive deletes cause accidents; verify paths before `rm`.

## Checkpoint

Before moving on, you should be able to explain this day's commands without looking, run them from memory, and describe one mistake to avoid.

## Lab note prompt

Write 5–10 lines: What did you run? What surprised you? What would you check next in an incident?

## References

- External arsenal ideas: see [`../../arsenal/README.md`](../../arsenal/README.md).
- Related Linux guides: [`../linux-basics.md`](../linux-basics.md), [`../filesystem-permissions.md`](../filesystem-permissions.md), [`../networking-commands.md`](../networking-commands.md).
