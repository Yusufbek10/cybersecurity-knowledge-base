# Day 23 — Web Server Basics (Nginx/Apache)

## Goal

sites, virtual hosts, logs, TLS concept, curl testing.

## Commands to master

| Command | Meaning |
|---|---|
| `nginx -t` | Test config |
| `systemctl status nginx` | Service |
| `tail -f /var/log/nginx/access.log` | Access log |
| `curl -I http://127.0.0.1` | Headers |
| `openssl s_client -connect host:443` | TLS check (lab) |

## Try it

```bash
nginx -t
systemctl status nginx
tail -f /var/log/nginx/access.log
curl -I http://127.0.0.1
openssl s_client -connect host:443
```

Type the commands in your VM. Change values (paths, usernames, file names) so you understand them instead of copying blindly.

## Practice tasks

1. Serve a lab page locally.
2. View access/error logs.
3. Add a security header in lab config.

## Security angle

Web servers are the most exposed Linux service.

## Checkpoint

Before moving on, you should be able to explain this day's commands without looking, run them from memory, and describe one mistake to avoid.

## Lab note prompt

Write 5–10 lines: What did you run? What surprised you? What would you check next in an incident?

## References

- External arsenal ideas: see [`../../arsenal/README.md`](../../arsenal/README.md).
- Related Linux guides: [`../linux-basics.md`](../linux-basics.md), [`../filesystem-permissions.md`](../filesystem-permissions.md), [`../networking-commands.md`](../networking-commands.md).
