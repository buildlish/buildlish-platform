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
    <div className="min-h-screen flex flex-col bg-white">
      <header className="border-b border-zinc-200/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14">
          <Link href="/" className="flex items-center gap-2">
            <img src="/logo.svg" alt="Buildlish" className="h-5 w-auto" />
          </Link>
          <Link href="/signup" className="text-[13px] text-zinc-600 hover:text-zinc-950">Create account</Link>
        </div>
      </header>

      <div className="flex-1 flex items-center justify-center px-4 py-10 relative overflow-hidden">
        <div className="absolute inset-0 -z-10 dot-grid pointer-events-none" />
        <div className="absolute left-1/2 top-[50%] -translate-x-1/2 -translate-y-1/2 w-[640px] h-[360px] prompt-halo -z-10 pointer-events-none" />

        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200/80 bg-white px-3 py-1 text-[12.5px] text-zinc-600 shadow-sm mb-5">
              <Sparkles size={12} className="text-violet-600" />
              <span className="font-semibold text-zinc-900">Welcome back</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-zinc-950 mb-2">
              Sign in to Buildlish
            </h1>
            <p className="text-[14px] text-zinc-600">
              We'll take you straight to your workspace.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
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
              <div className="flex items-center justify-between mb-2">
                <label className="text-[13px] font-medium text-zinc-700">Password</label>
                <Link href="/forgot" className="text-[12px] text-zinc-500 hover:text-zinc-950">
                  Forgot?
                </Link>
              </div>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Your password"
                autoComplete="current-password"
                className="w-full bg-white border border-zinc-200 focus:border-zinc-400 rounded-xl px-4 py-2.5 text-[14px] outline-none placeholder:text-zinc-400 shadow-sm"
              />
            </div>

            {error && (
              <div className="rounded-lg border border-red-200 bg-red-50 text-red-700 text-[13px] px-3.5 py-2.5">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 bg-zinc-950 text-white font-medium rounded-xl px-5 py-3 text-sm hover:bg-zinc-800 disabled:opacity-60 disabled:cursor-not-allowed transition-colors shadow-sm"
            >
              {loading ? <Loader2 size={15} className="animate-spin" /> : null}
              Sign in
              <ArrowRight size={15} />
            </button>

            <p className="text-[12px] text-zinc-500 text-center pt-2">
              New here?{' '}
              <Link href="/signup" className="text-zinc-700 hover:text-zinc-950 underline">
                Create a workspace
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  )
}
