# Linux Command Master Reference

> Use in a VM/lab. Read `man <command>` for flags. Destructive commands (`rm`, `dd`, `mkfs`, `chmod -R`) need extreme care.

## Quick map

| Task | Commands |
|---|---|
| Navigation | `pwd; ls -la; cd; cd ..; cd ~; tree; du -sh` |
| Files | `touch; cp; mv; rm; mkdir -p; ln -s; stat; file` |
| Text | `cat; less; head; tail -f; wc; nl; sed; awk; grep; sort; uniq; cut; tr; tee` |
| Search | `find; locate; rg/grep -R; history` |
| Permissions | `chmod; chown; chgrp; umask; getfacl/setfacl concept; sudo -l` |
| Users | `id; whoami; groups; getent passwd/group; useradd/usermod (lab)` |
| Processes | `ps aux; top/htop; pgrep/pkill; kill; jobs/fg/bg` |
| Services | `systemctl status/start/stop/enable; journalctl -u` |
| Packages | `apt update/install/show/search; dpkg -l; pip list` |
| Networking | `ip a/r; ss -tulpn; ping; traceroute; dig; nslookup; curl -I/-v; ssh; scp; rsync` |
| Disk | `df -h; du; lsblk; mount; fdisk -l concept (lab only)` |
| Archives | `tar czf/xzf; gzip; zip/unzip; sha256sum` |
| Firewall | `ufw status/allow/deny/delete; nft concept` |
| Logs | `journalctl -f/-xe; /var/log; grep Failed/Accepted; last/lastb` |
| Editors | `nano; vim basics; diff; patch concept` |
| Scripting | `bash; variables; if/for/while; functions; set -euo pipefail (careful); shellcheck` |
| Git | `status; add; commit; diff; log; branch; restore (careful)` |
| Python | `python3; venv; pip; argparse; requests; pathlib; hashlib` |
| Security checks (lab) | `ss -tulpn; find world-writable; find SetUID; sudo -l; systemctl --failed` |

## High-value command details

### Listing and navigating

```bash
pwd
ls -la /etc/ssh
cd /var/log
du -sh . /var/log
find . -maxdepth 2 -type f -name '*.txt'
```

### Reading logs

```bash
tail -f /var/log/syslog
journalctl -xe
journalctl -u ssh --since "1 hour ago"
grep -E "Failed|Accepted" /var/log/auth.log | tail -n 50
```

### Processes/services

```bash
ps aux --sort=-%cpu | head
systemctl status nginx
systemctl list-timers
ss -tulpn
```

### Networking

```bash
ip addr
ip route
dig example.com MX
curl -I https://example.com
ssh user@host
```

### Permissions

```bash
ls -l secret.txt
chmod 600 secret.txt
chmod 755 script.sh
chown alice:devs file
sudo -l
```

### Text pipelines (security triage)

```bash
cat app.log | grep -i error | sort | uniq -c | sort -nr
awk -F: '{print $1}' /etc/passwd
grep -R "TODO" ./src --include="*.py"
find . -type f -name "*.log" -print0 | xargs -0 grep -l "Failed"
```

### Archives and integrity

```bash
tar -czf evidence.tar.gz lab/
tar -xzf evidence.tar.gz -C restore/
sha256sum evidence.tar.gz
```

### Firewall (UFW example)

```bash
sudo ufw status verbose
sudo ufw allow OpenSSH
sudo ufw deny 8080/tcp
```

## Defensive one-liners (lab)

```bash
# Recent failed SSH (Debian/Ubuntu may use /var/log/auth.log)
grep "Failed password" /var/log/auth.log | tail -n 20
# World-writable files in home labs
find /home -xdev -perm -o+w -type f 2>/dev/null
# SetUID binaries for review
find / -xdev -perm -4000 -type f 2>/dev/null
# Recently modified temp files
find /tmp -type f -mmin -60 -ls
```

## Study method

For every command learn: purpose, 3 common flags, one safe example, one security use, one mistake to avoid.
