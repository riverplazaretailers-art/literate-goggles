# Contributing to DropAI

Thanks for wanting to contribute! DropAI is an AI-powered dropshipping dashboard built with Next.js (App Router), TypeScript, and Tailwind CSS. This guide explains how to work on the codebase.

## Table of Contents

- [Development Setup](#development-setup)
- [Project Conventions](#project-conventions)
- [How to Add Mock Data](#how-to-add-mock-data)
- [How to Add a New AI Intent](#how-to-add-a-new-ai-intent)
- [How to Add a Page or API Route](#how-to-add-a-page-or-api-route)
- [Code Style](#code-style)
- [Pull Request Process](#pull-request-process)

---

## Development Setup

Prerequisites: **Node.js 18.18+** and **bun** (recommended).

```bash
# 1. Clone and install
git clone <your-repo-url> dropai
cd dropai
bun install

# 2. Start the dev server
bun run dev
# → http://localhost:3000 (landing page), http://localhost:3000/dashboard

# 3. Before submitting work, verify it passes:
bun run lint   # TypeScript type-check (tsc --noEmit)
bun run build  # Production build
```

No environment variables are required to run the app (see `.env.example` — `OPENAI_API_KEY` is optional and reserved for future real-LLM integration).

---

## Project Conventions

- **App Router** — Pages live in `src/app/`, API routes in `src/app/api/<name>/route.ts`.
- **TypeScript strict** — Type-check with `bun run lint`; the build also type-checks.
- **Path alias** — Use `@/` to import from `src/` (e.g. `@/lib/data`, `@/components/ui/Card`).
- **Client components** — Pages that use `useState`/`useEffect`/`fetch` must start with `"use client"`.
- **Styling** — Tailwind CSS utility classes; use the `cn()` helper from `@/lib/utils` for conditional classes. Follow existing dark-mode patterns (`dark:` variants).
- **Reusable UI** — Reusable primitives live in `src/components/ui/` (Button, Card, Input); dashboard-specific components live in `src/components/dashboard/`.
- **Mock data over persistence** — The MVP serves data from in-memory fixtures in `src/lib/data.ts`. New features should follow the same pattern unless a real backend is introduced.

---

## How to Add Mock Data

All domain data lives in `src/lib/data.ts` alongside its TypeScript interfaces:

| Fixture               | Type                 | Count |
| --------------------- | -------------------- | ----- |
| `mockProducts`        | `Product[]`          | 30    |
| `mockOrders`          | `Order[]`            | 50    |
| `mockSuppliers`       | `Supplier[]`         | 5     |
| `mockAnalytics`       | `AnalyticsSummary`   | 1     |
| `mockEmailCampaigns`  | `EmailCampaign[]`    | 5     |

To add a new product, append an object matching the `Product` interface:

```ts
{
  id: "prod-031",
  name: "Your New Product",
  category: "tech",                 // "tech" | "health" | "home"
  cost: 10.0,
  price: 29.99,
  margin: Math.round(((29.99 - 10.0) / 29.99) * 100), // computed from cost/price
  stock: 100,
  image: "/placeholder.svg",
  supplier: "AliExpress",
  status: "active",                 // "active" | "draft" | "archived"
  createdAt: "2026-08-01T00:00:00.000Z",
}
```

**Gotchas:**

- Keep `id`s unique and prefixed (`prod-`, `ord-`, `sup-`, `em-`).
- When adding a field to an interface, update **all** fixtures and the API route that serves them (the response shape is used directly by the frontend).

---

## How to Add a New AI Intent

The AI assistant has two layers:

1. **Intent detection** — `src/app/api/ai/chat/route.ts` → `detectIntent(message)` matches keywords and returns a typed intent.
2. **Response generation** — `src/lib/ai/prompts.ts` exports the mock generators (`getProductDescription`, `getAdScript`, `getTrendingProducts`, `getAnalyticsInsight`, `getNicheSuggestions`, `getGeneralResponse`).

To add a new capability:

1. Add the intent type to the `DetectedIntent["type"]` union in `src/app/api/ai/chat/route.ts`.
2. Add a keyword branch in `detectIntent()`.
3. Export a new generator function in `src/lib/ai/prompts.ts` (or reuse an existing one).
4. Wire it into the `switch` statement in the `POST` handler.
5. Optionally add a quick-action button in `src/app/dashboard/ai-assistant/page.tsx`.

> **Note:** Responses are currently generated locally with no network calls. When real LLM integration lands (via `OPENAI_API_KEY`), replace the generator bodies with streaming API calls — the frontend and route shape should not need to change.

---

## How to Add a Page or API Route

**Page:** create `src/app/<path>/page.tsx`. A route group like `(marketing)` or a layout like `src/app/dashboard/layout.tsx` can wrap pages with a shared shell.

```tsx
"use client";
export default function MyPage() {
  return <div>Hello!</div>;
}
```

**API route:** create `src/app/api/<name>/route.ts`:

```ts
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ ok: true });
}
```

Both are picked up automatically by Next.js — no routing config needed.

---

## Code Style

- **Formatting** — No Prettier config is enforced; keep code consistent with the surrounding files (2-space indent, single quotes, trailing commas).
- **Naming** — Components: `PascalCase.tsx`. Helpers/functions: `camelCase`. Interfaces: `PascalCase` (no `I` prefix).
- **Imports** — Group: React/libraries first, then `@/` internal imports.
- **Comments** — Use section comments (`// ── ... ──`) in data and route files; document non-obvious logic (e.g. intent regexes).

---

## Pull Request Process

1. Fork the repository and create a branch: `git checkout -b feat/your-feature`.
2. Make scoped changes. Keep PRs small and focused.
3. Run `bun run lint` and `bun run build` — both must pass.
4. Update the README if you changed public routes, API endpoints, or features.
5. Open the PR against `main` and describe what changed and why.

**Review checklist:** type-check passes, build passes, dark mode still looks right, mock data is realistic and internally consistent, no secrets added.

Questions? Open an issue — we're happy to help. 🚀
