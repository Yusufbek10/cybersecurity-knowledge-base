# Docker Hardening Lab

Run Juice Shop locally, bind to 127.0.0.1, inspect image, run as documented.

## Commands

```bash
docker run --rm -p 127.0.0.1:3000:3000 bkimminich/juice-shop
docker ps; docker inspect <id> | head -n 80
```

## Tasks

Explain ports, user, read-only options conceptually; remove container after.
