# Day 06 — Permissions II and Special Bits

## Goal

SetUID/SetGID/sticky, ACL intro, sudo basics.

## Commands to master

| Command | Meaning |
|---|---|
| `find / -perm -4000 -type f 2>/dev/null` | Find SetUID binaries |
| `ls -ld /tmp` | Sticky bit on /tmp |
| `sudo -l` | Allowed sudo commands |
| `getfacl file` | ACLs if installed |
| `chmod g+s dir` | SetGID directory |

## Try it

```bash
find / -perm -4000 -type f 2>/dev/null
ls -ld /tmp
sudo -l
getfacl file
chmod g+s dir
```

Type the commands in your VM. Change values (paths, usernames, file names) so you understand them instead of copying blindly.

## Practice tasks

1. Find SetUID binaries in your VM and research each.
2. Check /tmp permissions.
3. List your sudo rights.

## Security angle

Unexpected SetUID binaries are a classic privilege-escalation surface.

## Checkpoint

Before moving on, you should be able to explain this day's commands without looking, run them from memory, and describe one mistake to avoid.

## Lab note prompt

Write 5–10 lines: What did you run? What surprised you? What would you check next in an incident?

## References

- External arsenal ideas: see [`../../arsenal/README.md`](../../arsenal/README.md).
- Related Linux guides: [`../linux-basics.md`](../linux-basics.md), [`../filesystem-permissions.md`](../filesystem-permissions.md), [`../networking-commands.md`](../networking-commands.md).
