# Linux Commands A–Z Master Table

| Command | Purpose |
|---|---|
| `pwd` | Print working directory |
| `ls` | List directory |
| `ls -la` | Long + hidden |
| `cd` | Change directory |
| `mkdir -p` | Create nested dirs |
| `touch` | Create empty file |
| `cp -r` | Copy recursively |
| `mv` | Move/rename |
| `rm -i` | Delete interactively |
| `cat` | Print file |
| `less` | Page file |
| `head/tail` | First/last lines |
| `tail -f` | Follow log |
| `grep` | Search text |
| `grep -R` | Recursive search |
| `find` | Find files by name/size/time |
| `locate` | Index lookup |
| `wc` | Count lines/words/bytes |
| `sort` | Sort lines |
| `uniq` | Unique lines |
| `cut` | Fields |
| `awk` | Field processing |
| `sed` | Stream editing |
| `tr` | Translate chars |
| `tee` | Split output to file+screen |
| `xargs` | Pass args to commands |
| `history` | Shell history |
| `chmod` | Permissions |
| `chown` | Ownership |
| `chgrp` | Group |
| `umask` | Default perms |
| `sudo -l` | Sudo rights |
| `id/whoami/groups` | Identity |
| `useradd/usermod` | Manage users (lab) |
| `passwd` | Password (lab) |
| `ps aux` | Processes |
| `top/htop` | Live processes |
| `kill` | Terminate PID |
| `systemctl status` | Service state |
| `journalctl` | Logs |
| `apt update/install` | Packages (Debian) |
| `dpkg -l` | Installed packages |
| `pip list` | Python packages |
| `ip a/r` | Interfaces/routes |
| `ss -tulpn` | Listening sockets |
| `ping` | Reachability |
| `traceroute` | Path |
| `dig` | DNS queries |
| `curl -I/-v` | HTTP headers/debug |
| `ssh/scp/rsync` | Remote access/transfer |
| `df -h` | Disk usage |
| `du -sh` | Dir size |
| `tar czf/xzf` | Archives |
| `gzip/zip` | Compression |
| `sha256sum` | Integrity hash |
| `ufw status` | Firewall |
| `crontab -l/e` | Scheduled jobs |
| `nano/vim` | Editors |
| `git status/diff/log` | Version control |
| `python3 -m venv` | Python env |
| `jq` | JSON processing |
| `openssl version/x509` | TLS/crypto inspection (read-only) |
| `tcpdump` | Packet capture (lab) |
| `wireshark/tshark` | Packet analysis |

## Study method

For each command: run `--help`, try a lab example, write one defensive use.
