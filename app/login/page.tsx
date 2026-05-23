'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { Loader2, ArrowRight, Sparkles } from 'lucide-react'
import { useAuth, apiFetch } from '@/lib/auth'

export default function LoginPage() {
  const router = useRouter()
  const { setAuth } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    try {
      const res = await apiFetch('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ username: email, password }),
      })
      const payload = res.data || res
      if (payload.token) {
        setAuth(payload.token, payload.user)
        // If the JWT carries a tenant subdomain, redirect there. Otherwise
        // land on the marketing site — the subdomain middleware handles
        // tenant routing from the Host header.
        const sub = payload.user?.workspaceSubdomain
        if (sub) {
          window.location.href = `https://${sub}.buildlish.com`
        } else {
          router.push('/')
        }
      } else {
        throw new Error('Login response missing token')
      }
    } catch (err: any) {
      setError(err.message || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col">
      <header className="border-b border-white/[0.04]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14">
          <Link href="/" className="flex items-center gap-2">
            <img src="/logo-white.svg" alt="Buildlish" className="h-6" />
          </Link>
          <Link href="/signup" className="text-[13px] text-gray-400 hover:text-white">Create account</Link>
        </div>
      </header>

      <div className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-md">
          <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
            <div className="absolute top-[-300px] left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-brand-500/[0.08] rounded-full blur-[140px] animate-glow-pulse" />
          </div>

          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 bg-white/[0.04] border border-white/[0.08] rounded-full px-3.5 py-1 text-[12px] text-gray-300 mb-5">
              <Sparkles size={12} className="text-brand-400" />
              Welcome back
            </div>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2">
              Sign in to Buildlish
            </h1>
            <p className="text-[14px] text-gray-400">
              We'll route you to your workspace automatically.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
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
              <div className="flex items-center justify-between mb-2">
                <label className="text-[13px] font-medium text-gray-300">Password</label>
                <Link href="/forgot" className="text-[12px] text-gray-500 hover:text-white">
                  Forgot?
                </Link>
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Your password"
                autoComplete="current-password"
                className="w-full bg-white/[0.02] border border-white/[0.08] focus:border-white/[0.16] rounded-xl px-4 py-2.5 text-[14px] outline-none placeholder:text-gray-600"
              />
            </div>

            {error && (
              <div className="rounded-lg border border-red-500/30 bg-red-500/[0.06] text-red-300 text-[13px] px-3.5 py-2.5">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 bg-white text-[#09090b] font-semibold rounded-xl px-5 py-3 text-sm hover:bg-gray-200 disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
            >
              {loading ? <Loader2 size={15} className="animate-spin" /> : null}
              Sign in
              <ArrowRight size={15} />
            </button>

            <p className="text-[12px] text-gray-500 text-center pt-2">
              New here?{' '}
              <Link href="/signup" className="text-gray-300 hover:text-white underline">
                Create a workspace
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}
