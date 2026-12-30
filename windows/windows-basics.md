# Windows Basics

## Editions and interfaces

- Windows Home/Pro are common on endpoints.
- Windows Server includes server roles such as Active Directory Domain Services, DNS, DHCP, and file services.
- Windows can be managed through GUI tools, PowerShell, CIM/WMI, Group Policy, MDM, and cloud management.

## Important locations

| Location | Purpose |
|---|---|
| `C:\Windows\System32` | Core system binaries |
| `C:\Program Files` | 64-bit applications |
| `C:\Program Files (x86)` | 32-bit applications |
| `C:\ProgramData` | Machine-wide application data |
| `C:\Users\<user>` | User profile and AppData |
| `C:\Windows\Logs` | Windows component logs |
| `C:\Windows\System32\winevt\Logs` | Event log files |

## PowerShell vs Command Prompt

PowerShell works with objects and is the modern administration interface. Command Prompt remains useful for simple commands.

Examples:

```powershell
Get-Process
Get-Service
Get-ChildItem
Get-EventLog -LogName Security -Newest 20
```

## Services

A service is a background process. Inspect with:

```powershell
Get-Service
Get-Service WinRM
```

Use `services.msc` for a graphical view. Disable a service only after understanding what depends on it.

## Registry

The registry stores system and application configuration. Important roots:

- `HKLM`: machine-wide settings.
- `HKCU`: current user settings.

Back up a key before modifying it. Malware often uses registry run keys for persistence, but legitimate software also uses them.

## Users and groups

View local users:

```powershell
Get-LocalUser
Get-LocalGroup
Get-LocalGroupMember Administrators
```

Common groups:

- Administrators.
- Users.
- Remote Desktop Users.
- Backup Operators.

## Updates and security

- Keep Windows Update enabled.
- Review optional updates and driver updates carefully.
- Verify Defender signatures and quick/full scan status.
- Use BitLocker on laptops and sensitive workstations.

## Practice tasks

1. Open Event Viewer and locate Security, System, and Application logs.
2. List running services and their status.
3. List local administrators.
4. Inspect startup applications in Task Manager or Autoruns.
5. Check Windows Update and Defender status.
