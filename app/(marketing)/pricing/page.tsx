import Link from 'next/link'
import { Nav, Footer } from '@/components/marketing'
import { Check, Sparkles } from 'lucide-react'

const TIERS = [
  {
    name: 'Starter',
    price: 'Free',
    cadence: 'forever, for one business',
    description: 'Run a real business without paying a cent. Made for solo founders and one-person operations.',
    cta: { label: 'Start free', href: '/signup' },
    highlight: false,
    features: [
      'Everything in Buildlish — every feature on',
      'Customers, products, invoices, workflows',
      'Your AI assistant included',
      'Your own workspace at yourbusiness.buildlish.com',
      'Up to 3 team members',
      'Email support',
    ],
  },
  {
    name: 'Growth',
    price: '$29',
    cadence: 'per month, per business',
    description: 'For teams that have outgrown spreadsheets. Run the whole operation in one place.',
    cta: { label: 'Start free for 14 days', href: '/signup' },
    highlight: true,
    features: [
      'Everything in Starter',
      'Unlimited team members',
      'Customer portal under your own domain',
      'Live dashboards + scheduled reports',
      'Connect Stripe, email, calendar, and more',
      'Automatic daily backups',
      'Priority email + chat support',
    ],
  },
  {
    name: 'Enterprise',
    price: 'Let’s talk',
    cadence: 'annual',
    description: 'For larger teams and regulated industries. Custom controls, dedicated support, white-glove onboarding.',
    cta: { label: 'Talk to us', href: 'mailto:sales@buildlish.com' },
    highlight: false,
    features: [
      'Everything in Growth',
      'Single sign-on for your team',
      'Advanced audit + access controls',
      'AI assistant trained on your business',
      'Dedicated success manager',
      'Migration & training included',
      'Custom uptime guarantees',
    ],
  },
]

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Nav />

      <section className="relative pt-32 sm:pt-40 pb-16 overflow-hidden">
        <div className="absolute inset-0 -z-10 dot-grid pointer-events-none" />
        <div className="absolute left-1/2 top-[35%] -translate-x-1/2 -translate-y-1/2 w-[820px] h-[420px] prompt-halo -z-10 pointer-events-none" />

        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <div className="flex justify-center mb-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200/80 bg-white px-3 py-1 text-[12.5px] text-zinc-600 shadow-sm">
              <Sparkles size={12} className="text-violet-600" />
              <span className="font-semibold text-zinc-900">Simple pricing</span>
            </div>
          </div>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-zinc-950">
            Free to start. Pay when it earns its keep.
          </h1>
          <p className="mt-4 text-[15px] text-zinc-600 max-w-xl mx-auto leading-relaxed">
            Run your whole business free forever. Upgrade only when you outgrow it.
          </p>
        </div>
      </section>

      <section className="pb-24 sm:pb-32">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-3 gap-5">
            {TIERS.map((t) => (
              <div
                key={t.name}
                className={[
                  'relative rounded-2xl p-8 border',
                  t.highlight
                    ? 'border-violet-300 bg-gradient-to-b from-violet-50/60 to-white shadow-[0_24px_60px_-24px_rgba(124,58,237,0.18)]'
                    : 'border-zinc-200 bg-white shadow-[0_1px_0_rgba(0,0,0,0.02),0_1px_2px_rgba(0,0,0,0.04)]',
                ].join(' ')}
              >
                {t.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-1 bg-violet-600 text-white text-[11px] font-semibold uppercase tracking-wider rounded-full px-3 py-1">
                    Most popular
                  </div>
                )}
                <h3 className="text-lg font-semibold text-zinc-950 mb-2">{t.name}</h3>
                <div className="flex items-baseline gap-1.5 mb-2">
                  <span className="text-4xl font-semibold tracking-tight text-zinc-950">{t.price}</span>
                  <span className="text-[13px] text-zinc-500">{t.cadence}</span>
                </div>
                <p className="text-[13.5px] text-zinc-600 leading-relaxed mb-6">{t.description}</p>
                <Link
                  href={t.cta.href}
                  className={[
                    'block text-center text-[14px] font-medium rounded-xl px-4 py-2.5 transition-colors mb-6',
                    t.highlight
                      ? 'bg-zinc-950 text-white hover:bg-zinc-800'
                      : 'bg-white text-zinc-950 border border-zinc-200 hover:bg-zinc-50',
                  ].join(' ')}
                >
                  {t.cta.label}
                </Link>
                <ul className="space-y-2.5">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-[13.5px] text-zinc-700">
                      <Check size={15} className="text-violet-600 shrink-0 mt-0.5" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <p className="text-center text-[12px] text-zinc-500 mt-10">
            Prices in USD. Need a custom quote or annual invoice? Email{' '}
            <a href="mailto:sales@buildlish.com" className="underline hover:text-zinc-950">
              sales@buildlish.com
            </a>
          </p>
        </div>
      </section>

      <Footer />
    </div>
  )
}
