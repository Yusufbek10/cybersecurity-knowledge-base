# Challenge 6 — JWT Decode

Decode header/payload structure; understand it is readable, not secret.

## Task

Use a lab JWT you create with Python HMAC conceptually, or decode the parts of a sample token you generate locally. Verify signature in server code with allowlisted alg.

```python
import base64,json
# decode one Base64url part (add padding)
def dec(s):
    return base64.urlsafe_b64decode(s + '='*(-len(s)%4))
print('see task')
```

## Check

Your output should match the lab flag format `flag{...}`. Write how you solved it and a defense note.
