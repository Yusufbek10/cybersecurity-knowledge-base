# PowerShell Scripting for Defense and Labs

## Structure

```powershell
[CmdletBinding(SupportsShouldProcess=$true)]
param(
  [string]$Path = '.\lab',
  [switch]$Json
)
$ErrorActionPreference = 'Stop'
```

## Pipelines

```powershell
Get-ChildItem $Path -Recurse -File |
  Sort-Object Length -Descending |
  Select-Object -First 10 FullName, Length
```

## Functions

```powershell
function Write-Log([string]$Message) {
  "[{0}] {1}" -f (Get-Date -Format 'HH:mm:ss'), $Message
}
```

## Inventory script pattern

```powershell
$items = Get-Process | Select-Object Name, Id, CPU
$items | Export-Csv processes.csv -NoTypeInformation
$items | ConvertTo-Json | Set-Content processes.json
```

## Error handling

```powershell
try {
  Get-Item $Path -ErrorAction Stop
} catch {
  Write-Warning $_.Exception.Message
}
```

## Safety

- Use `-WhatIf` with `SupportsShouldProcess`.
- Read scripts before running as Administrator.
- Prefer CIM cmdlets (`Get-CimInstance`) over legacy `Get-WmiObject`.
- Do not download and execute remote scripts blindly.
- Check execution policy and signing requirements in your org.

## Lab projects

1. Export running processes/services to CSV.
2. Find largest files in a lab folder.
3. List local administrators.
4. Summarize failed logons from Security events.
5. Hash evidence files.
