# Windows Security

![Windows and Active Directory basics](../assets/diagrams/windows-ad.svg)

Windows is common in homes, offices, enterprise networks, and cloud environments. Security work often involves PowerShell, Event Viewer, Active Directory, Group Policy, and endpoint telemetry.

## Detailed day-by-day course

- [30-Day Windows Challenge](30-day-windows/README.md) — CMD, PowerShell, AD, logs, hardening, and scripting by day.

## Guides

1. [Windows basics](windows-basics.md)
2. [PowerShell security](powershell-security.md)
3. [Active Directory basics](active-directory.md)
4. [Windows hardening](hardening.md)
5. [Logging and forensics basics](forensics-basics.md)
6. [Windows labs](labs.md)

## Core tools

- Windows Terminal and PowerShell.
- Event Viewer (`eventvwr.msc`).
- Services (`services.msc`).
- Computer Management (`compmgmt.msc`).
- Local Group Policy Editor (`gpedit.msc`).
- Registry Editor (`regedit.exe`) — use carefully.
- Sysinternals tools such as Process Explorer, Autoruns, and TCPView.
- Windows Security / Microsoft Defender.

## Safety

- Do not run unknown `.ps1`, `.bat`, or `.exe` files as Administrator.
- Test Group Policy and registry changes in a VM first.
- Keep BitLocker recovery keys in a safe place.
- Do not disable security controls on a production machine without approval.

## Related

- [Networking](../networking/README.md)
- [Security operations](../fundamentals/security-operations.md)
- [Home lab](../labs/home-lab.md)
