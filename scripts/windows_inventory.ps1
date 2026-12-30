# Read-only Windows lab inventory. Run in PowerShell (VM snapshot first).
$ErrorActionPreference = 'SilentlyContinue'
$out = ".\windows-inventory"
New-Item -ItemType Directory -Force $out | Out-Null
Get-Process | Select-Object Name, Id, CPU, Path | Export-Csv "$out\processes.csv" -NoTypeInformation
Get-Service | Select-Object Name, DisplayName, Status, StartType | Export-Csv "$out\services.csv" -NoTypeInformation
Get-LocalUser | Select-Object Name, Enabled, LastLogon | Export-Csv "$out\users.csv" -NoTypeInformation
Get-NetTCPConnection -State Listen | Select-Object LocalAddress, LocalPort, OwningProcess | Export-Csv "$out\listening.csv" -NoTypeInformation
Get-HotFix | Sort-Object InstalledOn -Descending | Select-Object -First 20 | Export-Csv "$out\hotfixes.csv" -NoTypeInformation
Write-Output "Inventory written to $out"
