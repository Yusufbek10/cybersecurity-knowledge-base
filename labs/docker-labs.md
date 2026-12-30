# Docker Labs

Docker is useful for running vulnerable apps locally. Never publish vulnerable containers to the internet.

## Basic safety

- Bind ports to `127.0.0.1` when possible.
- Use a dedicated Docker network.
- Remove containers after labs.
- Do not mount sensitive host directories.
- Keep Docker updated.

## OWASP Juice Shop

Official documentation: https://owasp.org/www-project-juice-shop/

A common local run pattern is:

```bash
docker run --rm -p 127.0.0.1:3000:3000 bkimminich/juice-shop
```

Then open:

```text
http://127.0.0.1:3000
```

## Cleanup

```bash
docker ps
docker stop <container-id>
docker container prune
```

## Custom lab network

```bash
docker network create security-lab
docker run --rm --network security-lab -p 127.0.0.1:3000:3000 bkimminich/juice-shop
```

## Caution

Third-party vulnerable images may be outdated. Use them only locally, review the image source, and do not expose them beyond localhost.
