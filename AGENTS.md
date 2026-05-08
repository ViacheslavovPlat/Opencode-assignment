<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

<!-- BEGIN:project-overview -->
# Project Architecture

## Stack
- **Framework:** Next.js 16 (App Router) with React 19
- **Language:** TypeScript 5 (strict mode)
- **Styling:** Tailwind CSS v4
- **Database:** PostgreSQL via Prisma 7 (driver adapters pattern with `@prisma/adapter-pg`)
- **Linting:** ESLint 9 with `eslint-config-next`

## Directory Structure
```
src/
├── app/                    # Next.js App Router (file-based routing)
│   ├── api/
│   │   ├── logs/route.ts   # POST /api/logs
│   │   └── settings/route.ts # GET + POST /api/settings
│   ├── page.tsx            # Home – UI Controls dashboard
│   ├── page-a/page.tsx     # /page-a
│   ├── page-b/page.tsx     # /page-b
│   ├── page-c/page.tsx     # /page-c
│   ├── layout.tsx          # Root layout
│   └── globals.css         # Tailwind base + theme
├── components/
│   ├── PageLayout.tsx      # Shared nav + layout wrapper (server)
│   └── ReuseablePageConten.tsx # Reusable content component (client)
├── hooks/
│   └── useUiSettings.ts    # Fetch/save UI settings from API
├── lib/
│   └── prisma.ts           # Prisma client singleton
└── generated/prisma/       # Generated Prisma client (gitignored)
```

## Data Flow
```
React Component → fetch() → Next.js API Route → Prisma → PostgreSQL
```
<!-- END:project-overview -->

<!-- BEGIN:required-reading -->
# Required Reading Before Coding

1. **This file (AGENTS.md)** – project overview, architecture, and general rules
2. **`docs/frontend-agent.md`** – frontend component and UI rules
3. **`docs/backend-agent.md`** – API route and backend rules
4. **`docs/database-agent.md`** – Prisma schema and migration rules
5. **`docs/code-review.md`** – code review checklist
6. **`node_modules/next/dist/docs/`** – official Next.js docs for this version (breaking changes may exist)
<!-- END:required-reading -->

<!-- BEGIN:general-rules -->
# General Code Quality Rules

## TypeScript
- `strict: true` in tsconfig — no implicit any, strict null checks
- Use explicit types for all props, state, and API responses
- Path alias `@/*` maps to `src/*` — always use for project imports

## Formatting & Lint
- Run `npm run lint` before committing. Fix all warnings
- ESLint uses `eslint-config-next` (core-web-vitals + typescript presets)

## File Organization
- One default export per component file
- Colocate API route files in `src/app/api/<name>/route.ts`
- Components go in `src/components/`, hooks in `src/hooks/`, lib in `src/lib/`

## Error Handling
- Every API route must wrap logic in try/catch and return structured JSON errors
- Client-side ERROR detection must POST to `/api/logs`

## No Comments in Code
- Do NOT add comments to source files unless the task explicitly requires it
- Self-documenting code with clear naming is preferred
<!-- END:general-rules -->

<!-- BEGIN:database-setup -->
# Database Setup (PostgreSQL + Prisma)

## Prerequisites
- A running PostgreSQL instance (local or cloud)

## Environment Variable
Create or edit `.env` in the project root with your database connection string:

```
DATABASE_URL="postgresql://user:password@localhost:5432/myapp"
```

Example connection strings:
- Local: `postgresql://postgres:mysecretpassword@localhost:5432/myapp`
- Cloud (Supabase): `postgresql://postgres:password@db.xxx.supabase.co:5432/postgres`

## Run Migration
After setting `DATABASE_URL` in `.env`, run:
```
npx prisma migrate dev --name init
```

This will:
1. Create the `UiSetting` and `ErrorLog` tables in your database
2. Generate the typed Prisma Client in `src/generated/prisma/`

## Regenerate Client (after schema changes)
```
npx prisma generate
```
<!-- END:database-setup -->
