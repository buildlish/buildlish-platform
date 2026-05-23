import Link from 'next/link'
import { Nav, Footer } from '@/components/marketing'
import { Check, Sparkles } from 'lucide-react'

const TIERS = [
  {
    name: 'Open Source',
    price: 'Free',
    cadence: 'self-hosted',
    description: 'Run the full Buildlish framework yourself. Forever free under MIT.',
    cta: { label: 'View on GitHub', href: 'https://github.com/buildlish/buildlish' },
    highlight: false,
    features: [
      'Full ERP framework — every module',
      'Postgres + Redis on your infra',
      'REST · GraphQL · WebSocket · gRPC · MCP',
      'Self-host on any cloud',
      'Community support (Discord + GitHub)',
      'MIT license — fork freely',
    ],
  },
  {
    name: 'Cloud',
    price: '$29',
    cadence: 'per workspace / month',
    description: 'We run it for you. One sentence becomes a working business on your subdomain.',
    cta: { label: 'Start free for 14 days', href: '/signup' },
    highlight: true,
    features: [
      'Everything in Open Source',
      'Hosted at yourbusiness.buildlish.com',
      'Prompt-to-business onboarding',
      'Built-in AI agents (Claude/GPT)',
      'Auto-backups + 99.9% uptime SLA',
      'Unlimited users · pay per active seat',
      'Email + chat support',
    ],
  },
  {
    name: 'Enterprise',
    price: 'Custom',
    cadence: 'annual contract',
    description: 'Single-tenant deployment, SSO, audit, on-prem option, dedicated AI tooling.',
    cta: { label: 'Talk to sales', href: 'mailto:sales@buildlish.com' },
    highlight: false,
    features: [
      'Everything in Cloud',
      'Single-tenant or on-prem',
      'SSO (SAML / OIDC)',
      'SOC 2 + HIPAA-ready controls',
      'Dedicated AI fine-tuning on your data',
      'Custom SLAs · 24/7 support',
      'Migration & training included',
    ],
  },
]

export default function PricingPage() {
  return (
    <div className="min-h-screen">
      <Nav />

      <section className="relative pt-32 sm:pt-40 pb-16">
        <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
          <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-brand-500/[0.08] rounded-full blur-[140px] animate-glow-pulse" />
        </div>
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <div className="flex justify-center mb-6">
            <div className="inline-flex items-center gap-2 bg-white/[0.04] border border-white/[0.08] rounded-full px-4 py-1.5 text-[13px] text-gray-300">
              <Sparkles size={13} className="text-brand-400" /> Simple pricing
            </div>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">
            Free to start. Pay when it earns its keep.
          </h1>
          <p className="text-gray-400 max-w-xl mx-auto">
            Run the open-source core for free, anywhere. Or let us host with the
            agentic features baked in — no DevOps, no API plumbing, just describe and ship.
          </p>
        </div>
      </section>

      <section className="pb-24 sm:pb-32">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-3 gap-5">
            {TIERS.map((t) => (
              <div
                key={t.name}
                className={`relative rounded-2xl p-8 border ${
                  t.highlight
                    ? 'border-brand-500/40 bg-gradient-to-b from-brand-500/[0.08] to-transparent shadow-2xl shadow-brand-500/10'
                    : 'border-white/[0.06] bg-white/[0.02]'
                }`}
              >
                {t.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 bg-gradient-to-r from-brand-500 to-accent-500 text-white text-[11px] font-semibold uppercase tracking-wider rounded-full px-3 py-1">
                    Most popular
                  </div>
                )}
                <h3 className="text-lg font-semibold mb-2">{t.name}</h3>
                <div className="flex items-baseline gap-1.5 mb-2">
                  <span className="text-4xl font-extrabold tracking-tight">{t.price}</span>
                  <span className="text-[13px] text-gray-500">{t.cadence}</span>
                </div>
                <p className="text-[13.5px] text-gray-400 leading-relaxed mb-6">{t.description}</p>
                <Link
                  href={t.cta.href}
                  className={`block text-center text-[14px] font-medium rounded-xl px-4 py-2.5 transition-colors mb-6 ${
                    t.highlight
                      ? 'bg-white text-[#09090b] hover:bg-gray-200'
                      : 'bg-white/[0.04] text-white border border-white/10 hover:bg-white/[0.08]'
                  }`}
                >
                  {t.cta.label}
                </Link>
                <ul className="space-y-2.5">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-[13.5px] text-gray-300">
                      <Check size={15} className="text-brand-400 shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="text-center text-[12px] text-gray-500 mt-10">
            Prices in USD. Volume discounts available. Need an invoice? Email{' '}
            <a href="mailto:sales@buildlish.com" className="underline hover:text-white">
              sales@buildlish.com
            </a>
          </p>
        </div>
      </section>

      <Footer />
    </div>
  )
}
