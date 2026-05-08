# Frontend Agent Rules

## Next.js App Router

- Use file-based routing under `src/app/`
- Route segments are directories, pages are `page.tsx`, API routes are `route.ts`
- Use `"use client"` directive for interactive components (state, effects, event handlers)
- Server components are the default — avoid `"use client"` unless necessary
- Use `Link` from `next/link` for navigation between pages
- Use `NextRequest` / `NextResponse` from `next/server` for API routes (not Express)
- Root layout is `src/app/layout.tsx` — place global providers and `<html>`/`<body>` here

## Reusable React Components

- Shared layout: `PageLayout` wraps pages with nav bar and title; it is a server component
- Reusable content: `ReuseablePageConten` is a client component driven entirely by props
- Pattern for content pages (Page A/B/C):
  ```tsx
  "use client";
  import { useUiSettings } from "@/hooks/useUiSettings";
  import PageLayout from "@/components/PageLayout";
  import ReuseablePageConten from "@/components/ReuseablePageConten";

  export default function SomePage() {
    const { settings, loading } = useUiSettings();
    return (
      <PageLayout title="Page Title">
        {loading ? <p>Loading settings...</p> : (
          <ReuseablePageConten
            pageName="..."        // Used for error logging
            actionsTitle="..."    // Section heading for buttons
            buttonLabels={[...]}  // Up to 3 button labels
            placeholder1="..."
            placeholder2="..."
            tableTitle="..."
            columns={["ID", "..."]}
            data={[...]}
            disabledButtons={[settings.disableButton1, ...]}
            disabledFields={[settings.disableField1, ...]}
            hideTable={settings.hideTable}
          />
        )}
      </PageLayout>
    );
  }
  ```
- When creating new reusable components, follow the same prop-driven pattern

## TypeScript

- Strict mode is on — avoid `any`, use proper generics
- Define props with `type` or `interface` at the top of the file
- Use `React.ReactNode` for children props
- Type API response data with explicit interfaces
- The `UiSettings` type is defined in `src/hooks/useUiSettings.ts`

## UI State

- **Local component state** via `useState` for form inputs and UI toggles
- **Shared settings state** via the `useUiSettings` custom hook (fetches from `GET /api/settings`, saves via `POST /api/settings`)
- Avoid external state managers — local state + custom hooks are sufficient
- Loading state is handled via a `loading` boolean from the hook

## Buttons, Inputs, and Tables

### Buttons
- Use `<button>` with Tailwind utility classes
- Disabled state: `bg-gray-400 cursor-not-allowed`
- Active/enabled state: `bg-blue-600 hover:bg-blue-700`
- ERROR state (field contains "ERROR"): `bg-red-600 hover:bg-red-700` — buttons become red and are re-enabled
- Wrap buttons in a flex container with `gap-4`

### Inputs
- Use `<input type="text">` with Tailwind utility classes
- Disabled state: `bg-gray-100 cursor-not-allowed`
- Controlled via `value` + `onChange` with `useState`
- Width: `w-64`

### Tables
- Standard HTML `<table>` with `border-collapse`
- Header row: `bg-gray-100`, `<th>` elements
- Body hidden via conditional: `{!hideTable && <tbody>...</tbody>}`
- Cell value access: `String(row[col.toLowerCase()] ?? "")`

## ERROR Behavior

- When any input field's value equals the string `"ERROR"`:
  1. All buttons turn red and become enabled (override disabled settings)
  2. A `POST /api/logs` request is fired automatically via `useEffect`
  3. The `loggedRef` ref prevents duplicate log entries for the same error
- Reset: when no field contains "ERROR", the ref resets so next error is logged
- See `ReuseablePageConten.tsx` for the canonical implementation
