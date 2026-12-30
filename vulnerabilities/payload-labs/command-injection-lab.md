# OS Command Injection — Lab

## What it is

Input reaches a shell command, allowing additional commands to execute.

## Lab setup

DVWA command execution (low) or WebGoat locally. Use harmless commands such as `whoami`, `id`, `echo LAB-CANARY`.

## Benign canary tests (lab only)

`; whoami`
`&& whoami`
`| whoami`
`; echo LAB-CANARY-12345`

Use these only against the lab target above. Replace hosts/parameters with your lab values.

## Steps

1. Capture a ping/IP-echo lab request.
2. Submit baseline value.
3. Append a separator + harmless command (`whoami`) in the lab.
4. Confirm output appears in response.
5. Try harmless echo canary instead of destructive commands.

## What secure behavior looks like

- Input is treated as data, not code/query/path/URL instruction.
- Other users' objects remain inaccessible.
- Errors are generic.
- Logs show the attempt without leaking secrets.

## Detection ideas

Shell metacharacters (`;`, `&&`, `|`, `$()`, backticks) in inputs, unexpected process execution, command output in responses, EDR process trees.

## Fix

Never pass input to a shell; use APIs without shell, allowlist arguments, avoid shell=True equivalents, least-privilege service account.

## References

- PayloadsAllTheThings Command Injection: https://github.com/swisskyrepo/PayloadsAllTheThings/blob/master/Command%20Injection/README.md
