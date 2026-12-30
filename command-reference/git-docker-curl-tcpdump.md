# Git, Docker, curl, and tcpdump Master Tables

## Git

| Command | Purpose |
|---|---|
| `git status` | Working tree state |
| `git add .` | Stage changes |
| `git commit -m "msg"` | Save snapshot |
| `git diff` | Unstaged changes |
| `git diff --cached` | Staged changes |
| `git log --oneline` | History |
| `git branch` | List branches |
| `git checkout <branch>` / `git switch` | Switch branch |
| `git restore <file>` | Discard file changes (careful) |
| `git remote -v` | Remotes |

## Docker (lab)

| Command | Purpose |
|---|---|
| `docker ps` | Running containers |
| `docker images` | Images |
| `docker logs <id>` | Container logs |
| `docker exec -it <id> bash` | Shell in lab container |
| `docker inspect <id>` | Config/networks |
| `docker stop <id>` | Stop lab container |
| `docker system df` | Disk usage |

Bind lab apps to `127.0.0.1` when possible.

## curl

| Flag | Purpose |
|---|---|
| `curl -I URL` | Headers only |
| `curl -v URL` | Verbose |
| `curl -s URL` | Silent body |
| `curl -H "X: Y" URL` | Custom header |
| `curl -d "a=1" URL` | POST data |
| `curl -b cookie.txt URL` | Send cookies |
| `curl -c jar.txt URL` | Save cookies |
| `curl -o file URL` | Download to file |
| `curl -k URL` | Ignore TLS verify (lab only) |

## tcpdump (lab interface only)

| Expression | Meaning |
|---|---|
| `tcpdump -i eth0` | Interface eth0 (adjust) |
| `tcpdump port 53` | DNS traffic |
| `tcpdump host 127.0.0.1` | Host traffic |
| `tcpdump -A port 80` | ASCII payload (lab HTTP) |
| `tcpdump -w lab.pcap` | Save capture |
| `tshark -r lab.pcap` | Read capture in terminal |

## tshark/Wireshark filters

- `dns`, `http`, `tls`, `tcp.port == 443`, `ip.addr == 192.168.56.10` (example lab IP), `tcp.flags.syn == 1`.
