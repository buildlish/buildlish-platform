# Buildlish Platform

> The customer-facing site, signup, and multi-tenant routing layer for
> [Buildlish](https://github.com/buildlish/buildlish) — the agentic ERP.

This repo serves three things from a single Next.js app:

| Host | Surface | Source |
| --- | --- | --- |
| **buildlish.com** | Marketing + prompt | `app/(marketing)/*` |
| **login.buildlish.com** | Auth (sign in / up) | `app/login`, `app/signup` |
| **{business}.buildlish.com** | Tenant workspace | proxied to the gateway by middleware |

Subdomain routing happens in [`middleware.ts`](./middleware.ts) — one
process, three surfaces, no extra deployments.

---

## The product story

**Prompt to Business.** A non-technical operator writes a sentence
("a car dealership with 30 vehicles, financing, and a service desk") and
Buildlish provisions a working ERP — models, REST API, GraphQL, MCP
tools, AI agents, workflows — at a subdomain they own.

This repo is the front door:

1. **Landing** — explains the wedge and competition (vs ClickUp / Notion / Airtable / Odoo / Lovable)
2. **Pricing** — Open Source · Cloud · Enterprise
3. **Signup** — captures the prompt + business name + reserves the subdomain
4. **Welcome** — shows the provisioning steps as the gateway boots the workspace
5. **Login** — issues the JWT and redirects to the tenant subdomain

The actual provisioning lives in the gateway repo at
`POST /api/v1/workspaces/provision` (built next).

---

## Quick start

```bash
pnpm install
cp .env.example .env.local
# Edit .env.local — point at your running gateway
pnpm dev
# → http://localhost:4000
```

Marketing pages are served directly at `/`. Auth surfaces are at
`/login`, `/signup`, and `/welcome`. To test subdomain routing locally,
edit `/etc/hosts`:

```
127.0.0.1   buildlish.local
127.0.0.1   login.buildlish.local
127.0.0.1   acme.buildlish.local
```

…then `PLATFORM_DOMAIN=buildlish.local pnpm dev` and visit any of those
hosts on port 4000.

---

## Routes

```
app/
├── (marketing)/
│   ├── page.tsx                ← Landing (PromptHero + How + Compare teaser + CTA)
│   ├── pricing/page.tsx        ← 3-tier pricing
│   └── compare/
│       ├── page.tsx            ← Hub of all comparisons
│       ├── clickup/page.tsx
│       ├── notion/page.tsx
│       ├── airtable/page.tsx
│       ├── odoo/page.tsx
│       └── lovable/page.tsx
├── (provisioning)/
│   └── welcome/page.tsx        ← Post-signup "we're building your workspace" screen
├── login/page.tsx              ← Sign-in form, posts to gateway /api/auth/login
├── signup/page.tsx             ← Prompt + business name + subdomain + email/password
├── layout.tsx                  ← Root HTML
└── globals.css                 ← Tailwind + animations
```

## Components

```
components/
├── marketing/      Nav · HowItWorks · WhatYouGet · ComparisonTeaser
│                   CTA · Footer · VsTable · VsLayout
└── prompt/         PromptHero (the centerpiece)
```

---

## Environment

```bash
# The gateway your platform talks to for auth, provisioning, and
# tenant workspace proxying.
NEXT_PUBLIC_BUILDLISH_API_URL=http://localhost:3000

# Apex domain the subdomain middleware uses. Override in dev to
# something like buildlish.local for /etc/hosts testing.
PLATFORM_DOMAIN=buildlish.com

# JWT secret — must match the gateway's so issued tokens are accepted
# by both. Generate with: openssl rand -hex 32
JWT_SECRET=change-me-generate-with-openssl-rand-hex-32

# Port Next.js binds to (Vercel ignores this).
PORT=4000
```

---

## Multi-tenant architecture

Each customer gets their own subdomain. There are three reasonable
deployment topologies; this repo doesn't pin you to one:

1. **Shared gateway, row-level isolation** — the simplest. One Buildlish
   gateway, one Postgres, every tenant's data tagged with `tenant_id`.
   Middleware sends an `X-Tenant-Subdomain` header; the gateway resolves
   the tenant from it. **Recommended to start.**

2. **Shared gateway, schema-per-tenant** — same gateway process,
   different Postgres schemas. The gateway already supports
   `TENANT_STRATEGY=database` for this.

3. **Container-per-tenant** — each customer gets a dedicated gateway
   container (Vercel-style isolation). Highest cost, strongest isolation;
   only enterprise tier.

Whichever you pick, the only thing this repo needs to know is the
gateway's URL — the rest is handled server-side.

---

## Deployment

**Vercel** (recommended):

```bash
vercel
```

Set in the Vercel dashboard:

- `NEXT_PUBLIC_BUILDLISH_API_URL` → your production gateway
- `PLATFORM_DOMAIN` → `buildlish.com` (or your apex)
- `JWT_SECRET` → matches the gateway's
- Wildcard DNS for `*.buildlish.com` pointing to Vercel

**Self-hosted**:

```bash
pnpm build
pnpm start    # listens on PORT (default 4000)
```

Make sure your reverse proxy passes the `Host` header through unchanged
so middleware can see the subdomain.

---

## License

MIT — same as the gateway.
