# DNS Enumeration

DNS maps names to addresses and often reveals internal naming, cloud services, email providers, and subdomains.

## Record types

| Record | Purpose |
|---|---|
| A / AAAA | IPv4/IPv6 address |
| CNAME | Alias to another name |
| MX | Mail server |
| TXT | SPF, DKIM, DMARC, verification, metadata |
| NS | Nameservers |
| SOA | Zone authority |
| PTR | Reverse DNS |
| SRV | Service location |
| CAA | Allowed certificate authorities |

## Basic queries

```bash
dig example.com A
dig example.com AAAA
dig example.com MX
dig example.com TXT
dig example.com NS
dig example.com CNAME www
dig -x 192.0.2.10
```

Windows:

```powershell
Resolve-DnsName example.com
Resolve-DnsName -Type MX example.com
nslookup -type=TXT example.com
```

## Subdomain discovery

Passive methods:

- Certificate transparency logs.
- Search engines.
- DNS datasets.
- Public subdomain tools and APIs.

Active methods, only if allowed:

- DNS brute forcing with a curated wordlist.
- Resolver validation.
- Permutation scanning.
- Virtual-host discovery after HTTP enumeration.

Common tools: `subfinder`, `amass`, `dnsx`, `puredns`, `massdns`, `dnsrecon`.

## Zone transfer

A zone transfer (`AXFR`) should normally be denied. In an authorized lab:

```bash
dig axfr @ns1.example-lab.local example-lab.local
```

Do not attempt zone transfers against domains outside scope.

## DNS security observations

- SPF/DKIM/DMARC presence.
- DNSSEC status.
- Exposed internal names in public zones.
- Dangling CNAMEs that may indicate subdomain takeover.
- Wildcard DNS behavior.
- Split-horizon DNS differences.

## Detection perspective

Defenders can monitor:

- High-volume DNS queries.
- Random subdomain labels.
- AXFR requests.
- Unusual TXT record sizes.
- DNS tunneling patterns.
- New subdomains pointing to forgotten cloud resources.

## Lab exercise

1. Run a local DNS server or use a lab domain.
2. Add A, CNAME, MX, and TXT records.
3. Query each type.
4. Compare public DNS results with internal split-horizon records.
5. Document findings in the [enumeration template](enumeration-report-template.md).
