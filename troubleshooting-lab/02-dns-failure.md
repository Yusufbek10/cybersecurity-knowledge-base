# DNS Failure

Browser cannot resolve lab name but IP works.

## Tasks

1. Check resolv.conf, dig, namespace; compare IP vs name curl.

## Method

Layer by layer: link → IP/route → DNS → port → TLS → app → logs.
