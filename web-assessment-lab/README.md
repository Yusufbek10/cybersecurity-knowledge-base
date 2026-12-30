# End-to-End Web Assessment Lab (Juice Shop Local)

A complete authorized-lab project from setup to report. Target: OWASP Juice Shop on `127.0.0.1:3000` only.

## Phase 1 — Setup
1. Run Juice Shop locally: `docker run --rm -p 127.0.0.1:3000:3000 bkimminich/juice-shop`
2. Snapshot/notes: version, URL, network mode.
3. Create two lab accounts (A/B) inside the app.

## Phase 2 — Recon (passive/manual)
1. Browse normally; map top nav, search, login, basket.
2. Proxy through Burp/ZAP; save endpoint inventory.
3. Record technology/headers with curl.

## Phase 3 — Content/API discovery (low rate)
1. Small ffuf run on localhost with SecLists quick list; filters `-fc 404 -ac`.
2. Extract JS API routes from bundles.
3. Build endpoint/auth matrix.

## Phase 4 — Manual validation (canaries)
1. XSS lesson: lab alert payload in search/comment (local only).
2. Authz: User A requests User B object IDs in lab.
3. SQLi lesson: follow Juice Shop challenges; confirm with minimal requests.
4. File/upload lessons per app guidance.

## Phase 5 — Tool-assisted confirmation (lab only)
1. SQLMap level1/risk1 on a known lab parameter via saved request.
2. Compare Burp traffic; stop at banner/canary proof.
3. Do not dump tables.

## Phase 6 — Report
Use the [bug bounty template](../templates/bug-bounty-report-template.md). Include scope (localhost lab), steps, redacted evidence, impact, fix, retest.

## Phase 7 — Fix and retest (builder track)
Fork/customize a tiny vulnerable app if you want: introduce a bug, fix with parameterized query/authz, prove regression test passes.

## Cleanup
Stop container, delete proxy history with cookies, remove ffuf/sqlmap outputs.
