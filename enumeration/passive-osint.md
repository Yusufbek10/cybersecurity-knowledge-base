# Passive and OSINT Enumeration

Passive enumeration collects publicly available information without sending traffic to the target's systems.

## Information categories

### Organization

- Legal company name and brands.
- Acquisitions and subsidiaries.
- Domains and ASNs.
- Office locations and regions.
- Public documentation and support portals.
- Job postings revealing technology.

### Technical assets

- Domains and subdomains.
- IP ranges and cloud ranges.
- Certificate transparency records.
- DNS history.
- Public code repositories.
- Package names and container images.
- Exposed documentation or status pages.

### People

- Names, roles, usernames, and public profiles.
- Email format patterns.
- Conference talks and blog posts.
- Public code commits.
- Social-media posts about projects or incidents.

## Passive sources

- Certificate transparency: `crt.sh`, Censys, Google Certificate Transparency.
- DNS data: DNSDumpster, SecurityTrails, ViewDNS, historical DNS.
- ASN/IP: ARIN/RIPE/APNIC, BGP/Toolkit, Hurricane Electric.
- Search engines: Google, Bing, DuckDuckGo, Yandex where appropriate.
- Code: GitHub, GitLab, Bitbucket, package registries.
- Archives: Wayback Machine, archive.today.
- Threat intel: Shodan, Censys, VirusTotal, GreyNoise.
- OSINT frameworks: SpiderFoot, Recon-ng, theHarvester, Maltego.

## Safe workflow

1. Start with the program scope and record allowed roots.
2. Build an organization/brand/domain list.
3. Query certificate transparency and DNS sources.
4. Identify ASNs and cloud/hosting providers.
5. Search code repositories for organization domains.
6. Review public docs, status pages, and job posts.
7. Save sources and dates.
8. Mark uncertain data as unverified.

## What not to do

- Do not log into services with guessed credentials.
- Do not scrape personal data at scale or violate platform terms.
- Do not contact employees with phishing pretexts unless a social-engineering engagement is explicitly authorized.
- Do not publish private or sensitive personal information.

## Output example

```text
Organization: Example Corp
Primary domain: example.com
Brands: example.io, example-status.com
ASN: AS64500
Cloud: AWS us-east-1, Azure West Europe
Email pattern: first.last@example.com
Notable tech: GitHub Actions, Okta, Cloudflare, Zendesk
Sources: crt.sh, ARIN, GitHub, careers page
```

## Related

- [People and organization OSINT](people-organization-osint.md)
- [OSINT resources](../resources/osint-resources.md)
- [Bug bounty recon](../bug-bounty/recon.md)
