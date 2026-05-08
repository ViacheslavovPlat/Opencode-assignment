# Database Agent Rules

## PostgreSQL + Prisma

- Database: PostgreSQL (provider is `postgresql` in `datasource db`)
- ORM: Prisma 7 with driver adapters (`@prisma/adapter-pg`)
- Connection string in `.env`: `DATABASE_URL="postgresql://..." `
- Prisma config file: `prisma.config.ts`
- Schema file: `prisma/schema.prisma`
- Generated client output: `src/generated/prisma/` (gitignored)
- Client singleton: `src/lib/prisma.ts`

## UiSetting Model

```prisma
model UiSetting {
  id             Int     @id @default(autoincrement())
  disableButton1 Boolean @default(false)
  disableButton2 Boolean @default(false)
  disableButton3 Boolean @default(false)
  disableField1  Boolean @default(false)
  disableField2  Boolean @default(false)
  hideTable      Boolean @default(false)
}
```

- Stores toggle states for UI controls on pages A/B/C
- Only **one row** exists at a time (upsert pattern in the API)
- All boolean fields default to `false`
- The API route uses `findFirst()` then `update()` / `create()` pattern

## ErrorLog Model

```prisma
model ErrorLog {
  id        Int      @id @default(autoincrement())
  page      String
  fieldName String
  value     String
  message   String
  createdAt DateTime @default(now())
}
```

- Captures ERROR events triggered from the frontend
- `page` — the page name where the error occurred (e.g. "Page A")
- `fieldName` — the input field placeholder/name
- `value` — the error value (typically "ERROR")
- `message` — descriptive error message
- `createdAt` — auto-set timestamp
- Rows are only created (never updated or deleted by application code)

## Migration Rules

### Creating migrations
```bash
npx prisma migrate dev --name <description>
```

### After schema changes
```bash
npx prisma generate
```

### Rules
1. **Never edit migration files directly** — always create a new migration
2. **Never commit the generated client** (`src/generated/prisma/`) — it is gitignored
3. Always run both `migrate dev` and `generate` after schema changes
4. Keep schema changes backward-compatible when running in production (use `migrate deploy`)

## Schema Change Rules

- When adding fields: always provide `@default()` for non-optional fields so existing rows are not null
- When removing fields: ensure no application code references the field
- When renaming fields: use a two-step migration (add new field, migrate data, drop old field)
- Always review generated SQL in the migration file before applying to production
- Run `npx prisma validate` to check schema correctness
