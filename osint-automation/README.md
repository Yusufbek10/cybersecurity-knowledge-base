# OSINT Automation (Safe, Rate-Limited)

Build small Python inventories for domains you own or are authorized to assess. Respect API terms and rate limits.

## Sources (public APIs/records)

- Certificate transparency: crt.sh JSON endpoint.
- DNS: `dig` / Python `socket.getaddrinfo` for explicit names.
- RDAP/WHOIS via official registries where available.
- GitHub API: organization public repos (token optional/limited; never commit tokens).

## Starter pattern (concept)

```python
import json, urllib.request

def fetch_json(url):
    req = urllib.request.Request(url, headers={"User-Agent": "kb-lab/1.0"})
    with urllib.request.urlopen(req, timeout=10) as r:
        return json.load(r)

# crt.sh example for a domain you own/are authorized to research:
# data = fetch_json("https://crt.sh/?q=%25.example.com&output=json")
# names = sorted({row["name_value"] for row in data})
```

## Safety

- Query only authorized domains.
- Cache results with timestamps.
- Do not scrape personal data at scale.
- Do not bypass CAPTCHAs/paywalls/robots restrictions.
- Redact tokens from output.

## Deliverable

Inventory CSV: domain, source, first_seen, last_seen, notes.
