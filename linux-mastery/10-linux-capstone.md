# Linux Capstone

Harden, monitor, and document a VM.

## Lab tasks

1. Deliver hardening report with ss/ufw/journal evidence.

## Commands

```bash
# Lab VM only — adapt names
ps aux; ss -tulpn; journalctl -n 50; systemctl status ssh
```
