# Bug Bounty Tools

Tools assist testing; they do not replace understanding.

## Proxy and web testing

- [Burp Suite Community](https://portswigger.net/burp/communitydownload)
- [OWASP ZAP](https://www.zaproxy.org/)
- Browser DevTools.
- [Caido](https://caido.io/) where licensing and platform support fit.

## Recon and discovery

- `curl`, `jq`, `dig`, `openssl`.
- [Nmap](https://nmap.org/) for authorized network discovery.
- [SecLists](https://github.com/danielmiessler/SecLists) for wordlists.
- [httpx](https://github.com/projectdiscovery/httpx), [subfinder](https://github.com/projectdiscovery/subfinder), [ffuf](https://github.com/ffuf/ffuf) if allowed.

## Analysis utilities

- [CyberChef](https://gchq.github.io/CyberChef/)
- [jq](https://jqlang.github.io/jq/)
- [Wireshark](https://www.wireshark.org/)
- [VirusTotal](https://www.virustotal.com/) for public file/URL reputation.

## Safety

- Do not run every tool with default aggressive settings.
- Keep tool output and reports organized.
- Verify findings manually.
- Do not use cracked Burp/Pro versions or unknown tool installers.

For a broader tool catalog, see [`../tools/essential-tools.md`](../tools/essential-tools.md).
