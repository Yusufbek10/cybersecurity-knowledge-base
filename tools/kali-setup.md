# Kali Linux Setup and Safety

Kali is a security-focused distribution with many preinstalled tools. It is not required to learn security, and it should not be your only daily operating system.

## Recommended setup

1. Install Kali in a VM.
2. Allocate enough RAM/CPU for your host.
3. Use NAT for internet or host-only for isolated labs.
4. Take a clean snapshot after installation.
5. Update before installing new tools:

```bash
sudo apt update && sudo apt full-upgrade
```

## Safety rules

- Do not expose Kali services to untrusted networks.
- Do not run every tool as root unless required.
- Do not test public targets without scope.
- Keep tool output organized by target/lab.
- Restore snapshots after risky experiments.

## Useful categories

- Information gathering.
- Vulnerability analysis.
- Web application analysis.
- Password attacks — only in authorized labs.
- Wireless attacks — only on networks you own.
- Forensics and reporting.

## Alternatives

You can install security tools on Ubuntu or use separate VMs for:

- Kali attacker lab.
- Windows endpoint/AD lab.
- Vulnerable web app lab.
- Blue-team monitoring lab.

This separation makes networking and logging easier to understand.
