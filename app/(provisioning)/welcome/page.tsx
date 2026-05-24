'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import {
  Loader2, CheckCircle2, Sparkles, Users, Workflow, Bot, Globe, ArrowRight,
} from 'lucide-react'

interface Provisioning {
  prompt: string
  businessName: string
  subdomain: string
  email: string
}

const STEPS = [
  { id: 'parse',     label: 'Reading your business description', icon: Sparkles },
  { id: 'setup',     label: 'Setting up your customers & products', icon: Users },
  { id: 'workflows', label: 'Connecting workflows & your AI assistant', icon: Workflow },
  { id: 'agents',    label: 'Opening your private workspace', icon: Globe },
  { id: 'ready',     label: 'You’re open for business', icon: Bot },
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
    const t1 = setTimeout(() => setStep(1), 1200)
    const t2 = setTimeout(() => setStep(2), 2600)
    const t3 = setTimeout(() => setStep(3), 4100)
    const t4 = setTimeout(() => setStep(4), 5600)
    return () => { [t1, t2, t3, t4].forEach(clearTimeout) }
  }, [])

  const done = step >= STEPS.length - 1
  const workspaceUrl = ctx ? `https://${ctx.subdomain}.buildlish.com` : 'https://your-business.buildlish.com'

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-white relative overflow-hidden">
      <div className="absolute inset-0 -z-10 dot-grid pointer-events-none" />
      <div className="absolute left-1/2 top-[40%] -translate-x-1/2 -translate-y-1/2 w-[700px] h-[420px] prompt-halo -z-10 pointer-events-none" />

      <div className="w-full max-w-xl">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200/80 bg-white px-3 py-1 text-[12.5px] text-zinc-600 shadow-sm mb-5">
            <Sparkles size={12} className="text-violet-600" />
            <span className="font-semibold text-zinc-900">{done ? 'Ready' : 'Setting up'}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-zinc-950 mb-2">
            {done ? 'Your workspace is live' : `Building ${ctx?.businessName || 'your business'}…`}
          </h1>
          <p className="text-[14px] text-zinc-600">
            {done
              ? 'Click below to open your new workspace.'
              : 'This usually takes under 60 seconds.'}
          </p>
        </div>

        <div className="card-soft p-5 mb-6">
          <ul className="space-y-3">
            {STEPS.map((s, i) => {
              const Icon = s.icon
              const status = i < step ? 'done' : i === step ? 'active' : 'pending'
              return (
                <li key={s.id} className="flex items-center gap-3">
                  <div
                    className={[
                      'shrink-0 w-7 h-7 rounded-full flex items-center justify-center ring-1',
                      status === 'done'
                        ? 'bg-emerald-50 text-emerald-600 ring-emerald-200'
                        : status === 'active'
                        ? 'bg-violet-50 text-violet-700 ring-violet-200'
                        : 'bg-zinc-50 text-zinc-400 ring-zinc-200',
                    ].join(' ')}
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
                    className={[
                      'text-[14px]',
                      status === 'done'
                        ? 'text-zinc-600'
                        : status === 'active'
                        ? 'text-zinc-950 font-medium'
                        : 'text-zinc-400',
                    ].join(' ')}
                  >
                    {s.label}
                  </span>
                </li>
              )
            })}
          </ul>
        </div>

        {done ? (
          <a
            href={workspaceUrl}
            className="w-full inline-flex items-center justify-center gap-2 bg-zinc-950 text-white font-medium rounded-xl px-5 py-3 text-sm hover:bg-zinc-800 transition-colors shadow-sm"
          >
            Open <span className="font-mono text-[13px]">{workspaceUrl.replace('https://', '')}</span>
            <ArrowRight size={15} />
          </a>
        ) : (
          <div className="card-soft px-4 py-3 text-[12.5px] text-zinc-600 text-center">
            <span className="font-mono text-zinc-950">{ctx?.subdomain || 'your-business'}.buildlish.com</span>
            {' '} will be ready in a moment.
          </div>
        )}

        <p className="text-[12px] text-zinc-500 text-center mt-6">
          <Link href="/" className="hover:text-zinc-950 underline">Return home</Link>
        </p>
      </div>
    </div>
  )
}
