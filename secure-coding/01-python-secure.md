# Python Secure Coding Pairs

Parameterized SQLite, path confinement, output encoding concepts.

## Vulnerable pattern (lab)

`cursor.execute(f"SELECT * FROM users WHERE id={user_input}")` — never do this.

## Fixed

`cursor.execute('SELECT * FROM users WHERE id=?', (user_id,))` with validated int ID.

## Path fix

Resolve user file name against an allowlisted base directory and reject escapes with `Path.resolve()` checks in your lab app.

## Test

Add a regression test: malicious lab input must fail safely; normal input still works.
