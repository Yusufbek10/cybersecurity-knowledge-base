# Essential Tools

## Everyday fundamentals

- **Terminal/shell:** Bash, PowerShell, Windows Terminal.
- **Text editor/IDE:** VS Code, Vim, Notepad++.
- **Version control:** Git and GitHub.
- **Notes:** Markdown notes, Obsidian, VS Code, or any local folder.
- **Password manager:** Bitwarden, KeePass, 1Password, or similar.

## Networking

- [Wireshark](https://www.wireshark.org/): packet analysis.
- [Nmap](https://nmap.org/): authorized host/service discovery.
- `curl`: HTTP requests and debugging.
- `dig`/`nslookup`: DNS.
- [CyberChef](https://gchq.github.io/CyberChef/): encoding and data conversion.

## Web testing

- [Burp Suite Community](https://portswigger.net/burp/communitydownload).
- [OWASP ZAP](https://www.zaproxy.org/).
- [SQLMap](https://sqlmap.org/) for authorized SQL-injection labs and assessments — see the [local SQLMap guide](sqlmap/README.md).
- Browser DevTools.
- [SecLists](https://github.com/danielmiessler/SecLists) wordlists.

## Defensive / blue team

- [Sysinternals Suite](https://learn.microsoft.com/sysinternals/): Windows diagnostics.
- [Wireshark](https://www.wireshark.org/): network troubleshooting.
- [Sigma](https://github.com/SigmaHQ/sigma): detection-rule format.
- [Wazuh](https://github.com/wazuh/wazuh): open-source security monitoring.
- [Velociraptor](https://github.com/Velocidex/velociraptor): endpoint visibility/DFIR.

## Code and secret scanning

- [Gitleaks](https://github.com/gitleaks/gitleaks): detect hard-coded secrets.
- [TruffleHog](https://github.com/trufflesecurity/trufflehog): credential/secret discovery.
- [Trivy](https://github.com/aquasecurity/trivy): dependencies, containers, IaC misconfigurations.

Use scanning tools on repositories and systems you own or are authorized to assess.

## Analysis

- [Ghidra](https://ghidra-sre.org/): reverse engineering.
- [Detect It Easy](https://github.com/horsicq/DIE-engine): file type/compiler identification.
- [VirusTotal](https://www.virustotal.com/): public file/URL reputation; do not upload confidential files.

## Recommended learning order

1. `curl`, `dig`, `ssh`, `grep`, `jq`.
2. Wireshark.
3. Nmap in a lab.
4. Burp/ZAP with Juice Shop.
5. One defensive tool such as Sysinternals or Wazuh.
6. Specialized tools after choosing a path.
