# Linux Hardening Checklist

Hardening should be based on the system's role. A public web server has different needs from a local lab VM.

## Account and access

- [ ] Use a non-root personal account.
- [ ] Use SSH keys; disable password SSH when practical.
- [ ] Disable direct root SSH login.
- [ ] Remove or lock unused accounts.
- [ ] Review `sudo` membership and commands.
- [ ] Enforce strong passwords and MFA where supported.

## SSH configuration

Common `/etc/ssh/sshd_config` goals:

```text
PermitRootLogin no
PasswordAuthentication no
PubkeyAuthentication yes
```

Restart SSH after changes and keep an existing session open while testing a new one.

## System updates

```bash
sudo apt update && sudo apt upgrade
```

Use automatic security updates where appropriate, but test critical servers.

## Firewall and exposure

- [ ] Enable a host firewall.
- [ ] Allow only required ports.
- [ ] Do not expose databases, debug ports, or admin panels to the internet.
- [ ] Review `ss -tulpn` after installing services.

## Logging and monitoring

- [ ] Ensure systemd journal or syslog is working.
- [ ] Review SSH and `sudo` logs.
- [ ] Forward logs to a central system for production.
- [ ] Set up alerts for repeated failed logins if appropriate.

## Files and services

- [ ] Remove unnecessary packages and services.
- [ ] Protect sensitive files with `600`/`700` permissions.
- [ ] Audit cron jobs and systemd timers.
- [ ] Verify backup jobs and test restores.
- [ ] Use full-disk encryption for laptops.

## Container/cloud notes

- Containers are not a security boundary by themselves.
- Do not mount the Docker socket into untrusted containers.
- Run containers as non-root where possible.
- Use pinned image digests and scan dependencies.
- Review cloud security groups and IAM separately.

## Verification commands

```bash
ss -tulpn
sudo ufw status
sudo -l
find /home -perm -o+w -type f 2>/dev/null
journalctl -u ssh --since "1 hour ago"
```

## Important caution

Do not apply hardening guides blindly. A rule that improves security can lock you out or break an application. Test in a VM first and keep console access available.
