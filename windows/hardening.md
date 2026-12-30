# Windows Hardening Basics

## Endpoint baseline

- [ ] Install Windows and driver updates.
- [ ] Enable Microsoft Defender or another supported endpoint protection.
- [ ] Enable firewall profiles.
- [ ] Enable BitLocker on laptops and sensitive endpoints.
- [ ] Use standard user accounts for daily work.
- [ ] Require MFA for cloud and remote access.
- [ ] Disable or restrict RDP unless needed.
- [ ] Set a screen lock and short idle timeout.
- [ ] Review installed software and remove unused apps.

## Account security

- Rename or disable the built-in Administrator account where appropriate.
- Do not share local administrator passwords.
- Use LAPS or a password manager for local admin credentials.
- Review local Administrators and Remote Desktop Users.
- Remove stale users and old profiles.

## Network and remote access

- Do not expose RDP `3389` directly to the internet.
- Use VPN, gateway, or zero-trust access for remote administration.
- Restrict SMB and WinRM exposure.
- Use network segmentation for servers and workstations.

## Logging and auditing

Enable or review:

- Logon auditing.
- Process creation auditing.
- PowerShell script-block logging.
- Security log size and retention.
- Central log collection for enterprise environments.

## Browser and user protection

- Keep browsers updated.
- Use a password manager.
- Be cautious with macros, downloaded ISOs, and archive files.
- Show file extensions to reduce deceptive filenames.
- Do not bypass SmartScreen or antivirus warnings without verification.

## Backup and recovery

- Back up important files.
- Test restores.
- Keep one offline or immutable copy.
- Protect backup credentials separately from production.

## Verification

```powershell
Get-MpComputerStatus
Get-NetFirewallProfile
Get-LocalGroupMember Administrators
Get-HotFix | Sort-Object InstalledOn -Descending | Select-Object -First 10
```

## Caution

Hardening can break legacy applications. Test GPO, firewall, and service changes in a lab before broad deployment.
