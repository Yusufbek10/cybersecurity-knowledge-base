# SQL Injection — Lab

## What it is

User input changes SQL query structure so the database executes attacker-influenced logic.

## Lab setup

DVWA (low security) locally or a custom vulnerable lab. Use SQLMap guide only on this lab: [`../../tools/sqlmap/safe-workflow.md`](../../tools/sqlmap/safe-workflow.md).

## Benign canary tests (lab only)

`'`
`1 AND 1=1`
`1 AND 1=2`
`1'--`
`LAB-CANARY-12345`

Use these only against the lab target above. Replace hosts/parameters with your lab values.

## Steps

1. Capture a normal request with one numeric parameter.
2. Change value and observe baseline/error behavior.
3. Use a single quote test to confirm error handling.
4. Use boolean pair (true/false conditions) to infer logic changes.
5. Use SQLMap at level 1/risk 1 in the lab and inspect traffic in Burp/ZAP.
6. Stop at banner/canary-level proof; do not dump real data.

## What secure behavior looks like

- Input is treated as data, not code/query/path/URL instruction.
- Other users' objects remain inaccessible.
- Errors are generic.
- Logs show the attempt without leaking secrets.

## Detection ideas

Database errors in responses, SQL syntax in parameters, repeated boolean patterns, WAF/SQLMap-like traffic, slow time-based queries.

## Fix

Parameterized queries/prepared statements, safe ORM usage, allowlist identifiers, least-privilege DB account, generic errors.

## References

- SQLMap safe workflow: ../../tools/sqlmap/safe-workflow.md
- PayloadsAllTheThings SQL Injection: https://github.com/swisskyrepo/PayloadsAllTheThings/blob/master/SQL%20Injection/README.md
