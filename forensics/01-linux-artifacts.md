# Linux Artifacts

Where Linux evidence lives.

## Logs

/var/log/auth.log, syslog/journal, web logs, auditd. Use `journalctl`, `grep`, `last`, `lastb`.

## Persistence

cron/systemd timers, ~/.bash_history, SSH authorized_keys, new users, sudoers.

## Running state

ps aux, ss -tulpn, established connections, open files (`lsof` concept).

## Lab task

In a VM, generate failed/successful SSH, create a test cron job, then timeline what you find. Clean up and snapshot.
