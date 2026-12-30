# PowerShell Security Basics

PowerShell is both an administration tool and a common attack surface. Defenders need to understand normal usage and logging.

## Basic commands

```powershell
Get-Command *service*
Get-Help Get-Service
Get-Process | Sort-Object CPU -Descending | Select-Object -First 10
Get-NetTCPConnection -State Listen
```

## Execution policy

Execution policy is a safety feature, **not a security boundary**. It helps prevent accidental script execution but does not stop an attacker who can run commands or bypass the policy in a controlled process.

Common policies include:

- `Restricted`
- `RemoteSigned`
- `AllSigned`
- `Bypass`

Do not set `Bypass` globally unless you understand the risk.

## Logging

Useful logging mechanisms:

- Script block logging records blocks of PowerShell code.
- Module logging records pipeline execution.
- Transcription can save a record of a session.
- Event IDs 4103/4104 are commonly used for PowerShell module/script-block logging.

## Suspicious patterns to understand defensively

Defenders may investigate:

- Encoded commands (`-EncodedCommand`).
- Download cradles using `Invoke-WebRequest`, `curl`, or `wget`.
- Calls to `Invoke-Expression`.
- Disabling logging or Defender.
- Credential access attempts.
- Base64 or compressed payloads.
- Scripts launched from Temp or AppData.

These patterns are not automatically malicious; administrators and installers may use them. Context matters.

## Safe script review

Before running a script:

1. Read the full script.
2. Check network calls and downloaded files.
3. Look for file deletion, registry changes, user creation, or scheduled tasks.
4. Run in a VM or with least privilege.
5. Prefer signed or official scripts.

## Useful read-only commands

```powershell
Get-ExecutionPolicy -List
Get-MpComputerStatus
Get-WinEvent -LogName Security -MaxEvents 20
Get-ScheduledTask | Where-Object State -eq Ready
```

## Lab

Run a harmless script that creates a file and writes output. Review how it appears in logs if script-block logging is enabled. Then compare it with a simple encoded command created from harmless text.
