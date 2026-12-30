# Python Security Scripts (Safe Lab Examples)

These examples are for local labs and defensive automation. They intentionally avoid attacking third parties.

## 1. Log analyzer

```python
from pathlib import Path
from collections import Counter
import re

text = Path("lab.log").read_text(encoding="utf-8", errors="ignore").splitlines()
failed = [line for line in text if "Failed password" in line]
users = []
for line in failed:
    m = re.search(r"for (?:invalid user )?(\S+) from", line)
    if m:
        users.append(m.group(1))
print(Counter(users).most_common(10))
```

## 2. File hash inventory

```python
from pathlib import Path
import hashlib

for path in sorted(Path("lab").rglob("*")):
    if path.is_file():
        digest = hashlib.sha256(path.read_bytes()).hexdigest()
        print(f"{digest}  {path}")
```

## 3. HTTP header checker for localhost/lab

```python
import argparse, requests

p = argparse.ArgumentParser()
p.add_argument("url", help="Lab URL, e.g. http://127.0.0.1:8000")
args = p.parse_args()
r = requests.get(args.url, timeout=5)
for k in ["Server", "Content-Security-Policy", "Strict-Transport-Security", "X-Content-Type-Options"]:
    print(k, "=", r.headers.get(k, "(missing)"))
print("status", r.status_code)
```

## 4. Password policy checker (local only)

Teach entropy/length/character classes conceptually. Do not send passwords anywhere.

## 5. JSON inventory parser

```python
import json
from pathlib import Path
data = json.loads(Path("inventory.json").read_text())
for host in data.get("hosts", []):
    print(host.get("name"), host.get("ip"))
```

## Safety rules

- Default targets to `127.0.0.1`.
- Add timeouts.
- Do not hard-code credentials.
- Do not use `eval`/`exec` on untrusted input.
- Pin dependencies with requirements files for serious tools.

See [`../computer-science/python-for-security.md`](../computer-science/python-for-security.md).
