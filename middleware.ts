import { NextRequest, NextResponse } from 'next/server'

/**
 * Subdomain router — turns one Next.js app into three logical surfaces:
 *
 *   buildlish.com             → marketing site (the root app/(marketing)/* routes)
 *   login.buildlish.com       → auth surface  (/login + /signup + /forgot + /welcome)
 *   <business>.buildlish.com  → that tenant's workspace (proxied to the gateway)
 *
 * Strategy:
 *   1. Read the Host header, strip port + the platform's apex domain
 *      (configurable via PLATFORM_DOMAIN env, defaults to buildlish.com).
 *   2. apex / "www" / no subdomain  →  rewrite to /(marketing)/...
 *   3. "login"                       →  rewrite to /(auth)/... so the auth pages
 *                                       live at login.buildlish.com/login etc.
 *   4. anything else (= a tenant slug) → proxy to the gateway with an
 *      X-Tenant-Subdomain header so the gateway resolves the right
 *      workspace. The gateway URL is set via NEXT_PUBLIC_BUILDLISH_API_URL.
 *
 * In local dev (Host = localhost:4000), nothing is rewritten — useful so
 * you can browse the marketing pages directly during development.
 */

const APEX = process.env.PLATFORM_DOMAIN || 'buildlish.com'
const APEX_HOSTS = new Set([APEX, `www.${APEX}`])
const AUTH_SUBDOMAIN = 'login'
const RESERVED = new Set([AUTH_SUBDOMAIN, 'www', 'api', 'admin', 'docs', 'status', 'app'])

export function middleware(req: NextRequest) {
  const url = req.nextUrl
  const hostHeader = req.headers.get('host') || ''
  const host = hostHeader.split(':')[0]!.toLowerCase()

  // Local dev passthrough — keep the dev loop simple.
  if (host === 'localhost' || host === '127.0.0.1' || host.endsWith('.local')) {
    return NextResponse.next()
  }

  // Apex / www → marketing (no rewrite needed; Next.js routes under
  // (marketing) are already served at /).
  if (APEX_HOSTS.has(host)) {
    return NextResponse.next()
  }

  // Extract subdomain. Anything not a *.buildlish.com host gets passed
  // through (e.g. a custom domain — handled by the cert layer).
  if (!host.endsWith(`.${APEX}`)) {
    return NextResponse.next()
  }
  const subdomain = host.slice(0, -1 * (`.${APEX}`.length))

  // login.buildlish.com → /(auth)/... routes
  if (subdomain === AUTH_SUBDOMAIN) {
    // The auth pages already live at /login, /signup, /welcome, /forgot.
    // Rewrite root to /login so login.buildlish.com lands on sign-in.
    if (url.pathname === '/') {
      const rewritten = url.clone()
      rewritten.pathname = '/login'
      return NextResponse.rewrite(rewritten)
    }
    return NextResponse.next()
  }

  // Reserved (api/admin/docs/etc.) — let Next.js handle it natively if
  // routes exist, otherwise 404.
  if (RESERVED.has(subdomain)) {
    return NextResponse.next()
  }

  // Tenant workspace — proxy to the gateway. The gateway resolves the
  // workspace by header and returns the right tenant's UI.
  const gateway = process.env.NEXT_PUBLIC_BUILDLISH_API_URL
  if (!gateway) {
    // Until the gateway is configured, show a helpful placeholder.
    const placeholder = url.clone()
    placeholder.pathname = '/welcome'
    placeholder.searchParams.set('subdomain', subdomain)
    return NextResponse.rewrite(placeholder)
  }

  const target = new URL(url.pathname + url.search, gateway)
  const res = NextResponse.rewrite(target)
  res.headers.set('x-tenant-subdomain', subdomain)
  return res
}

export const config = {
  matcher: [
    // Run on every request EXCEPT Next internals and static assets.
    '/((?!_next/|api/|favicon\\.ico|.*\\.svg|.*\\.png|.*\\.jpg|robots\\.txt|sitemap\\.xml).*)',
  ],
}
