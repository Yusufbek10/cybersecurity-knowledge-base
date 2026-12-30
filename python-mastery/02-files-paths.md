# Files, Paths and Text Processing

Use pathlib, read/write safely, handle encodings and errors.

## Learn

- Read the related concept in [Computer Science](../computer-science/README.md).
- Type every example yourself.
- Use only localhost/lab targets and synthetic files.

## Practice

1. Read a log file with pathlib; count lines; handle missing file with try/except.

## Deliverable

Commit code + notes to your lab repo. Include README, sample output (secrets redacted), and cleanup steps.

## Next

Continue to the next lesson or revisit [Command Reference](../command-reference/python-security-scripts.md).

## Starter snippet

```python
from pathlib import Path
p=Path('lab.log')
print(p.exists(), p.stat().st_size if p.exists() else None)
```
