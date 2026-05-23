'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import {
  Loader2, CheckCircle2, Sparkles, Database, Workflow, Bot, Globe, ArrowRight,
} from 'lucide-react'

interface Provisioning {
  prompt: string
  businessName: string
  subdomain: string
  email: string
}

const STEPS = [
  { id: 'parse',    label: 'Reading your business description',          icon: Sparkles },
  { id: 'models',   label: 'Generating data models',                      icon: Database },
  { id: 'workflows',label: 'Wiring workflows & AI agents',                icon: Workflow },
  { id: 'agents',   label: 'Provisioning your subdomain',                 icon: Globe },
  { id: 'ready',    label: 'Your workspace is ready',                     icon: Bot },
]

export default function WelcomePage() {
  const [ctx, setCtx] = useState<Provisioning | null>(null)
  const [step, setStep] = useState(0)

  useEffect(() => {
    if (typeof window === 'undefined') return
    const raw = sessionStorage.getItem('bl_provisioning')
    if (raw) {
      try { setCtx(JSON.parse(raw) as Provisioning) } catch {}
    }
    // Simulated step progression — wire to real provisioning API later
    const t1 = setTimeout(() => setStep(1), 1200)
    const t2 = setTimeout(() => setStep(2), 2600)
    const t3 = setTimeout(() => setStep(3), 4100)
    const t4 = setTimeout(() => setStep(4), 5600)
    return () => { [t1, t2, t3, t4].forEach(clearTimeout) }
  }, [])

  const done = step >= STEPS.length - 1
  const workspaceUrl = ctx ? `https://${ctx.subdomain}.buildlish.com` : 'https://your-business.buildlish.com'

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      {/* Background glow */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-brand-500/[0.10] rounded-full blur-[140px] animate-glow-pulse" />
      </div>

      <div className="w-full max-w-xl">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-white/[0.04] border border-white/[0.08] rounded-full px-3.5 py-1 text-[12px] text-gray-300 mb-5">
            <Sparkles size={12} className="text-brand-400" />
            Provisioning
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight mb-2">
            {done ? 'Your workspace is live' : `Building ${ctx?.businessName || 'your business'}…`}
          </h1>
          <p className="text-[14px] text-gray-400">
            {done
              ? 'Click below to open your new workspace.'
              : 'This usually takes under 60 seconds.'}
          </p>
        </div>

        {/* Step list */}
        <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-5 mb-6">
          <ul className="space-y-3">
            {STEPS.map((s, i) => {
              const Icon = s.icon
              const status = i < step ? 'done' : i === step ? 'active' : 'pending'
              return (
                <li key={s.id} className="flex items-center gap-3">
                  <div
                    className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center ${
                      status === 'done'
                        ? 'bg-emerald-500/15 text-emerald-400'
                        : status === 'active'
                        ? 'bg-brand-500/15 text-brand-400'
                        : 'bg-white/[0.04] text-gray-600'
                    }`}
                  >
                    {status === 'done' ? (
                      <CheckCircle2 size={15} />
                    ) : status === 'active' ? (
                      <Loader2 size={14} className="animate-spin" />
                    ) : (
                      <Icon size={14} />
                    )}
                  </div>
                  <span
                    className={`text-[14px] ${
                      status === 'done'
                        ? 'text-gray-300'
                        : status === 'active'
                        ? 'text-white'
                        : 'text-gray-500'
                    }`}
                  >
                    {s.label}
                  </span>
                </li>
              )
            })}
          </ul>
        </div>

        {/* CTA */}
        {done ? (
          <a
            href={workspaceUrl}
            className="w-full inline-flex items-center justify-center gap-2 bg-white text-[#09090b] font-semibold rounded-xl px-5 py-3 text-sm hover:bg-gray-200 transition-colors"
          >
            Open <span className="font-mono text-[13px]">{workspaceUrl.replace('https://', '')}</span>
            <ArrowRight size={15} />
          </a>
        ) : (
          <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] px-4 py-3 text-[12.5px] text-gray-500 text-center">
            <span className="font-mono text-gray-400">{ctx?.subdomain || 'your-business'}.buildlish.com</span>
            {' '} will be ready in a moment.
          </div>
        )}

        <p className="text-[12px] text-gray-500 text-center mt-6">
          <Link href="/" className="hover:text-white underline">Return home</Link>
        </p>
      </div>
    </div>
  )
}
