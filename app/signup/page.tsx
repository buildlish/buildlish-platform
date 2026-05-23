'use client'

import { Suspense, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Sparkles, Loader2, ArrowRight, Globe } from 'lucide-react'

export default function SignupPageWrapper() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="animate-spin text-brand-400" />
      </div>
    }>
      <SignupPage />
    </Suspense>
  )
}

// ─── Helpers ───────────────────────────────────────────────

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40)
}

// ─── The page ──────────────────────────────────────────────

function SignupPage() {
  const router = useRouter()

  const [prompt, setPrompt] = useState('')
  const [businessName, setBusinessName] = useState('')
  const [subdomain, setSubdomain] = useState('')
  const [subdomainTouched, setSubdomainTouched] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Pull the prompt the visitor typed on the homepage if it was stashed
  useEffect(() => {
    if (typeof window === 'undefined') return
    const stashed = sessionStorage.getItem('bl_prompt')
    if (stashed) setPrompt(stashed)
  }, [])

  // Auto-derive subdomain from business name until the user edits it
  useEffect(() => {
    if (!subdomainTouched) setSubdomain(slugify(businessName))
  }, [businessName, subdomainTouched])

  const subdomainValid = /^[a-z0-9](?:[a-z0-9-]{1,38}[a-z0-9])?$/.test(subdomain)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!prompt.trim()) return setError('Tell us what your business does first.')
    if (!businessName.trim()) return setError('Pick a name for your workspace.')
    if (!subdomainValid) return setError('Subdomain must be lowercase letters, numbers, or dashes (3–40 chars).')
    if (!email.includes('@')) return setError('Enter a valid email.')
    if (password.length < 8) return setError('Password must be at least 8 characters.')

    setSubmitting(true)
    try {
      // Stash the provisioning context for the welcome screen — the real
      // provisioning API (POST /api/workspaces/provision) is built next.
      if (typeof window !== 'undefined') {
        sessionStorage.setItem(
          'bl_provisioning',
          JSON.stringify({ prompt, businessName, subdomain, email }),
        )
        sessionStorage.removeItem('bl_prompt')
      }
      router.push('/welcome')
    } catch (err: any) {
      setError(err.message || 'Something went wrong. Please try again.')
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Minimal nav */}
      <header className="border-b border-white/[0.04]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14">
          <Link href="/" className="flex items-center gap-2">
            <img src="/logo-white.svg" alt="Buildlish" className="h-6" />
          </Link>
          <Link href="/login" className="text-[13px] text-gray-400 hover:text-white">Sign in</Link>
        </div>
      </header>

      <div className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-xl">
          {/* Heading */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-white/[0.04] border border-white/[0.08] rounded-full px-3.5 py-1 text-[12px] text-gray-300 mb-5">
              <Sparkles size={12} className="text-brand-400" />
              Provision your workspace
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2">
              Let's build your business
            </h1>
            <p className="text-[14px] text-gray-400">
              Free forever for one business · No credit card required
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* The prompt — locked unless user wants to edit */}
            <div>
              <label className="block text-[13px] font-medium text-gray-300 mb-2">
                What does your business do?
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                rows={3}
                placeholder="A car dealership with 30 vehicles, lead pipeline, financing quotes…"
                className="w-full bg-white/[0.02] border border-white/[0.08] focus:border-white/[0.16] rounded-xl px-4 py-3 text-[14px] outline-none placeholder:text-gray-600 resize-none"
              />
            </div>

            {/* Business name + subdomain */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[13px] font-medium text-gray-300 mb-2">Business name</label>
                <input
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="Acme Cars"
                  className="w-full bg-white/[0.02] border border-white/[0.08] focus:border-white/[0.16] rounded-xl px-4 py-2.5 text-[14px] outline-none placeholder:text-gray-600"
                />
              </div>
              <div>
                <label className="block text-[13px] font-medium text-gray-300 mb-2">Workspace URL</label>
                <div className="flex items-stretch rounded-xl bg-white/[0.02] border border-white/[0.08] focus-within:border-white/[0.16] overflow-hidden">
                  <input
                    value={subdomain}
                    onChange={(e) => { setSubdomain(slugify(e.target.value)); setSubdomainTouched(true) }}
                    placeholder="acme-cars"
                    className="flex-1 min-w-0 bg-transparent px-3 py-2.5 text-[14px] outline-none placeholder:text-gray-600 font-mono"
                  />
                  <div className="flex items-center px-3 text-[12.5px] text-gray-500 bg-white/[0.02] border-l border-white/[0.06]">
                    .buildlish.com
                  </div>
                </div>
              </div>
            </div>

            {/* Email + password */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[13px] font-medium text-gray-300 mb-2">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                  className="w-full bg-white/[0.02] border border-white/[0.08] focus:border-white/[0.16] rounded-xl px-4 py-2.5 text-[14px] outline-none placeholder:text-gray-600"
                />
              </div>
              <div>
                <label className="block text-[13px] font-medium text-gray-300 mb-2">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 8 characters"
                  autoComplete="new-password"
                  className="w-full bg-white/[0.02] border border-white/[0.08] focus:border-white/[0.16] rounded-xl px-4 py-2.5 text-[14px] outline-none placeholder:text-gray-600"
                />
              </div>
            </div>

            {error && (
              <div className="rounded-lg border border-red-500/30 bg-red-500/[0.06] text-red-300 text-[13px] px-3.5 py-2.5">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 bg-white text-[#09090b] font-semibold rounded-xl px-5 py-3 text-sm hover:bg-gray-200 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
            >
              {submitting ? <Loader2 size={15} className="animate-spin" /> : <Sparkles size={15} />}
              Build my workspace
              <ArrowRight size={15} />
            </button>

            <p className="text-[12px] text-gray-500 text-center">
              <Globe size={11} className="inline align-text-bottom mr-1" />
              Your workspace will go live at{' '}
              <span className="text-gray-300 font-mono">
                {subdomain || 'your-business'}.buildlish.com
              </span>
            </p>

            <p className="text-[12px] text-gray-500 text-center">
              Already have an account?{' '}
              <Link href="/login" className="text-gray-300 hover:text-white underline">
                Sign in
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}
