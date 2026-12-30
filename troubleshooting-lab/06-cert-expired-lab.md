# TLS Certificate Problem (Lab)

Browser warns for lab HTTPS site.

## Tasks

1. Inspect dates/SAN with openssl; explain chain; fix lab cert (not prod shortcuts).

## Method

Layer by layer: link → IP/route → DNS → port → TLS → app → logs.
