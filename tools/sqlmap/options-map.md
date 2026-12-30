# SQLMap Option Map

This is a learning map, not a complete reference. The complete imported option reference is:

[`SQLMap-Barcha-Optionlar-UZ.md`](SQLMap-Barcha-Optionlar-UZ.md)

Always check the installed version:

```bash
sqlmap -hh
```

## 1. Target selection

SQLMap needs at least one target source.

| Option family | Examples | Use |
|---|---|---|
| URL | `-u`, `--url` | Test a URL with query parameters. |
| Request file | `-r` | Test a saved raw HTTP request, often from Burp/ZAP. |
| POST data | `--data` | Test parameters in a POST body. |
| Bulk targets | `-m` | Read multiple URLs from a file. |
| Log file | `-l` | Parse requests from a proxy/web log. |
| Direct DB | `-d` | Connect directly to a database when credentials/network access are already authorized. |
| OpenAPI | `--openapi` | Build targets from an API specification. |

Beginner pattern:

```bash
sqlmap -u "http://127.0.0.1/lab/item.php?id=1" -p id --batch
```

## 2. HTTP request control

| Family | Important options |
|---|---|
| Headers | `--user-agent`, `--random-agent`, `--header`, `--host`, `--referer` |
| Cookies/auth | `--cookie`, `--load-cookies`, `--auth-type`, `--auth-cred` |
| Proxy/Tor | `--proxy`, `--proxy-cred`, `--tor`, `--check-tor` |
| Timing | `--delay`, `--timeout`, `--retries`, `--retry-on` |
| CSRF | `--csrf-token`, `--csrf-url`, `--csrf-data` |
| Encoding | `--skip-urlencode`, `--skip-xmlencode` |

Use `--proxy` while learning so every request is visible in Burp/ZAP.

## 3. Performance

| Option | Effect |
|---|---|
| `-o` | Enables optimization switches. |
| `--threads=N` | Concurrent requests; keep low in production-like programs. |
| `--null-connection` | Retrieves some metadata without full response body. |
| `--keep-alive` | Reuses HTTP connections. |

High thread counts can trigger rate limits or affect availability.

## 4. Injection configuration

| Option | Purpose |
|---|---|
| `-p` | Test a specific parameter. |
| `--skip` | Skip a parameter. |
| `--skip-static` | Ignore parameters that appear static. |
| `--dbms` | Specify DBMS to reduce detection work. |
| `--os` | Specify backend operating system. |
| `--prefix` / `--suffix` | Adjust query context. |
| `--tamper` | Modify payloads; use only when authorized and understood. |

## 5. Detection intensity

| Option | Purpose |
|---|---|
| `--level=1..5` | Number/ breadth of tests and payload boundaries. |
| `--risk=1..3` | Risk level of payloads; higher levels may include heavier or destructive-style tests. |
| `--string` / `--not-string` | Help distinguish true/false responses. |
| `--code` | Match a specific HTTP status for boolean inference. |
| `--regexp` | Match response content. |

Start at level 1/risk 1 in shared environments.

## 6. Techniques

SQLMap's default technique string is commonly `BEUSTQ`:

| Letter | Technique |
|---|---|
| `B` | Boolean-based blind |
| `E` | Error-based |
| `U` | UNION query-based |
| `S` | Stacked queries |
| `T` | Time-based blind |
| `Q` | Inline/query-based |

Restrict techniques only when you understand the target and want quieter/faster validation:

```bash
--technique=B
--technique=BEU
```

Do not disable techniques merely to hide testing; use scope and safety as the guide.

## 7. Enumeration and extraction

Common lab options:

| Option | Purpose |
|---|---|
| `--banner` | DBMS version banner. |
| `--current-user` | Current database user. |
| `--current-db` | Current database name. |
| `--dbs` | List databases. |
| `--tables` | List tables. |
| `--columns` | List columns. |
| `--dump` | Extract table data. |
| `-D`, `-T`, `-C` | Select database/table/column. |

Data extraction is privacy-sensitive. In bug bounty, prove read access minimally; do not harvest user records.

## 8. Advanced filesystem/OS features

These are high-impact and should remain lab-only unless explicitly authorized:

- `--file-read`
- `--file-write`
- `--os-cmd`
- `--os-shell`
- `--os-pwn`
- `--priv-esc`

They depend on database privileges, DBMS configuration, filesystem permissions, and network conditions.

## 9. Output and session

| Option | Purpose |
|---|---|
| `--batch` | Non-interactive mode. |
| `-v` | Verbosity. |
| `--output-dir` | Store output in a chosen directory. |
| `--flush-session` | Clear cached results for a target. |
| `--answers` | Provide answers to prompts in automation. |

Do not commit SQLMap output containing cookies, dumped data, or target details to a public repository.

## 10. Tamper scripts

Tamper scripts transform payloads. They are sometimes used to test weak filters, but:

- They do not guarantee bypass.
- They can make traffic more suspicious.
- They may break payload semantics.
- Evading a WAF is not the same as fixing SQL injection.
- Use them only in authorized testing and document what was changed.

## Learning ladder

1. Run SQLMap against a local GET parameter.
2. Run it against a POST body.
3. Use a saved request with cookies.
4. Proxy traffic through Burp/ZAP.
5. Compare boolean/error/UNION/time techniques.
6. Read the SQLMap session/log output.
7. Reproduce the finding manually.
8. Write the report and remediation.
