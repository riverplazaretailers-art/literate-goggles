# 🚀 DropAI

**AI-powered dropshipping store dashboard — sell online without ever touching inventory.**

DropAI lets anyone start a real online business with low startup costs: no warehouse, no staff, no inventory risk. An AI assistant handles the heavy lifting — finding winning products, writing ad copy, generating product descriptions, and explaining your store analytics — while suppliers ship directly to your customers.

> **Status:** MVP. Functional store dashboard with mock data (30 products, 50 orders, 5 suppliers, 5 email campaigns). The AI assistant runs on built-in response generators and needs no API key.

![Build](https://img.shields.io/badge/build-passing-brightgreen)
![License](https://img.shields.io/badge/license-MIT-blue)
![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38bdf8?logo=tailwindcss)
![React](https://img.shields.io/badge/React-19-61dafb?logo=react)

---

## ✨ Features

- **📊 Dashboard Overview** — Revenue, profit, order volume, and conversion rate at a glance, a revenue chart, recent orders, and quick actions that jump to the AI Assistant, Products, and Analytics.
- **📦 Products** — A 30-product catalog across tech accessories, health & wellness, and home goods. Each product shows supplier cost, selling price, and computed profit margin, with category and status filters and a detail page.
- **🛒 Orders** — 50 realistic orders with live status tracking (pending → processing → shipped → delivered / cancelled), status filters, search, per-order stats, and a full order detail page with items, totals, and shipping address.
- **🚚 Suppliers** — Five fulfillment partners (AliExpress, CJDropshipping, Spocket, Zendrop, Printful) with platform, product count, rating, and connection status.
- **🤖 AI Assistant** — A built-in chat advisor that understands intents like *product descriptions*, *ad scripts* (TikTok / Facebook / Google), *trending products*, *analytics insights*, and *niche suggestions* — plus general dropshipping Q&A. Ships with one-click quick-action prompts.
- **📈 Analytics** — Conversion rate, average order value, return rate, top traffic channel, daily revenue, and three charts (revenue & profit, daily orders, traffic sources).
- **📧 Email System** — Five automated campaign templates: welcome series, order confirmation, shipping notification, abandoned cart recovery, and supplier outreach — each with subject line, HTML body, and open/click/send stats.
- **🌗 Dark Mode** — Full light/dark theme via `next-themes`, with a system-default toggle.

---

## 🛠 Tech Stack

| Layer      | Technology                                                         |
| ---------- | ------------------------------------------------------------------ |
| Framework  | [Next.js](https://nextjs.org) 16 (App Router) + React 19           |
| Language   | [TypeScript](https://www.typescriptlang.org) 5 (strict mode)       |
| Styling    | [Tailwind CSS](https://tailwindcss.com) 4 + `clsx`/`tailwind-merge` |
| Charts     | [Recharts](https://recharts.org) 2.15                               |
| Icons      | [lucide-react](https://lucide.dev)                                  |
| Themes     | [next-themes](https://github.com/pacocoursey/next-themes)           |
| Package Mgr| [bun](https://bun.sh) (also works with npm / yarn / pnpm)           |

---

## 🚀 Getting Started

### Prerequisites

- **Node.js 18.18+** (or newer) — required by Next.js
- **bun** — recommended package manager and script runner ([install bun](https://bun.sh/docs/installation))

### 1. Clone & install

```bash
git clone <your-repo-url> dropai
cd dropai
bun install
```

### 2. Environment variables

DropAI runs **fully out of the box with zero configuration** — all data is built-in mock data and the AI assistant uses built-in response generators, so **no API key is required**.

| Variable          | Required | Purpose                                                                    |
| ----------------- | -------- | -------------------------------------------------------------------------- |
| `OPENAI_API_KEY`  | No       | **Reserved** for future real-LLM integration. The mock fallback is the default and works today. |

To prepare for real-LLM support later, copy the template and add your key:

```bash
cp .env.example .env.local
```

### 3. Run the dev server

```bash
bun run dev
```

Open [http://localhost:3000](http://localhost:3000). The landing page is at `/`, and the dashboard starts at `/dashboard`.

### 4. Production build

```bash
bun run build   # type-checks + builds
bun run start   # serves the production build on :3000
```

### Useful scripts

| Script           | Command             | What it does                          |
| ---------------- | ------------------- | ------------------------------------- |
| `dev`            | `bun run dev`       | Start the Next.js dev server          |
| `build`          | `bun run build`     | Production build (with type checking) |
| `start`          | `bun run start`     | Serve the production build            |
| `lint`           | `bun run lint`      | Type-check the project (`tsc --noEmit`) |

---

## 📁 Project Structure

```
dropai/
├── src/
│   ├── app/                        # Next.js App Router — pages + API routes
│   │   ├── (marketing)/
│   │   │   ├── layout.tsx          # Marketing page layout
│   │   │   └── page.tsx            # 🏠 Landing page (/) — hero, features, how it works, CTA
│   │   ├── api/                    # REST endpoints (see API Routes below)
│   │   │   ├── ai/chat/route.ts    # POST /api/ai/chat — AI assistant
│   │   │   ├── analytics/route.ts  # GET  /api/analytics
│   │   │   ├── emails/route.ts     # GET  /api/emails
│   │   │   ├── orders/route.ts     # GET  /api/orders
│   │   │   ├── products/route.ts   # GET  /api/products
│   │   │   └── suppliers/route.ts  # GET  /api/suppliers
│   │   ├── dashboard/              # App shell + all dashboard pages
│   │   │   ├── layout.tsx          # Sidebar + header shell for /dashboard/*
│   │   │   ├── page.tsx            # 📊 Overview — KPIs, revenue chart, recent orders
│   │   │   ├── products/
│   │   │   │   ├── page.tsx        # 📦 Product catalog (30 products, filters)
│   │   │   │   └── [id]/page.tsx   # 🔍 Product detail (cost, price, margin, stock)
│   │   │   ├── orders/
│   │   │   │   ├── page.tsx        # 🛒 Order list (50 orders, status filter, search)
│   │   │   │   └── [id]/page.tsx   # 📄 Order detail (items, totals, shipping)
│   │   │   ├── suppliers/page.tsx  # 🚚 Fulfillment partners (5)
│   │   │   ├── ai-assistant/page.tsx  # 🤖 Chat UI with quick actions
│   │   │   ├── analytics/page.tsx  # 📈 3 charts + KPI cards
│   │   │   └── email/page.tsx      # 📧 Campaign templates + stats
│   │   ├── globals.css             # Tailwind entry + global styles
│   │   ├── layout.tsx              # Root layout — metadata, ThemeProvider
│   │   ├── robots.ts               # /robots.txt
│   │   └── sitemap.ts              # /sitemap.xml
│   ├── components/
│   │   ├── dashboard/              # Header, Sidebar, RevenueChart, StatsCard
│   │   └── ui/                     # Reusable Button, Card, Input
│   └── lib/
│       ├── ai/
│       │   └── prompts.ts          # 🤖 AI response generators (intents, prompts, copy)
│       ├── data.ts                 # 💾 TypeScript types + all mock data
│       └── utils.ts                # cn() — className merge helper
├── public/                         # Static assets (placeholder.svg, etc.)
├── .env.example                    # Optional env template (OPENAI_API_KEY)
├── package.json
├── tsconfig.json                   # Strict TypeScript config, @/* → src/*
├── next.config.ts
├── postcss.config.mjs
└── eslint.config.mjs
```

---

## 🔌 API Routes

All routes are defined under `src/app/api/` and return JSON. Data is currently served from in-memory mock data in `src/lib/data.ts`.

| Method | Route             | Description                                                                                     |
| ------ | ----------------- | ----------------------------------------------------------------------------------------------- |
| `GET`  | `/api/products`   | List all products. Optional query params: `category` (`tech` \| `health` \| `home`), `status` (`active` \| `draft` \| `archived`). Returns `{ products, total }`. Invalid values → `400`. |
| `GET`  | `/api/orders`     | List orders, newest first. Optional query params: `status` (`pending` \| `processing` \| `shipped` \| `delivered` \| `cancelled`), `search` (matches id, customer, or email). Returns `{ orders, total, stats }`. |
| `GET`  | `/api/suppliers`  | List suppliers. Optional query param: `status` (`connected` \| `disconnected`). Returns `{ suppliers, stats }` (total, connected, disconnected, totalProducts). |
| `GET`  | `/api/analytics`  | Store analytics summary: revenue, profit, orders, conversion rate, AOV, return rate, top channel, 7-day daily revenue, traffic sources. |
| `GET`  | `/api/emails`     | All email campaign templates. Returns `{ campaigns, total }`.                                  |
| `POST` | `/api/ai/chat`    | AI assistant chat. Accepts `{ messages: [{ role, content }] }` (Vercel AI SDK format) or legacy `{ message }`. Detects intent and returns `{ role: "assistant", content }`. |

### Example: `POST /api/ai/chat`

```bash
curl -X POST http://localhost:3000/api/ai/chat \
  -H "Content-Type: application/json" \
  -d '{"message": "Write a product description for wireless earbuds"}'
```

```json
{
  "role": "assistant",
  "content": "**NovaBuds Pro Wireless Earbuds — Product Description**\n\n..."
}
```

The assistant recognizes these intents (see `src/app/api/ai/chat/route.ts`):

- **Product description** — "Write a description for `<product>`" (category-aware: tech / health / home)
- **Ad script** — "Create a TikTok/Facebook/Google ad for `<product>`"
- **Trending products** — "What's trending in tech/health/home?"
- **Analytics insight** — "Analyze my conversion rate / revenue / profit / return rate / AOV / traffic"
- **Niche suggestion** — "Suggest a profitable niche"
- **General** — dropshipping guides (getting started, product research, marketing, suppliers, pricing, store optimization)

---

## 📄 Pages

| Route                        | Purpose                                                                                        |
| ---------------------------- | ---------------------------------------------------------------------------------------------- |
| `/`                          | Marketing landing page — hero, features, how-it-works, CTA.                                    |
| `/dashboard`                 | Overview: revenue, profit, orders, conversion rate, revenue chart, recent orders, quick actions. |
| `/dashboard/products`        | 30-product catalog with category/status filters.                                               |
| `/dashboard/products/[id]`   | Single product detail — cost, price, margin, stock, supplier, status.                          |
| `/dashboard/orders`          | 50 orders with status pills, status filters, search, and summary stats.                        |
| `/dashboard/orders/[id]`     | Order detail — items, subtotal, shipping, total, profit, customer address.                     |
| `/dashboard/suppliers`       | 5 fulfillment partners with ratings and connection status.                                     |
| `/dashboard/ai-assistant`    | AI chat advisor with quick-action prompts and markdown-style responses.                        |
| `/dashboard/analytics`       | KPI cards + 3 charts (revenue & profit, daily orders, traffic sources) + key metrics grid.     |
| `/dashboard/email`           | 5 campaign templates with open/click/send stats and status filters.                            |

---

## 🤝 Contributing

Contributions are welcome! Please read our [CONTRIBUTING.md](./CONTRIBUTING.md) first — it covers the workflow, code style, and how to add mock data or new AI intents.

Quick summary:

1. Fork the repo and create a feature branch.
2. Keep changes scoped and consistent with existing patterns (mock data in `src/lib/data.ts`, AI prompts in `src/lib/ai/prompts.ts`).
3. Run `bun run lint` (type-check) and `bun run build` before opening a PR.

---

## 📦 Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for Vercel, Node.js, and Docker deployment guides.

---

## 📄 License

[MIT](./LICENSE) © DropAI

---

<p align="center"><sub>Built with ❤️ by the DropAI team — AI-powered dropshipping, zero inventory.</sub></p>
