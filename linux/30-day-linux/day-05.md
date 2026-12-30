# Day 05 — Permissions I

## Goal

rwx model, numeric permissions, ownership, umask.

## Commands to master

| Command | Meaning |
|---|---|
| `ls -l` | Permission strings |
| `chmod 600 secret.txt` | Owner only |
| `chmod 755 script.sh` | Executable |
| `chmod u+x script.sh` | Add user execute |
| `chown user:group file` | Change owner/group |
| `umask` | Default mask |
| `stat -c '%a %n' file` | Numeric mode |

## Try it

```bash
ls -l
chmod 600 secret.txt
chmod 755 script.sh
chmod u+x script.sh
chown user:group file
umask
stat -c '%a %n' file
```

Type the commands in your VM. Change values (paths, usernames, file names) so you understand them instead of copying blindly.

## Practice tasks

1. Create files with 600/644/755 and explain each.
2. Test access as a second user.
3. Explain why SSH private keys are 600.

## Security angle

Permission mistakes expose secrets and enable privilege escalation.

## Checkpoint

Before moving on, you should be able to explain this day's commands without looking, run them from memory, and describe one mistake to avoid.

## Lab note prompt

Write 5–10 lines: What did you run? What surprised you? What would you check next in an incident?

## References

- External arsenal ideas: see [`../../arsenal/README.md`](../../arsenal/README.md).
- Related Linux guides: [`../linux-basics.md`](../linux-basics.md), [`../filesystem-permissions.md`](../filesystem-permissions.md), [`../networking-commands.md`](../networking-commands.md).
