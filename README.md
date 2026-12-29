# legacy-strangler

This project calculates the demand for a production line using a legacy system and a new system migrating from the legacy to the new by demand. The legacy system is written in Perl and uses MySQL, while the new system is written in TypeScript and uses Postgres.


```text
                    ┌─> legacy (Perl + MySQL)
client ─> facade ──┤
                    └─> new (TypeScript + Postgres)
```

## Migration order
| Order | Route | Access | Logic | Why this position |
|---|---|---|---|---|
| 1 | ``GET /capacity/:line` | Read | Simple | Lowest risk; proves the facade works |
| 2 | `GET /demand?line=L1&week=2027-W05` | Read | Complex | Results may differ, but nothing is written |
| 3 | `POST /orders` | Write | Medium | Rolling back the route does not undo bad data |