'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { ArrowUp, Sparkles, Loader2, Users, Receipt, Workflow, Bot } from 'lucide-react'

const EXAMPLES = [
  'A boutique car dealership with 30 vehicles, customer leads, financing quotes, and a place for buyers to track their order',
  'A medical clinic with patients, appointments, prescriptions, and reminders',
  'A consulting practice that bills by the hour with time tracking, retainers, and Stripe invoicing',
  'A coffee subscription business: products, recurring billing, online storefront',
  'A property-management firm with units, tenants, leases, rent collection, and maintenance requests',
  'A non-profit with donors, grants, programs, and impact reports',
]

const TICKER = [
  { icon: Users,    label: 'Customers & leads' },
  { icon: Receipt,  label: 'Invoices' },
  { icon: Workflow, label: 'Workflows' },
  { icon: Bot,      label: 'Your AI assistant' },
]

const fadeUp = {
  hidden:  { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.12, duration: 0.55, ease: [0.22, 1, 0.36, 1] as const },
  }),
}

export function PromptHero() {
  const [value, setValue] = useState('')
  const [pending, startTransition] = useTransition()
  const router = useRouter()

  const submit = (text: string) => {
    const trimmed = text.trim()
    if (!trimmed || pending) return
    if (typeof window !== 'undefined') sessionStorage.setItem('bl_prompt', trimmed)
    startTransition(() => router.push('/signup'))
  }

  return (
    <section
      id="prompt"
      className="relative pt-28 sm:pt-36 pb-20 sm:pb-28 overflow-hidden"
    >
      <div className="absolute inset-0 -z-10 dot-grid pointer-events-none" />
      <div className="absolute left-1/2 top-[42%] -translate-x-1/2 -translate-y-1/2 w-[820px] h-[420px] prompt-halo -z-10 pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        {/* ── Eyebrow ── */}
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="flex justify-center mb-6"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200/80 bg-white px-3 py-1 text-[12.5px] text-zinc-600 shadow-sm">
            <Sparkles size={12} className="text-violet-600" />
            <span className="font-semibold text-zinc-900">Describe it. Run it.</span>
            <span className="text-zinc-300">·</span>
            <span>Live in 60 seconds</span>
          </div>
        </motion.div>

        {/* ── Hook headline ── */}
        <motion.h1
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="text-[clamp(2.5rem,7vw,5.25rem)] font-semibold tracking-[-0.035em] leading-[1.02] text-zinc-950"
        >
          Describe your business.
          <br />
          <span className="relative inline-block">
            <span className="bg-gradient-to-r from-violet-600 via-indigo-600 to-emerald-500 bg-clip-text text-transparent">
              Open for business tonight.
            </span>
            <span
              aria-hidden
              className="absolute -bottom-1 left-0 right-0 h-[6px] bg-gradient-to-r from-violet-200/60 via-indigo-200/40 to-emerald-200/40 blur-md"
            />
          </span>
        </motion.h1>

        {/* ── Sub-hook ── */}
        <motion.p
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-6 text-[17px] sm:text-[18px] text-zinc-600 max-w-2xl mx-auto leading-relaxed"
        >
          Tell Buildlish what you do in plain English. We set up{' '}
          <span className="text-zinc-900 font-medium">your customers, your products, your invoices, your workflows, and your AI assistant</span>{' '}
          — live at <span className="font-mono text-zinc-900">yourbusiness.buildlish.com</span> in under a minute.
          No setup. No training. No code.
        </motion.p>

        {/* ── The prompt: the centerpiece ── */}
        <motion.div
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-12 mx-auto max-w-3xl"
        >
          <form
            onSubmit={(e) => {
              e.preventDefault()
              submit(value)
            }}
            className="relative group"
          >
            <div className="pointer-events-none absolute -inset-[2px] rounded-[22px] bg-gradient-to-r from-violet-400/35 via-indigo-400/25 to-emerald-400/25 opacity-50 blur-md transition-opacity duration-300 group-focus-within:opacity-100" />

            <div className="relative rounded-[20px] bg-white border border-zinc-200 group-focus-within:border-zinc-300 shadow-[0_8px_30px_-12px_rgba(0,0,0,0.12)]">
              <div className="flex items-center justify-between gap-2 px-4 pt-3.5 text-[11px] uppercase tracking-[0.14em] text-zinc-400">
                <span className="font-medium">What kind of business?</span>
                <span className="hidden sm:inline">Press Enter ↵ to start</span>
              </div>

              <textarea
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    submit(value)
                  }
                }}
                placeholder="A boutique car dealership with 30 vehicles, leads, financing quotes, and a place for buyers to track their order…"
                rows={3}
                className="w-full bg-transparent text-[16px] sm:text-[17px] leading-relaxed text-zinc-900 placeholder:text-zinc-400 px-4 pt-2 pb-3 pr-14 resize-none outline-none"
              />

              <motion.button
                type="submit"
                disabled={!value.trim() || pending}
                whileHover={!value.trim() || pending ? {} : { scale: 1.05 }}
                whileTap={!value.trim() || pending ? {} : { scale: 0.95 }}
                aria-label="Build my business"
                className="absolute bottom-3 right-3 inline-flex items-center justify-center w-11 h-11 rounded-xl bg-zinc-950 text-white disabled:bg-zinc-200 disabled:text-zinc-400 disabled:cursor-not-allowed transition-colors shadow-sm"
              >
                {pending ? <Loader2 size={17} className="animate-spin" /> : <ArrowUp size={17} strokeWidth={2.4} />}
              </motion.button>
            </div>
          </form>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            <span className="text-[12px] text-zinc-400 mr-1">Try:</span>
            {EXAMPLES.slice(0, 3).map((ex) => (
              <button
                key={ex}
                type="button"
                onClick={() => setValue(ex)}
                className="text-[12.5px] text-zinc-600 hover:text-zinc-900 bg-white hover:bg-zinc-50 border border-zinc-200 hover:border-zinc-300 rounded-full px-3 py-1.5 transition-colors max-w-[32ch] truncate text-start"
              >
                {ex}
              </button>
            ))}
          </div>

          <p className="text-[12px] text-zinc-500 mt-5">
            Free forever for one business · No credit card · Cancel anytime
          </p>
        </motion.div>

        {/* ── Promise ticker ── */}
        <motion.div
          custom={4}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="mt-14 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-[12.5px] text-zinc-500"
        >
          <span className="font-medium text-zinc-700">Yours, the moment you press Enter:</span>
          {TICKER.map(({ icon: Icon, label }) => (
            <span key={label} className="inline-flex items-center gap-1.5">
              <Icon size={13} className="text-zinc-400" /> {label}
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
