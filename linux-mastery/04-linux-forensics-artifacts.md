# Linux Forensics Artifacts

auth logs, history files, cron, systemd, /tmp, recent files.

## Lab tasks

1. Timeline a synthetic login + cron job in VM.

## Commands

```bash
# Lab VM only — adapt names
ps aux; ss -tulpn; journalctl -n 50; systemctl status ssh
```
