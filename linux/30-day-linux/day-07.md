# Day 07 — Search: find, grep, locate

## Goal

Finding files/content by name, size, time, regex.

## Commands to master

| Command | Meaning |
|---|---|
| `find /var/log -name '*.log'` | Find logs |
| `find . -size +10M` | Large files |
| `find . -mtime -1` | Modified last day |
| `grep -R 'Failed' /var/log` | Search content recursively |
| `grep -E 'error|warn' app.log` | Regex alternation |
| `locate sshd_config` | Updatedb index lookup |

## Try it

```bash
find /var/log -name '*.log'
find . -size +10M
find . -mtime -1
grep -R 'Failed' /var/log
grep -E 'error|warn' app.log
locate sshd_config
```

Type the commands in your VM. Change values (paths, usernames, file names) so you understand them instead of copying blindly.

## Practice tasks

1. Find files >1MB in lab.
2. Search yesterday's logs for errors.
3. Locate SSH configuration.

## Security angle

Incident response begins with fast search.

## Checkpoint

Before moving on, you should be able to explain this day's commands without looking, run them from memory, and describe one mistake to avoid.

## Lab note prompt

Write 5–10 lines: What did you run? What surprised you? What would you check next in an incident?

## References

- External arsenal ideas: see [`../../arsenal/README.md`](../../arsenal/README.md).
- Related Linux guides: [`../linux-basics.md`](../linux-basics.md), [`../filesystem-permissions.md`](../filesystem-permissions.md), [`../networking-commands.md`](../networking-commands.md).
