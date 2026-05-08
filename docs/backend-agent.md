# Backend Agent Rules

## Next.js API Routes

- API routes live in `src/app/api/<route-name>/route.ts`
- Export named functions: `GET`, `POST`, `PUT`, `DELETE`, etc.
- Accept `NextRequest` as the first parameter (when needed)
- Return `NextResponse.json(...)`
- Import `prisma` from `@/lib/prisma`

## Request Validation

- Parse JSON body with `await request.json()`
- Validate each required field with explicit `typeof` checks
- Return `{ error: "descriptive message" }` with status `400` for validation failures
- Pattern:
  ```ts
  const body = await request.json();
  const { field } = body;

  if (typeof field !== "string" || !field) {
    return NextResponse.json(
      { error: "field is required and must be a string" },
      { status: 400 }
    );
  }
  ```

## JSON Responses

- Success: `NextResponse.json(payload)` — default status 200
- Created: `NextResponse.json(payload, { status: 201 })`
- Client error (validation): `{ error: "..." }` with status 400
- Server error: `{ error: "..." }` with status 500
- Always wrap database operations in try/catch

## Error Logging

- All API routes must use try/catch
- Catch block returns `NextResponse.json({ error: "Failed to ..." }, { status: 500 })`
- Do **not** log errors to console — rely on the ErrorLog model in the database
- Client-side error logging goes to `POST /api/logs`

## Prisma Usage

- Import the singleton: `import { prisma } from "@/lib/prisma"`
- Never instantiate `PrismaClient` directly — always use the shared singleton from `src/lib/prisma.ts`
- The client uses the driver adapters pattern (`@prisma/adapter-pg`) — do not change this
- Generated client types live in `src/generated/prisma/`
- Use `prisma.uiSetting` and `prisma.errorLog` for model access

## API Route Template

```ts
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    // ... logic
    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { error: "Failed to ..." },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    // validate...
    // ... logic
    return NextResponse.json(result, { status: 201 });
  } catch {
    return NextResponse.json(
      { error: "Failed to ..." },
      { status: 500 }
    );
  }
}
```
