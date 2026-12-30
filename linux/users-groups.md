# Linux Users and Groups

## Inspect identity

```bash
whoami
id
groups
```

`id` shows UID, GID, and group memberships.

## User management

```bash
sudo useradd -m -s /bin/bash alice
sudo passwd alice
sudo usermod -aG sudo alice
sudo usermod -aG docker alice
sudo userdel -r alice
```

- `-m` creates the home directory.
- `-s` sets the shell.
- `-aG` appends a group; without `-a`, `usermod -G` can replace groups.

## Group management

```bash
sudo groupadd devs
sudo gpasswd -a alice devs
getent group devs
```

## Password and account policy

On many systems, policy is configured through PAM or distribution-specific tools. Security basics:

- Lock unused accounts.
- Remove default accounts that are not needed.
- Use strong passwords or SSH keys.
- Disable root SSH login.
- Review accounts with UID 0.

Find UID 0 accounts:

```bash
awk -F: '$3 == 0 {print}' /etc/passwd
```

## SSH key authentication

On your workstation:

```bash
ssh-keygen -t ed25519
ssh-copy-id alice@server
```

On the server, key material is usually in:

```text
/home/alice/.ssh/authorized_keys
```

Recommended permissions:

```bash
chmod 700 ~/.ssh
chmod 600 ~/.ssh/authorized_keys
```

## Logs to review

```bash
journalctl -u ssh
grep "Failed password" /var/log/auth.log
last
lastb
```

## Least privilege

- Use personal accounts, not shared `root`.
- Grant `sudo` only when needed.
- Use service accounts for applications.
- Remove users from groups when their role changes.
- Audit SSH keys and scheduled jobs periodically.
