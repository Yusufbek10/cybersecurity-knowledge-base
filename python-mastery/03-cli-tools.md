# Building CLI Tools with argparse

Arguments, help text, dry-run flags, exit codes.

## Learn

- Read the related concept in [Computer Science](../computer-science/README.md).
- Type every example yourself.
- Use only localhost/lab targets and synthetic files.

## Practice

1. Build a hash-inventory CLI with --dry-run and --output.

## Deliverable

Commit code + notes to your lab repo. Include README, sample output (secrets redacted), and cleanup steps.

## Next

Continue to the next lesson or revisit [Command Reference](../command-reference/python-security-scripts.md).

## Starter snippet

```python
import argparse
ap=argparse.ArgumentParser()
ap.add_argument('--dry-run', action='store_true')
args=ap.parse_args()
print('dry-run' if args.dry_run else 'run')
```
