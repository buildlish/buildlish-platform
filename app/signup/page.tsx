'use client'

import { Suspense, useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Sparkles, Loader2, ArrowRight, Globe } from 'lucide-react'

export default function SignupPageWrapper() {
  return (
    <Suspense fallback={
      <div className="min-h-screen flex items-center justify-center bg-white">
        <Loader2 className="animate-spin text-violet-600" />
      </div>
    }>
      <SignupPage />
    </Suspense>
  )
}

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 40)
}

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

  useEffect(() => {
    if (typeof window === 'undefined') return
    const stashed = sessionStorage.getItem('bl_prompt')
    if (stashed) setPrompt(stashed)
  }, [])

  useEffect(() => {
    if (!subdomainTouched) setSubdomain(slugify(businessName))
  }, [businessName, subdomainTouched])

  const subdomainValid = /^[a-z0-9](?:[a-z0-9-]{1,38}[a-z0-9])?$/.test(subdomain)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!prompt.trim()) return setError('Tell us what your business does first.')
    if (!businessName.trim()) return setError('Pick a name for your workspace.')
    if (!subdomainValid) return setError('Workspace address must be lowercase letters, numbers, or dashes (3–40 characters).')
    if (!email.includes('@')) return setError('Enter a valid email.')
    if (password.length < 8) return setError('Password must be at least 8 characters.')

    setSubmitting(true)
    try {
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
    <div className="min-h-screen flex flex-col bg-white">
      <header className="border-b border-zinc-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14">
          <Link href="/" className="flex items-center gap-2">
            <img src="/logo.svg" alt="Buildlish" className="h-5 w-auto" />
          </Link>
          <Link href="/login" className="text-[13px] text-zinc-600 hover:text-zinc-950">Sign in</Link>
        </div>
      </header>

      <div className="flex-1 flex items-center justify-center px-4 py-10 relative overflow-hidden">
        <div className="absolute inset-0 -z-10 dot-grid pointer-events-none" />
        <div className="absolute left-1/2 top-[40%] -translate-x-1/2 -translate-y-1/2 w-[700px] h-[360px] prompt-halo -z-10 pointer-events-none" />

        <div className="w-full max-w-xl">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200/80 bg-white px-3 py-1 text-[12.5px] text-zinc-600 shadow-sm mb-5">
              <Sparkles size={12} className="text-violet-600" />
              <span className="font-semibold text-zinc-900">Set up your workspace</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-zinc-950 mb-2">
              Let's build your business
            </h1>
            <p className="text-[14px] text-zinc-600">
              Free forever for one business · No credit card required
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-[13px] font-medium text-zinc-700 mb-2">
                What does your business do?
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                rows={3}
                placeholder="A boutique car dealership with 30 vehicles, customer leads, and financing quotes…"
                className="w-full bg-white border border-zinc-200 focus:border-zinc-400 rounded-xl px-4 py-3 text-[14px] outline-none placeholder:text-zinc-400 resize-none shadow-sm"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[13px] font-medium text-zinc-700 mb-2">Business name</label>
                <input
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="Acme Cars"
                  className="w-full bg-white border border-zinc-200 focus:border-zinc-400 rounded-xl px-4 py-2.5 text-[14px] outline-none placeholder:text-zinc-400 shadow-sm"
                />
              </div>
              <div>
                <label className="block text-[13px] font-medium text-zinc-700 mb-2">Workspace address</label>
                <div className="flex items-stretch rounded-xl bg-white border border-zinc-200 focus-within:border-zinc-400 overflow-hidden shadow-sm">
                  <input
                    value={subdomain}
                    onChange={(e) => { setSubdomain(slugify(e.target.value)); setSubdomainTouched(true) }}
                    placeholder="acme-cars"
                    className="flex-1 min-w-0 bg-transparent px-3 py-2.5 text-[14px] outline-none placeholder:text-zinc-400 font-mono text-zinc-900"
                  />
                  <div className="flex items-center px-3 text-[12.5px] text-zinc-500 bg-zinc-50 border-l border-zinc-200">
                    .buildlish.com
                  </div>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[13px] font-medium text-zinc-700 mb-2">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                  className="w-full bg-white border border-zinc-200 focus:border-zinc-400 rounded-xl px-4 py-2.5 text-[14px] outline-none placeholder:text-zinc-400 shadow-sm"
                />
              </div>
              <div>
                <label className="block text-[13px] font-medium text-zinc-700 mb-2">Password</label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="At least 8 characters"
                  autoComplete="new-password"
                  className="w-full bg-white border border-zinc-200 focus:border-zinc-400 rounded-xl px-4 py-2.5 text-[14px] outline-none placeholder:text-zinc-400 shadow-sm"
                />
              </div>
            </div>

            {error && (
              <div className="rounded-lg border border-red-200 bg-red-50 text-red-700 text-[13px] px-3.5 py-2.5">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={submitting}
              className="w-full inline-flex items-center justify-center gap-2 bg-zinc-950 text-white font-medium rounded-xl px-5 py-3 text-sm hover:bg-zinc-800 disabled:opacity-60 disabled:cursor-not-allowed transition-colors shadow-sm"
            >
              {submitting ? <Loader2 size={15} className="animate-spin" /> : <Sparkles size={15} />}
              Open my workspace
              <ArrowRight size={15} />
            </button>

            <p className="text-[12px] text-zinc-500 text-center">
              <Globe size={11} className="inline align-text-bottom mr-1" />
              Your workspace will go live at{' '}
              <span className="text-zinc-900 font-mono">
                {subdomain || 'your-business'}.buildlish.com
              </span>
            </p>

            <p className="text-[12px] text-zinc-500 text-center">
              Already have an account?{' '}
              <Link href="/login" className="text-zinc-700 hover:text-zinc-950 underline">
                Sign in
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}
