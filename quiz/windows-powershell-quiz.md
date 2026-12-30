# Windows PowerShell Quiz

Try answering before opening each answer.


### Get running services?

<details><summary>Answer</summary>

`Get-Service | Where-Object Status -eq Running`.

</details>

### List local administrators?

<details><summary>Answer</summary>

`Get-LocalGroupMember Administrators`.

</details>

### Event ID for failed logon?

<details><summary>Answer</summary>

4625. Successful logon is 4624.

</details>

### Hash a file SHA256?

<details><summary>Answer</summary>

`Get-FileHash file -Algorithm SHA256`.

</details>

### What does `-WhatIf` do?

<details><summary>Answer</summary>

Shows what would happen without changing system (supported cmdlets).

</details>

### Pipeline symbol?

<details><summary>Answer</summary>

`|` passes objects to next command.

</details>
