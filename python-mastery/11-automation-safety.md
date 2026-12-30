# Automation Safety and Logging

Timeouts, retries, rate limits, dry-run, structured logging, secrets hygiene.

## Learn

- Read the related concept in [Computer Science](../computer-science/README.md).
- Type every example yourself.
- Use only localhost/lab targets and synthetic files.

## Practice

1. Refactor a script to add logging + dry-run + timeouts.

## Deliverable

Commit code + notes to your lab repo. Include README, sample output (secrets redacted), and cleanup steps.

## Next

Continue to the next lesson or revisit [Command Reference](../command-reference/python-security-scripts.md).

## Starter snippet

```python
import logging; logging.basicConfig(level=logging.INFO); logging.info('lab start')
```
