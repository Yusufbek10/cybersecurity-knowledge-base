# systemd Deep Dive

Units, dependencies, journal, timers, hardening options (lab).

## Lab tasks

1. Create a hello service/timer in VM; read journal.

## Commands

```bash
# Lab VM only — adapt names
ps aux; ss -tulpn; journalctl -n 50; systemctl status ssh
```
