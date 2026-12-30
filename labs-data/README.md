# Synthetic Lab Datasets

Safe practice data generated for this repo. No real users; documentation IP ranges or lab addresses only.

## Files

| File | Practice |
|---|---|
| `auth.log` | SSH failed/success analysis with `scripts/python/log_analyzer.py` |
| `dns_queries.txt` | Spot high-entropy labels; count queries |
| `windows_security_events.csv` | Filter Event IDs; build timeline |
| `web_access.log` | Parse methods/paths/status |
| `powershell_synthetic.log` | Separate benign blocks from encoded-pattern lab exercise |
| `dns_tunnel_synthetic.txt` | Normal vs synthetic tunnel-like TXT burst |
| `web_upload_synthetic.log` | Upload → retrieval timeline |

## Exercises

1. `python ../scripts/python/log_analyzer.py auth.log`
2. `grep -c "Failed password" auth.log`
3. Sort/count DNS: `sort dns_queries.txt | uniq -c | sort -nr`
4. Timeline Windows CSV by timestamp; highlight 4720/4732.
5. Write detections for brute force, new admin, DNS burst, upload abuse.

Do not replace these with real logs containing secrets/PII in public commits.
