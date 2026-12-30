# Safe SQLMap Lab Workflow

This workflow is for isolated labs and explicitly authorized tests. It favors minimal traffic, clear evidence, and safe stopping points.

## 1. Confirm authorization

Before running SQLMap, verify:

- The target is `127.0.0.1`, a host-only lab VM, a CTF machine, or an in-scope bug-bounty asset.
- Automated scanning is allowed.
- Credential testing, data extraction, and command execution rules are understood.
- Rate limits and prohibited techniques are known.

If the target is a random public website, stop.

## 2. Prepare the lab

Use one of:

- DVWA.
- OWASP WebGoat SQL injection lesson.
- A local custom PHP/Python app with a known vulnerable query.
- An authorized HTB/TryHackMe machine.

Take a VM snapshot or container backup before testing.

## 3. Understand the request manually

Identify:

- URL or endpoint.
- HTTP method.
- Parameter names.
- Cookies/auth headers.
- JSON/form/query format.
- Which parameter appears in a database query.

Test manually with harmless values before automating. Observe normal, invalid, and quote-containing responses only in the lab.

## 4. Save a request file when needed

In Burp Suite or ZAP:

1. Capture the vulnerable request.
2. Copy the full request to `request.txt`.
3. Remove unrelated headers if desired, but keep required `Host`, `Cookie`, `Content-Type`, and body.
4. Mark the parameter with `*` if SQLMap should test a custom injection point.

Example structure only:

```http
GET /item.php?id=1 HTTP/1.1
Host: 127.0.0.1:8000
Cookie: PHPSESSID=lab-session
```

## 5. Run a conservative first scan

Start with defaults and one parameter:

```bash
sqlmap -r request.txt -p id --batch --level=1 --risk=1
```

For a simple GET lab:

```bash
sqlmap -u "http://127.0.0.1:8000/item.php?id=1" -p id --batch
```

Avoid high thread counts. SQLMap defaults to one thread; increasing threads can increase load and detection.

Useful throttling options:

```bash
--delay=1
--timeout=30
--retries=2
--threads=1
```

## 6. Inspect traffic

Route SQLMap through Burp/ZAP:

```bash
sqlmap -r request.txt --proxy="http://127.0.0.1:8080"
```

Review:

- Which parameter is tested.
- Which injection technique succeeds.
- What payload families are sent.
- Whether requests are rate-limited or blocked.

## 7. Validate the result manually

Do not trust scanner output blindly. Reproduce the core finding manually or with a minimal request. Confirm:

- The parameter changes query logic.
- The result is not a false positive from error text or caching.
- The vulnerable endpoint and HTTP method are correct.

## 8. Stop at minimal proof

For a bug report, enough evidence may be:

- Database banner/version in a lab.
- A unique canary value returned by a safe query.
- A boolean difference between two controlled requests.
- A time delay in an isolated time-based lab.
- One non-sensitive database name or current-user value if allowed.

Do not dump user tables, passwords, tokens, or personal data in a real program unless explicitly necessary and authorized.

## 9. Document

Record:

- Target and scope.
- Date/time.
- SQLMap version.
- Exact command, with secrets redacted.
- Vulnerable parameter and technique.
- Minimal request/response evidence.
- Impact and preconditions.
- Remediation.

Use [`defense-and-reporting.md`](defense-and-reporting.md) and the [bug bounty report template](../../templates/bug-bounty-report-template.md).

## 10. Cleanup

- Stop SQLMap and proxy tools.
- Remove saved request files containing session cookies.
- Delete SQLMap output/logs if they contain sensitive data.
- Restore the lab snapshot.
- Do not leave vulnerable apps running.

## Common safe flags

| Flag | Purpose |
|---|---|
| `--batch` | Use non-interactive defaults; still review commands. |
| `-p <param>` | Test only one parameter. |
| `--level=1 --risk=1` | Conservative test intensity. |
| `--banner` | Retrieve DBMS banner in an authorized lab. |
| `--current-user` | Identify current DB user in an authorized lab. |
| `--current-db` | Identify current database in an authorized lab. |
| `--delay=<seconds>` | Add delay between requests. |
| `--proxy=<url>` | Send traffic through a proxy for inspection. |
| `-v 3` | Increase output detail for learning. |

## Flags requiring extra caution

These can read data, write files, or execute commands:

- `--dump`, `--dump-all`
- `--dbs`, `--tables`, `--columns` when extracting broad schema/data
- `--file-read`
- `--file-write`
- `--os-shell`, `--os-cmd`, `--os-pwn`
- `--passwords`, `--users`, `--privileges`

Use them only in isolated labs or when the program explicitly permits the required impact demonstration.
