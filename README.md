# legacy-strangler

This project calculates the demand for a product line using a legacy system and a new system. The legacy system is written in Perl and uses MySQL, while the new system is written in TypeScript and uses Postgres.


```text
                    ┌─> legacy (Perl + MySQL)
client ─> facade ──┤
                    └─> new (TypeScript + Postgres)
```

## Migration order
| Order | Route | Access | Logic | Why this position |
|---|---|---|---|---|
| 1 | `GET /books/:id` | Read | Simple | Lowest risk; proves the facade works |
| 2 | `GET /fines/:user` | Read | Complex | Results may differ, but nothing is written |
| 3 | `POST /loans` | Write | Medium | Rolling back the route does not undo bad data |