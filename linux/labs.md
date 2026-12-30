# Linux Labs

Use a dedicated VM with snapshots. Do not perform these exercises on a production server.

## Lab 1 — First commands

1. Create `~/lab`.
2. Create files and directories.
3. Copy, move, rename, and delete them.
4. Use `find` and `grep`.
5. Write a short summary of what each command did.

## Lab 2 — Users and permissions

1. Create `alice` and `bob`.
2. Create a `team` group.
3. Create `/srv/shared`.
4. Configure group ownership and permissions.
5. Verify access from both users.

## Lab 3 — SSH

1. Install/start SSH in a VM.
2. Generate an Ed25519 key on the host.
3. Copy the public key to the VM.
4. Log in without a password.
5. Review SSH logs.

## Lab 4 — Log investigation

Generate or locate failed login entries, then answer:

- Which usernames were attempted?
- Which source IPs appear?
- What time range?
- Were any attempts successful?

Use `grep`, `awk`, `sort`, `uniq`, and `journalctl`.

## Lab 5 — Network service mapping

Run `ss -tulpn` and map each listening port to a service. Decide whether it should be:

- Localhost only.
- LAN accessible.
- Public accessible.

## Lab 6 — Hardening baseline

Apply the [hardening checklist](hardening.md) to a snapshot. Verify:

- You can still log in.
- Required services still work.
- The firewall does not block SSH.
- Logs are still generated.

## Lab note template

Use [`../templates/lab-notes-template.md`](../templates/lab-notes-template.md).
