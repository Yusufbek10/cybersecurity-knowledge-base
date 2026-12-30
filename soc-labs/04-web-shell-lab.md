# SOC Lab: Web Shell (Detection Focus)

Lab web app shows an uploaded PHP file executing commands.

## Investigate

Upload logs, file hashes, web access logs, process tree, outbound connections.

## Contain

Remove file (preserve copy/hash), patch uploadvalidation, rotate creds, rebuild if needed.

## Fix

Allowlist uploads, store outside webroot, random names, scan, least privilege.
