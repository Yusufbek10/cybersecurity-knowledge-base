# PHP Secure Coding Pairs

Prepared statements (PDO), htmlspecialchars, hash_equals for tokens.

## Fixed SQL

PDO prepared statement with placeholders.

## Output

`htmlspecialchars($value, ENT_QUOTES, 'UTF-8')` in HTML context.

## Tokens

Compare secrets with `hash_equals` in lab auth code.

## Test

Add a regression test: malicious lab input must fail safely; normal input still works.
