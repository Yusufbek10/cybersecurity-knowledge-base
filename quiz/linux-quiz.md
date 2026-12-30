# Linux Command Quiz

Try answering before opening each answer.


### Which command shows your current directory and user?

<details><summary>Answer</summary>

`pwd` and `whoami`. Verify with `id` for groups.

</details>

### How do you list hidden files with details?

<details><summary>Answer</summary>

`ls -la`.

</details>

### chmod 600 means?

<details><summary>Answer</summary>

Owner read/write only. Good for private keys/secrets.

</details>

### How do you follow a log live?

<details><summary>Answer</summary>

`tail -f file.log` or `journalctl -f`.

</details>

### Command to see listening ports/processes?

<details><summary>Answer</summary>

`ss -tulpn`.

</details>

### How do you search recursively for Failed in /var/log?

<details><summary>Answer</summary>

`grep -R "Failed" /var/log`.

</details>

### What does `systemctl status ssh` do?

<details><summary>Answer</summary>

Shows SSH service state and recent logs.

</details>

### Safe recursive delete habit?

<details><summary>Answer</summary>

Verify path with `pwd`/`ls`, use interactive/limited targets in snapshots. Never `rm -rf /`.

</details>
