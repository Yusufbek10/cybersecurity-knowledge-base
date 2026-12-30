# SQLite for Labs

Create tables, parameterized queries, safe search; connect to SQLi defense.

## Learn

- Read the related concept in [Computer Science](../computer-science/README.md).
- Type every example yourself.
- Use only localhost/lab targets and synthetic files.

## Practice

1. Build a tiny inventory DB with parameterized INSERT/SELECT.

## Deliverable

Commit code + notes to your lab repo. Include README, sample output (secrets redacted), and cleanup steps.

## Next

Continue to the next lesson or revisit [Command Reference](../command-reference/python-security-scripts.md).

## Starter snippet

```python
import sqlite3
con=sqlite3.connect(':memory:')
con.execute('create table t(id integer primary key, name text)')
con.execute('insert into t(name) values(?)', ('lab',))
print(list(con.execute('select * from t')))
```
