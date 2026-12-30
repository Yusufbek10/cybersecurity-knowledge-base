# Python for Security and CS

Python is the most useful first language for security automation because it is readable, cross-platform, and rich in libraries.

## Environment setup

```bash
python --version
python -m venv .venv
source .venv/bin/activate   # Linux/macOS
.\.venv\Scripts\Activate.ps1  # Windows PowerShell
pip install requests
```

## Core skills

### Files and text

```python
from pathlib import Path
text = Path("notes.txt").read_text(encoding="utf-8")
for line in text.splitlines():
    print(line)
```

### Command-line arguments

```python
import argparse
parser = argparse.ArgumentParser()
parser.add_argument("target")
args = parser.parse_args()
print(args.target)
```

### HTTP requests

Use `requests` only against lab/authorized targets:

```python
import requests
r = requests.get("http://127.0.0.1:8000/", timeout=5)
print(r.status_code)
print(r.headers.get("content-type"))
```

### JSON

```python
import json
data = json.loads('{"ok": true}')
print(data["ok"])
```

### Hashing files

```python
import hashlib
from pathlib import Path
h = hashlib.sha256(Path("file.txt").read_bytes()).hexdigest()
print(h)
```

### Regular expressions

Use `re` to extract status codes, IPs, URLs, or log patterns from text you own.

## Safe automation rules

- Default to localhost/lab targets.
- Add timeouts.
- Respect rate limits.
- Print what will be tested.
- Use dry-run mode for scanners.
- Never hard-code credentials.
- Store outputs with timestamps.

## Project ladder

1. Log parser.
2. File hash inventory.
3. Local port-list reader using saved output.
4. HTTP header checker.
5. Password policy checker for lab accounts.
6. API client for a local training app.

## Security notes

- Do not use `eval`/`exec` on untrusted input.
- Do not use unsafe YAML/pickle loading.
- Validate URLs before fetching user-supplied links in your own tools.
- Pin dependencies in serious projects.
