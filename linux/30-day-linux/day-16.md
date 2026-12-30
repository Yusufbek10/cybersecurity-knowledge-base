# Day 16 — Firewall with UFW/nftables Intro

## Goal

Zone concept, default deny, allow SSH, status, logging.

## Commands to master

| Command | Meaning |
|---|---|
| `sudo ufw status verbose` | Firewall status |
| `sudo ufw default deny incoming` | Default deny |
| `sudo ufw allow OpenSSH` | Allow SSH |
| `sudo ufw allow 8080/tcp` | Allow lab port |
| `sudo ufw enable` | Enable |
| `sudo ufw delete allow 8080/tcp` | Remove rule |

## Try it

```bash
sudo ufw status verbose
sudo ufw default deny incoming
sudo ufw allow OpenSSH
sudo ufw allow 8080/tcp
sudo ufw enable
sudo ufw delete allow 8080/tcp
```

Type the commands in your VM. Change values (paths, usernames, file names) so you understand them instead of copying blindly.

## Practice tasks

1. In VM snapshot, enable UFW.
2. Allow SSH before enabling.
3. Test a lab port open/closed.

## Security angle

Firewalls enforce least exposure.

## Checkpoint

Before moving on, you should be able to explain this day's commands without looking, run them from memory, and describe one mistake to avoid.

## Lab note prompt

Write 5–10 lines: What did you run? What surprised you? What would you check next in an incident?

## References

- External arsenal ideas: see [`../../arsenal/README.md`](../../arsenal/README.md).
- Related Linux guides: [`../linux-basics.md`](../linux-basics.md), [`../filesystem-permissions.md`](../filesystem-permissions.md), [`../networking-commands.md`](../networking-commands.md).
