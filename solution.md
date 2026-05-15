# Solution

## 1. OpenCode

OpenCode was installed and used as the AI coding agent during the implementation. The project includes markdown instruction files that define consistent coding rules for frontend, backend, database work and code review.

## 2. Web application

The application is implemented using Next.js App Router and TypeScript. It contains three subpages:

- `/page-a`
- `/page-b`
- `/page-c`

Each subpage contains at least three buttons, two text fields and one table. A reusable React component is used for the repeated page layout.

## 3. Global UI control and logging

The backend is implemented using Next.js API routes. Data is stored in PostgreSQL through Prisma.

The application supports global control of UI elements:

- disabling selected buttons
- disabling selected text fields
- hiding table content

The global state is stored in the `UiSetting` table.

If any text field contains `ERROR`, all buttons on the current subpage become red. At the same time, the frontend sends a log request to the backend and the event is stored in the `ErrorLog` table.

## 4. Markdown files for the agent

The repository contains markdown files for keeping a consistent programming style when using the AI coding agent:

- `AGENTS.md`
- `docs/frontend-agent.md`
- `docs/backend-agent.md`
- `docs/database-agent.md`
- `docs/code-review.md`

These files describe frontend, backend and database rules, and also contain a checklist for reviewing code changed by a human.

## 5. GitHub and screenshots

The source code is available in this GitHub repository.

Screenshots of the application are stored in:

- `public/screenshots/home-ui-controls.png`
- `public/screenshots/page-a.png`
- `public/screenshots/page-b.png`
- `public/screenshots/page-c.png`
- `public/screenshots/prisma-error-log.png`
- `public/screenshots/prisma-ui-state.png`
- `public/screenshots/error-buttons.png`