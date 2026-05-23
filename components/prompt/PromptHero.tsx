'use client'

import { useState, useTransition } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { ArrowUp, Sparkles, Database, Loader2 } from 'lucide-react'

const EXAMPLES = [
  'A boutique car dealership with 30 vehicles, leads, financing, and service appointments',
  'A medical clinic with patients, appointments, prescriptions, and HIPAA-style audit logs',
  'A consulting agency that bills hourly with time tracking, retainers, and Stripe invoicing',
  'A coffee subscription business: products, recurring billing, Shopify-style storefront',
  'A property-management firm with units, tenants, leases, rent collection, and maintenance tickets',
  'A non-profit with donors, grants, programs, and impact reports',
]

// Stagger entry: badge (i=0) → heading (1) → subtext (2) → prompt card (3) → chips (4)
const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.15, duration: 0.6, ease: [0.22, 1, 0.36, 1] as const },
  }),
}

export function PromptHero() {
  const [value, setValue] = useState('')
  const [pending, startTransition] = useTransition()
  const router = useRouter()

  const submit = (text: string) => {
    const trimmed = text.trim()
    if (!trimmed || pending) return
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('bl_prompt', trimmed)
    }
    startTransition(() => {
      router.push('/signup')
    })
  }

  return (
    <section id="prompt" className="relative pt-32 sm:pt-40 pb-16 sm:pb-20">
      {/* ── Ambient background ── */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-[-300px] left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-brand-500/[0.10] rounded-full blur-[150px] animate-glow-pulse" />
        <div
          className="absolute top-[50px] right-[-200px] w-[500px] h-[500px] bg-accent-500/[0.06] rounded-full blur-[120px] animate-glow-pulse"
          style={{ animationDelay: '1.5s' }}
        />
        <div
          className="absolute bottom-[-100px] left-[-100px] w-[400px] h-[400px] bg-emerald-500/[0.04] rounded-full blur-[100px] animate-glow-pulse"
          style={{ animationDelay: '3s' }}
        />
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        {/* ── Pill badge ── */}
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="flex justify-center mb-8"
        >
          <div className="inline-flex items-center gap-2.5 bg-white/[0.04] border border-white/[0.08] rounded-full px-4 py-1.5 text-[13px] text-gray-300">
            <Sparkles size={13} className="text-brand-400" />
            <span className="font-medium text-white">Prompt to Business</span>
            <span className="text-gray-500">·</span>
            <span>The agentic ERP</span>
          </div>
        </motion.div>

        {/* ── Heading (with inline icons) ── */}
        <motion.h1
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="text-[clamp(2.5rem,6.5vw,5rem)] font-extrabold tracking-[-0.03em] leading-[1.02] mb-5"
        >
          <Sparkles
            size={28}
            className="inline-block text-brand-400 mr-2 align-baseline"
            style={{ position: 'relative', top: '-3px' }}
          />
          Describe your business.
          <br />
          <span
            className="bg-gradient-to-r from-brand-400 via-accent-400 to-emerald-400 bg-clip-text text-transparent animate-gradient-x"
            style={{ backgroundSize: '200% auto' }}
          >
            Get a working ERP.
            <Database
              size={28}
              className="inline-block text-emerald-400 ml-2 align-baseline"
              style={{ position: 'relative', top: '-3px', WebkitTextFillColor: 'initial' }}
            />
          </span>
        </motion.h1>

        {/* ── Subtext ── */}
        <motion.p
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="text-base sm:text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed"
        >
          Buildlish turns a sentence into a complete operations platform — contacts, products,
          invoicing, workflows, AI agents — running on your own subdomain in 60&nbsp;seconds.
        </motion.p>

        {/* ── Prompt input ── */}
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
            <div className="absolute -inset-[1px] rounded-2xl bg-gradient-to-r from-brand-500/40 via-accent-500/40 to-emerald-500/40 opacity-60 group-focus-within:opacity-100 blur-sm transition-opacity" />
            <div className="relative rounded-2xl bg-[#0a0a0c] border border-white/[0.08] focus-within:border-white/[0.16] shadow-2xl shadow-black/40">
              <textarea
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    submit(value)
                  }
                }}
                placeholder="A car dealership with 30 vehicles, lead pipeline, financing quotes, and a customer portal…"
                rows={3}
                className="w-full bg-transparent text-white placeholder:text-gray-500 text-[15px] leading-relaxed px-5 py-4 pr-16 resize-none outline-none rounded-2xl"
              />
              <motion.button
                type="submit"
                disabled={!value.trim() || pending}
                whileHover={!value.trim() || pending ? {} : { scale: 1.04, filter: 'brightness(1.1)' }}
                whileTap={!value.trim() || pending ? {} : { scale: 0.96 }}
                aria-label="Generate business"
                className="absolute bottom-3 right-3 inline-flex items-center justify-center w-10 h-10 rounded-xl bg-white text-[#09090b] disabled:opacity-40 disabled:cursor-not-allowed enabled:hover:bg-gray-200 transition-colors"
              >
                {pending ? <Loader2 size={16} className="animate-spin" /> : <ArrowUp size={16} />}
              </motion.button>
            </div>
          </form>
        </motion.div>

        {/* ── Example chips ── */}
        <motion.div
          custom={4}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="flex flex-wrap items-center justify-center gap-2 mt-5"
        >
          {EXAMPLES.slice(0, 3).map((ex) => (
            <button
              key={ex}
              type="button"
              onClick={() => setValue(ex)}
              className="text-[12.5px] text-gray-400 hover:text-white bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.06] rounded-full px-3.5 py-1.5 transition-colors text-start max-w-[28ch] truncate"
            >
              {ex}
            </button>
          ))}
        </motion.div>

        <motion.p
          custom={5}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="text-[11.5px] text-gray-500 mt-5"
        >
          Free forever for one business · No credit card · Cancel anytime
        </motion.p>
      </div>
    </section>
  )
}
