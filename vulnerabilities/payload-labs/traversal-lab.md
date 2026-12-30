# Path Traversal / LFI — Lab

## What it is

Input escapes the intended directory and reads files outside it.

## Lab setup

DVWA File Inclusion or WebGoat path-traversal lessons locally. Create a canary file outside the web root inside your lab VM.

## Benign canary tests (lab only)

`../canary.txt`
`../../canary.txt`
`/etc/hosts (recognize; in lab use a planted canary, not secrets)`

Use these only against the lab target above. Replace hosts/parameters with your lab values.

## Steps

1. Locate a file parameter (page, file, download).
2. Request a legitimate lab file.
3. Try traversal sequences to reach your planted canary.
4. Test encoding variants only in lab.
5. Confirm server resolves paths outside intended dir.

## What secure behavior looks like

- Input is treated as data, not code/query/path/URL instruction.
- Other users' objects remain inaccessible.
- Errors are generic.
- Logs show the attempt without leaking secrets.

## Detection ideas

Traversal sequences in request logs, access to files outside web root, errors revealing absolute paths.

## Fix

Canonicalize and confine to an allowlisted directory, map logical IDs to files server-side, disable remote inclusion, least-privilege file permissions.

## References

- OWASP Path Traversal: https://owasp.org/www-community/attacks/Path_Traversal
