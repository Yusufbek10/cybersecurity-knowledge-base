# Challenge 5 — Caesar / ROT

Shift letters by a fixed amount.

## Task

Encode/decode `flag{lab}` with shift 3 in Python.

```python
s='flag{lab}'
print(''.join(chr((ord(c)-97+3)%26+97) if c.islower() else c for c in s))
```

## Check

Your output should match the lab flag format `flag{...}`. Write how you solved it and a defense note.
