# Deploying DropAI

DropAI is a standard Next.js (App Router) application. Any platform that supports Next.js works. This guide covers **Vercel** (recommended), **a plain Node.js server**, and **Docker**.

> **TL;DR:** `bun install && bun run build && bun run start`. No environment variables are required — the app runs entirely on built-in mock data and a local AI response engine.

---

## Before You Deploy

1. **Build locally** to verify everything compiles:

   ```bash
   bun install
   bun run build
   ```

2. **Smoke-test the production build:**

   ```bash
   bun run start
   # open http://localhost:3000 and /dashboard
   ```

3. **Environment variables** — none are required. If you later enable real LLM integration, add `OPENAI_API_KEY` to your platform's environment settings (see `.env.example`). The app degrades gracefully to its built-in mock AI without it.

---

## Option 1: Vercel (Recommended)

DropAI is built for Vercel — zero-config deployment.

### With the Vercel CLI

```bash
npm i -g vercel
vercel        # preview deployment
vercel --prod # production deployment
```

### With Git integration

1. Push the repo to GitHub/GitLab/Bitbucket.
2. In Vercel, **Add New Project** → import the repo.
3. Framework preset: **Next.js** (auto-detected).
4. Build command: `next build` (or `bun run build`), output directory: default.
5. Add any env vars (e.g. `OPENAI_API_KEY`) under **Settings → Environment Variables** — optional.
6. Deploy. 🎉

### Vercel notes

- The app is fully static-friendly; there is no database or long-running server, so serverless functions (`src/app/api/*`) work out of the box.
- Optional: enable **Incremental Static Regeneration / caching** later if you add real data sources.
- `robots.ts` and `sitemap.ts` are already wired — update the `https://dropai.app` base URL in `src/app/layout.tsx`, `src/app/robots.ts`, and `src/app/sitemap.ts` to your real domain.

---

## Option 2: Node.js Server (any host)

For a VPS, Cloud VM, or bare-metal host with Node.js 18.18+:

```bash
# 1. Get the code
git clone <your-repo-url> dropai
cd dropai

# 2. Install and build
bun install --production
bun run build

# 3. Serve the production build (defaults to port 3000)
bun run start
```

To run on a custom port or in the background:

```bash
PORT=8080 bun run start          # custom port
setsid nohup bun run start > /tmp/dropai.log 2>&1 &   # background, detached
```

### Reverse proxy (recommended for production)

Put the app behind nginx or Caddy and terminate TLS there:

```nginx
# nginx example
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection "upgrade";
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

---

## Option 3: Docker

A minimal Dockerfile is all you need — the image builds the app and runs it on port 3000:

```dockerfile
# Dockerfile
FROM oven/bun:1 AS build
WORKDIR /app
COPY package.json bun.lock ./
RUN bun install
COPY . .
RUN bun run build

FROM oven/bun:1
WORKDIR /app
COPY --from=build /app/.next ./.next
COPY --from=build /app/public ./public
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/package.json ./package.json
COPY --from=build /app/next.config.ts ./next.config.ts
EXPOSE 3000
CMD ["bun", "run", "start"]
```

```bash
docker build -t dropai .
docker run -d -p 3000:3000 --name dropai dropai
```

---

## Post-Deployment Checklist

- [ ] Landing page (`/`) loads and links to `/dashboard`.
- [ ] All 7 dashboard sections render: overview, products, orders, suppliers, AI assistant, analytics, email.
- [ ] API routes respond: `/api/products`, `/api/orders`, `/api/suppliers`, `/api/analytics`, `/api/emails`, and `POST /api/ai/chat`.
- [ ] Dark mode toggle works.
- [ ] `robots.txt` and `sitemap.xml` serve at `/robots.txt` and `/sitemap.xml` (update domain in source first).
- [ ] Domain + HTTPS configured (Vercel does this automatically).

---

## Troubleshooting

| Symptom                                        | Fix                                                                 |
| ---------------------------------------------- | ------------------------------------------------------------------- |
| `PORT` not honored                             | Set it at runtime: `PORT=8080 bun run start` (or in Vercel env).    |
| 404 on dynamic routes after deploy             | Rebuild with `bun run build`; ensure `[id]` folders kept their brackets in git. |
| "Blocked request" / host-allowlist error       | Next.js is validating the Host header — set the correct domain or disable `allowedDevOrigins`/host checks. |
| Build fails on low-memory machines             | Add `--max-old-space-size` for the build, or build locally and deploy the `.next` output. |
| AI assistant feels slow / returns mock text    | Expected — responses are generated locally. Add `OPENAI_API_KEY` when real-LLM integration ships. |
