# Day 09 — Users and Groups

## Goal

Accounts, UID/GID, /etc/passwd, /etc/shadow concept, sudoers.

## Commands to master

| Command | Meaning |
|---|---|
| `id` | Identity/groups |
| `users` | Logged-in users |
| `who` | Session info |
| `getent passwd` | Account database |
| `getent group sudo` | Group members |
| `(cat /etc/passwd)` | Read account list |

## Try it

```bash
id
users
who
getent passwd
getent group sudo
(cat /etc/passwd)
```

Type the commands in your VM. Change values (paths, usernames, file names) so you understand them instead of copying blindly.

## Practice tasks

1. List UID 0 accounts carefully.
2. Create a lab user if VM allows.
3. Explain difference between user/group permissions.

## Security angle

Account auditing prevents stale/rogs access.

## Checkpoint

Before moving on, you should be able to explain this day's commands without looking, run them from memory, and describe one mistake to avoid.

## Lab note prompt

Write 5–10 lines: What did you run? What surprised you? What would you check next in an incident?

## References

- External arsenal ideas: see [`../../arsenal/README.md`](../../arsenal/README.md).
- Related Linux guides: [`../linux-basics.md`](../linux-basics.md), [`../filesystem-permissions.md`](../filesystem-permissions.md), [`../networking-commands.md`](../networking-commands.md).
