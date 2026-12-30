# Day 04 — Reading Text Files

## Goal

cat, less, head, tail, nl, wc, file encoding basics.

## Commands to master

| Command | Meaning |
|---|---|
| `cat file.txt` | Print file |
| `less file.txt` | Paged viewer |
| `head -n 20 file.txt` | First lines |
| `tail -n 20 file.txt` | Last lines |
| `tail -f app.log` | Follow growing log |
| `wc -l file.txt` | Line count |
| `nl file.txt` | Numbered lines |

## Try it

```bash
cat file.txt
less file.txt
head -n 20 file.txt
tail -n 20 file.txt
tail -f app.log
wc -l file.txt
nl file.txt
```

Type the commands in your VM. Change values (paths, usernames, file names) so you understand them instead of copying blindly.

## Practice tasks

1. Create a 100-line test log.
2. View first/last 10 lines.
3. Follow a log while appending lines.

## Security angle

Logs are evidence. `tail -f` is a defender's daily tool.

## Checkpoint

Before moving on, you should be able to explain this day's commands without looking, run them from memory, and describe one mistake to avoid.

## Lab note prompt

Write 5–10 lines: What did you run? What surprised you? What would you check next in an incident?

## References

- External arsenal ideas: see [`../../arsenal/README.md`](../../arsenal/README.md).
- Related Linux guides: [`../linux-basics.md`](../linux-basics.md), [`../filesystem-permissions.md`](../filesystem-permissions.md), [`../networking-commands.md`](../networking-commands.md).
