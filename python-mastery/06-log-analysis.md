# Log Analysis and Regex

Regex extraction, counters, timestamps, summaries for SOC-style triage.

## Learn

- Read the related concept in [Computer Science](../computer-science/README.md).
- Type every example yourself.
- Use only localhost/lab targets and synthetic files.

## Practice

1. Count failed SSH users/IPs from a synthetic log.

## Deliverable

Commit code + notes to your lab repo. Include README, sample output (secrets redacted), and cleanup steps.

## Next

Continue to the next lesson or revisit [Command Reference](../command-reference/python-security-scripts.md).

## Starter snippet

```python
import re
from collections import Counter
users=re.findall(r'invalid user (\S+)', open('lab.log',errors='ignore').read())
print(Counter(users))
```
