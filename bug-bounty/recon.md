# Reconnaissance

Reconnaissance maps the attack surface. Start passive, then move to active techniques only when allowed.

For a deeper structured reference, see the [Enumeration track](../enumeration/README.md), including [passive OSINT](../enumeration/passive-osint.md), [DNS enumeration](../enumeration/dns-enumeration.md), [web enumeration](../enumeration/web-enumeration.md), and the [enumeration checklist](../enumeration/checklist.md).

## Passive recon

- Read the program scope and security policy.
- Review the organization's main website and documentation.
- Search public code repositories for accidental secrets only as allowed by policy.
- Review certificate transparency data.
- Use search engines and the Wayback Machine.
- Identify domains, brands, acquisitions, and product names.
- Review public JavaScript files for API routes and feature flags.

## Active recon within scope

- DNS resolution and subdomain enumeration.
- HTTP service discovery.
- Technology fingerprinting.
- Directory/route discovery with low rates.
- Port scanning only if IP ranges are in scope and scanning is allowed.

## Mapping a web application

1. Browse the app normally.
2. Use the proxy history to list hosts and endpoints.
3. Create an endpoint inventory: method, path, auth, parameters, role.
4. Note API versions and old routes.
5. Identify file upload, URL fetch, webhook, export, import, and admin features.

## Useful categories of tools

- DNS/CT: `crt.sh`, `dnsx`, `subfinder`, `amass`.
- HTTP: `httpx`, `curl`, Burp/ZAP.
- Content discovery: `ffuf`, `feroxbuster`, `dirsearch`.
- JavaScript analysis: browser DevTools, `LinkFinder`-style tools, source maps.
- OSINT: Shodan, Censys, VirusTotal, Wayback.

Use only tools allowed by the program. Do not run aggressive scans by default.

## Recon notes template

```text
Target:
Scope date:
In-scope roots:
Out-of-scope notes:
Domains/hosts:
Services:
Accounts/roles:
Key features:
Interesting endpoints:
Questions/hypotheses:
```

## What not to do

- Do not enumerate or attack assets outside scope.
- Do not run massive wordlists against production.
- Do not treat every discovered subdomain as vulnerable.
- Do not collect personal data from public sources beyond what is needed.
