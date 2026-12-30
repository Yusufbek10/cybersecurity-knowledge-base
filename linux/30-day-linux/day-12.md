# Day 12 — Packages and Software

## Goal

apt/dnf, repos, dpkg/rpm concept, snap/flatpak, updating.

## Commands to master

| Command | Meaning |
|---|---|
| `apt update` | Refresh package lists |
| `apt search nmap` | Search packages |
| `apt show nmap` | Package info |
| `apt install -y jq` | Install package |
| `dpkg -l | grep nginx` | Installed packages (Debian) |
| `which jq` | Locate binary |
| `pip --version` | Python packages |

## Try it

```bash
apt update
apt search nmap
apt show nmap
apt install -y jq
dpkg -l | grep nginx
which jq
pip --version
```

Type the commands in your VM. Change values (paths, usernames, file names) so you understand them instead of copying blindly.

## Practice tasks

1. Install `jq` in VM.
2. Show package details.
3. Remove a test package.

## Security angle

Outdated packages are vulnerabilities; know your inventory.

## Checkpoint

Before moving on, you should be able to explain this day's commands without looking, run them from memory, and describe one mistake to avoid.

## Lab note prompt

Write 5–10 lines: What did you run? What surprised you? What would you check next in an incident?

## References

- External arsenal ideas: see [`../../arsenal/README.md`](../../arsenal/README.md).
- Related Linux guides: [`../linux-basics.md`](../linux-basics.md), [`../filesystem-permissions.md`](../filesystem-permissions.md), [`../networking-commands.md`](../networking-commands.md).
