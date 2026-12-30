# Day 20 — Text Tools: awk, sed, sort, uniq

## Goal

Field processing, substitution, counting, ranking.

## Commands to master

| Command | Meaning |
|---|---|
| `awk '{print $1}' file` | First field |
| `awk -F: '{print $1}' /etc/passwd` | Colon fields |
| `sed -n '1,5p' file` | Print lines |
| `sort | uniq -c | sort -nr` | Ranked counts |
| `cut -d: -f1,7 /etc/passwd` | Cut fields |
| `tr 'a-z' 'A-Z'` | Translate |

## Try it

```bash
awk '{print $1}' file
awk -F: '{print $1}' /etc/passwd
sed -n '1,5p' file
sort | uniq -c | sort -nr
cut -d: -f1,7 /etc/passwd
tr 'a-z' 'A-Z'
```

Type the commands in your VM. Change values (paths, usernames, file names) so you understand them instead of copying blindly.

## Practice tasks

1. Extract usernames+shells from /etc/passwd.
2. Count log severities.
3. Rank failed-login usernames.

## Security angle

Log triage is mostly text processing.

## Checkpoint

Before moving on, you should be able to explain this day's commands without looking, run them from memory, and describe one mistake to avoid.

## Lab note prompt

Write 5–10 lines: What did you run? What surprised you? What would you check next in an incident?

## References

- External arsenal ideas: see [`../../arsenal/README.md`](../../arsenal/README.md).
- Related Linux guides: [`../linux-basics.md`](../linux-basics.md), [`../filesystem-permissions.md`](../filesystem-permissions.md), [`../networking-commands.md`](../networking-commands.md).
