# Code Review Checklist

## Frontend Checks

- [ ] `"use client"` is only added when the component needs state, effects, or event handlers
- [ ] No `any` types — proper TypeScript props interface is defined
- [ ] Components use Tailwind CSS utility classes (no CSS modules or inline styles unless necessary)
- [ ] API calls use relative paths (`/api/...`) — no hardcoded hostnames
- [ ] Error states are handled (loading spinners, fallback UI)
- [ ] Forms use controlled components (`value` + `onChange`)
- [ ] ERROR detection pattern matches `ReuseablePageConten` (POST to `/api/logs`, `loggedRef` guard)
- [ ] Navigation uses `Link` from `next/link` for client-side transitions
- [ ] New pages follow the `PageLayout` + `ReuseablePageConten` pattern (or the established convention)
- [ ] No console.log statements in production code
- [ ] All boolean props for disabled state are passed correctly
- [ ] No comments in source files

## Backend Checks

- [ ] API route is in the correct path: `src/app/api/<name>/route.ts`
- [ ] Request body is validated with `typeof` checks — returns `400` with `{ error: "..." }` on failure
- [ ] All database operations are wrapped in try/catch — returns `500` with `{ error: "..." }` on failure
- [ ] Responses use `NextResponse.json(...)` consistently
- [ ] Success responses have appropriate status codes (200, 201)
- [ ] Prisma client is imported from `@/lib/prisma` — not instantiated directly
- [ ] No sensitive data leaked in error responses
- [ ] No side effects beyond the request scope (no cron jobs, no external API calls unless intended)
- [ ] Route handler is `async` and properly awaits promises

## Database Checks

- [ ] Schema changes are done via `npx prisma migrate dev`, not by editing SQL migrations
- [ ] New fields have `@default()` values if they are not optional
- [ ] `npx prisma generate` has been run after schema changes
- [ ] Generated client is not committed (verify it's in `.gitignore`)
- [ ] No breaking column changes (renames, removals) without a migration plan
- [ ] Model/field naming follows Prisma conventions (camelCase for fields, PascalCase for models)
- [ ] The Prisma datasource provider remains `postgresql` (no switching databases)
- [ ] Connection string uses `DATABASE_URL` environment variable — never hardcoded

## Documentation Checks

- [ ] New API routes are reflected in the relevant docs
- [ ] New models or schema changes are documented in `docs/database-agent.md`
- [ ] Changed component patterns are reflected in `docs/frontend-agent.md`
- [ ] Code review checklist is updated if new categories of checks are needed
- [ ] Required reading list in `AGENTS.md` is up to date
