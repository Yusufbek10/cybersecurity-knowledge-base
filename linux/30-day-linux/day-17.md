# Day 17 — Scheduled Tasks: cron/systemd timers

## Goal

crontab syntax, systemd timer basics, audit jobs.

## Commands to master

| Command | Meaning |
|---|---|
| `crontab -l` | List cron jobs |
| `crontab -e` | Edit cron |
| `ls /etc/cron*` | System cron dirs |
| `systemctl list-timers` | Timers |
| `systemctl status cron` | Cron service |

## Try it

```bash
crontab -l
crontab -e
ls /etc/cron*
systemctl list-timers
systemctl status cron
```

Type the commands in your VM. Change values (paths, usernames, file names) so you understand them instead of copying blindly.

## Practice tasks

1. Add a harmless cron job writing timestamp to a file.
2. List and remove it.
3. Inspect /etc/cron.daily.

## Security angle

Attackers love persistence; defenders must inventory schedules.

## Checkpoint

Before moving on, you should be able to explain this day's commands without looking, run them from memory, and describe one mistake to avoid.

## Lab note prompt

Write 5–10 lines: What did you run? What surprised you? What would you check next in an incident?

## References

- External arsenal ideas: see [`../../arsenal/README.md`](../../arsenal/README.md).
- Related Linux guides: [`../linux-basics.md`](../linux-basics.md), [`../filesystem-permissions.md`](../filesystem-permissions.md), [`../networking-commands.md`](../networking-commands.md).
