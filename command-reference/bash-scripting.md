# Bash Scripting for Security Labs

## Start

```bash
#!/usr/bin/env bash
set -euo pipefail
```

`set -euo pipefail` catches many errors, but test scripts carefully.

## Variables and quoting

```bash
TARGET="127.0.0.1"
echo "$TARGET"
ls "$TARGET"
```

Always quote expansions unless word-splitting is intentional.

## Arguments

```bash
#!/usr/bin/env bash
printf 'Target: %s\n' "${1:-127.0.0.1}"
```

## Conditionals

```bash
if [[ -f "$file" ]]; then
  echo "exists"
else
  echo "missing"
fi
```

## Loops

```bash
for f in ./*.txt; do
  echo "$f"
done
```

## Functions and dry-run

```bash
log() { printf '[%s] %s\n' "$(date +%T)" "$*"; }
```

Add `--dry-run` support before automation that changes files.

## Safe patterns

- Use `mktemp -d` for temporary work.
- Trap cleanup.
- Log actions.
- Validate paths before recursive operations.
- Never build shell commands from untrusted input without proper quoting/arrays.

## Defensive examples

```bash
# Count failed SSH logins in a lab log
grep -c "Failed password" /var/log/auth.log

# List recently modified files in lab folder
find ./lab -type f -mmin -60 -ls
```

## Study checklist

- Quoting.
- Exit codes.
- Pipes/redirection.
- `while read` pitfalls.
- Arrays.
- ShellCheck.
