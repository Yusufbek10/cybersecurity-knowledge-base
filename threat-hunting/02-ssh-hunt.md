# Hunt: SSH Brute Force

Count failures, successes after failures, new IPs/users/keys.

## Lab tasks

1. Synthetic log exercise below.

## Data needed

Relevant logs with synchronized timestamps: auth, process, network, web, DNS, cloud audit.

## Output

Timeline + affected accounts/hosts + containment steps + detection idea.


### Synthetic log exercise

```text
Jan 01 00:01:00 lab sshd[101]: Failed password for admin from 203.0.113.9 port 51001 ssh2
Jan 01 00:01:20 lab sshd[102]: Failed password for admin from 203.0.113.9 port 51002 ssh2
Jan 01 00:03:00 lab sshd[103]: Accepted publickey for alice from 198.51.100.20 port 52000 ssh2
Jan 01 00:05:00 lab sudo: alice : COMMAND=/usr/bin/systemctl status ssh
```

Tasks: count failures by user/IP, identify success-after-failures risk, list follow-up checks.
