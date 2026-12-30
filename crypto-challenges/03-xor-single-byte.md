# Challenge 3 — Single-Byte XOR

XOR each byte with one key byte. Try all 256 keys and look for flag{...}.

## Task

Ciphertext hex: `4c464b4d51464b48074958535a5e45071b1a1b57`

```python
data=bytes.fromhex('4c464b4d51464b48074958535a5e45071b1a1b57')
for k in range(256):
    out=bytes(b^k for b in data)
    if out.startswith(b'flag{'):
        print(k,out)
```

## Check

Your output should match the lab flag format `flag{...}`. Write how you solved it and a defense note.
