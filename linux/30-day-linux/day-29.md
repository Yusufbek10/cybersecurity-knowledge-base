# Day 29 — Security Monitoring Basics

## Goal

auth logs, failed logins, suspicious processes, file changes concept.

## Commands to master

| Command | Meaning |
|---|---|
| `grep -E 'Failed|Accepted' /var/log/auth.log` | SSH events (Debian) |
| `last -a` | Login history |
| `lastb` | Failed logins |
| `ps aux --sort=-%cpu | head` | Top CPU |
| `find /tmp -type f -mmin -60` | Recent temp files |

## Try it

```bash
grep -E 'Failed|Accepted' /var/log/auth.log
last -a
lastb
ps aux --sort=-%cpu | head
find /tmp -type f -mmin -60
```

Type the commands in your VM. Change values (paths, usernames, file names) so you understand them instead of copying blindly.

## Practice tasks

1. Summarize last 24h logins.
2. List recent /tmp files.
3. Write 3 detection ideas.

## Security angle

Defenders live in logs and baselines.

## Checkpoint

Before moving on, you should be able to explain this day's commands without looking, run them from memory, and describe one mistake to avoid.

## Lab note prompt

Write 5–10 lines: What did you run? What surprised you? What would you check next in an incident?

## References

- External arsenal ideas: see [`../../arsenal/README.md`](../../arsenal/README.md).
- Related Linux guides: [`../linux-basics.md`](../linux-basics.md), [`../filesystem-permissions.md`](../filesystem-permissions.md), [`../networking-commands.md`](../networking-commands.md).
