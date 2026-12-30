# HTTP Requests to Lab Services

Use requests with timeouts against localhost/lab apps; inspect headers/status/JSON.

## Learn

- Read the related concept in [Computer Science](../computer-science/README.md).
- Type every example yourself.
- Use only localhost/lab targets and synthetic files.

## Practice

1. Header checker for http://127.0.0.1:8000 with missing-header report.

## Deliverable

Commit code + notes to your lab repo. Include README, sample output (secrets redacted), and cleanup steps.

## Next

Continue to the next lesson or revisit [Command Reference](../command-reference/python-security-scripts.md).

## Starter snippet

```python
import requests
r=requests.get('http://127.0.0.1:8000/', timeout=5)
print(r.status_code, r.headers.get('server'))
```
