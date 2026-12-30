# Day 10 — Passwords, SSH and Keys

## Goal

SSH login, key generation, authorized_keys, sshd basics.

## Commands to master

| Command | Meaning |
|---|---|
| `ssh-keygen -t ed25519` | Generate key |
| `ssh-copy-id user@host` | Install public key |
| `ssh user@host` | Login |
| `chmod 700 ~/.ssh` | SSH dir mode |
| `chmod 600 ~/.ssh/authorized_keys` | Key file mode |
| `sudo sshd -t` | Test SSH config (path varies) |
| `journalctl -u ssh -n 50` | SSH logs |

## Try it

```bash
ssh-keygen -t ed25519
ssh-copy-id user@host
ssh user@host
chmod 700 ~/.ssh
chmod 600 ~/.ssh/authorized_keys
sudo sshd -t
journalctl -u ssh -n 50
```

Type the commands in your VM. Change values (paths, usernames, file names) so you understand them instead of copying blindly.

## Practice tasks

1. Generate a keypair in VM.
2. Add public key for a lab user.
3. Log in without password.
4. Review failed/successful SSH logs.

## Security angle

Key-based SSH removes password brute-force risk.

## Checkpoint

Before moving on, you should be able to explain this day's commands without looking, run them from memory, and describe one mistake to avoid.

## Lab note prompt

Write 5–10 lines: What did you run? What surprised you? What would you check next in an incident?

## References

- External arsenal ideas: see [`../../arsenal/README.md`](../../arsenal/README.md).
- Related Linux guides: [`../linux-basics.md`](../linux-basics.md), [`../filesystem-permissions.md`](../filesystem-permissions.md), [`../networking-commands.md`](../networking-commands.md).
