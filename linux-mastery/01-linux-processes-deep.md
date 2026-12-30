# Linux Processes Deep Dive

ps, /proc, signals, parent/child, zombies concept.

## Lab tasks

1. Inspect /proc/<pid>/status for a lab process; explain PPID.

## Commands

```bash
# Lab VM only — adapt names
ps aux; ss -tulpn; journalctl -n 50; systemctl status ssh
```
