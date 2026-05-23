# Buildlish Platform

The customer-facing landing page and SaaS portal for [Buildlish](https://github.com/buildlish/buildlish).

This repo is **separate from the framework**. It deploys independently (Vercel, Netlify, your own infra) and talks to a running Buildlish gateway over HTTP.

## Tech

- Next.js 15 (App Router)
- React 19
- Tailwind CSS
- Talks to the Buildlish gateway at `NEXT_PUBLIC_BUILDLISH_API_URL`

## Quick start

```bash
pnpm install
cp .env.example .env.local
# Edit .env.local — point NEXT_PUBLIC_BUILDLISH_API_URL at your gateway
pnpm dev
# → http://localhost:4000
```

## Project structure

```
app/         Next.js routes (App Router)
components/  Shared React components
lib/         Client-side helpers (API client, auth, etc.)
public/      Static assets
```

## Deployment

### Vercel (recommended)

```bash
vercel
```

Set the env vars in the Vercel dashboard:
- `NEXT_PUBLIC_BUILDLISH_API_URL` → your production gateway URL
- `JWT_SECRET` → the same secret your gateway uses

### Self-hosted

```bash
pnpm build
pnpm start    # listens on PORT (default 4000)
```

## Related

- **[buildlish/buildlish](https://github.com/buildlish/buildlish)** — the open-source framework this site is the landing page for.

## License

MIT
