# Synthetic Lab Datasets

Safe practice data generated for this repo. No real users, IPs are documentation ranges (203.0.113.x, 198.51.100.x, 192.0.2.x) or lab 127.0.0.1.

## Files

| File | Practice |
|---|---|
| `auth.log` | SSH failed/success analysis with `scripts/python/log_analyzer.py` |
| `dns_queries.txt` | Spot the high-entropy subdomain; count queries per name |
| `windows_security_events.csv` | Filter Event IDs 4624/4625/4720/4732; build timeline |
| `web_access.log` | Parse methods/paths/status; find canary requests |

## Exercises

1. `python ../scripts/python/log_analyzer.py auth.log`
2. `grep -c "Failed password" auth.log; grep "Accepted" auth.log`
3. Sort/count DNS names: `sort dns_queries.txt | uniq -c | sort -nr`
4. In Python/pandas or csv: count Windows events by ID/result.
5. Write detections: brute force, new admin, encoded PowerShell (add synthetic lines yourself).

## Rules

Do not replace these with real logs containing secrets/PII in public commits.
