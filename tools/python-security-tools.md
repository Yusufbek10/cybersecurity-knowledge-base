# Python Security Tools Arsenal

Python is the glue language for labs: log analysis, HTTP checks, inventories, parsers, and automation.

## Core libraries to learn

| Library | Use |
|---|---|
| `pathlib` | Files/paths safely |
| `requests` | HTTP to lab APIs |
| `argparse` | CLI tools |
| `json/csv` | Structured output/input |
| `hashlib` | File integrity hashes |
| `re` | Log/text extraction |
| `sqlite3` | Local lab databases |
| `subprocess` | Run local tools carefully |
| `paramiko` concept | SSH automation in labs (learn after manual SSH) |

## Essential patterns

- Always set timeouts for network calls.
- Validate file paths before reading/writing.
- Avoid `eval`, `exec`, `pickle.loads` on untrusted data.
- Use `pathlib` instead of string concatenation for paths.
- Log actions with timestamps.
- Add `--dry-run` to destructive/accidental tools.

## Defensive scripts to build

1. Failed-login counter.
2. File hash inventory.
3. HTTP security-header checker for lab sites.
4. CSV inventory of processes/services from exported data.
5. URL parser for lab requests.

Full examples: [`../command-reference/python-security-scripts.md`](../command-reference/python-security-scripts.md).

## Popular security tools written in Python

Study their code/docs in labs:

- SQLMap.
- Nuclei is Go, but similar template concept.
- Impacket (Windows protocols; lab/authorized only).
- Scapy (packet crafting/analysis in labs).
- Frida (dynamic instrumentation; advanced and authorized only).

Do not run offensive Python tools against third parties.
