# JSON and CSV Automation

Parse Burp exports, Nmap XML/JSON, inventories; export reports.

## Learn

- Read the related concept in [Computer Science](../computer-science/README.md).
- Type every example yourself.
- Use only localhost/lab targets and synthetic files.

## Practice

1. Parse a sample JSON inventory and print table-like summary.

## Deliverable

Commit code + notes to your lab repo. Include README, sample output (secrets redacted), and cleanup steps.

## Next

Continue to the next lesson or revisit [Command Reference](../command-reference/python-security-scripts.md).

## Starter snippet

```python
import json
print(json.loads('{"hosts":[{"name":"lab1"}]}') )
```
