# Linux

![Linux filesystem map](../assets/diagrams/linux-filesystem.svg)

Linux is central to servers, cloud, containers, security tools, and embedded systems. You do not need to become a kernel expert, but you should be comfortable with the terminal and system structure.

## Detailed day-by-day course

- [30-Day Linux Challenge](30-day-linux/README.md) — 30 daily lessons with commands, tasks, and security angles.

## Guides

1. [Linux basics and commands](linux-basics.md)
2. [Filesystem and permissions](filesystem-permissions.md)
3. [Users and groups](users-groups.md)
4. [Networking commands](networking-commands.md)
5. [Hardening checklist](hardening.md)
6. [Linux labs](labs.md)

## Core command categories

| Category | Examples |
|---|---|
| Navigation | `pwd`, `ls`, `cd`, `tree` |
| Files | `cp`, `mv`, `rm`, `mkdir`, `touch`, `ln` |
| Reading | `cat`, `less`, `head`, `tail`, `grep` |
| Search | `find`, `locate`, `which`, `grep -R` |
| Permissions | `chmod`, `chown`, `chgrp`, `umask` |
| Users | `useradd`, `usermod`, `passwd`, `id`, `groups` |
| Processes | `ps`, `top`, `htop`, `kill`, `systemctl` |
| Network | `ip`, `ss`, `ping`, `dig`, `curl`, `ssh` |
| Logs | `journalctl`, `/var/log`, `tail -f` |
| Packages | `apt`, `dnf`, `pacman`, `snap`, `flatpak` |

## Safe practice

- Use a VM snapshot before risky changes.
- Do not run unknown scripts with `sudo`.
- Practice on a local lab user before changing production servers.
- Read command help with `man <command>` or `<command> --help`.

## Related

- [Networking](../networking/README.md)
- [Security operations](../fundamentals/security-operations.md)
- [Home lab](../labs/home-lab.md)
