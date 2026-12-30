# Lab Scripts

Runnable, defensive/audit scripts for your own labs. Read every script before running it. Most default to dry/read-only behavior.

## Python

- [log_analyzer.py](python/log_analyzer.py) — parse synthetic/lab auth logs, count failures by user/IP.
- [file_hasher.py](python/file_hasher.py) — SHA-256 manifest for a lab folder.
- [header_checker.py](python/header_checker.py) — check security headers on a lab URL (default localhost).
- [nmap_xml_parser.py](python/nmap_xml_parser.py) — parse Nmap XML *you generated in a lab* into a table.

## Bash (Linux VM)

- [linux_audit.sh](linux_audit.sh) — read-only inventory: OS, users, listening ports, failed services, disk.

## PowerShell (Windows VM)

- [windows_inventory.ps1](windows_inventory.ps1) — export processes/services/users/ports inventory to CSV.

## Safety

- Default targets are localhost/lab files.
- No credentials are hard-coded.
- Review output before sharing; logs may contain sensitive lab data.

## Datasets to practice on

See [`../labs-data/README.md`](../labs-data/README.md).
