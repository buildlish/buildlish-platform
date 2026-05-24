import Link from 'next/link'
import { Nav, Footer } from '@/components/marketing'
import { ArrowRight, Sparkles } from 'lucide-react'

const COMPARES = [
  {
    slug: 'clickup',
    name: 'ClickUp',
    one_liner: 'Tasks, docs, chat.',
    why_buildlish:
      'ClickUp tracks tasks. Buildlish runs the business — customers, invoices, workflows, AI assistant, customer portal — all generated from one sentence.',
  },
  {
    slug: 'notion',
    name: 'Notion',
    one_liner: 'Docs and lightweight tables.',
    why_buildlish:
      'Notion is great for notes. The moment you send an invoice, you outgrow it. Buildlish gives you the whole operation, ready on day one.',
  },
  {
    slug: 'airtable',
    name: 'Airtable',
    one_liner: 'Spreadsheet on steroids.',
    why_buildlish:
      "Airtable lets you build trackers. Buildlish lets you run a business — same prompt-style ease, but with invoices, workflows, and an AI assistant built in.",
  },
  {
    slug: 'odoo',
    name: 'Odoo',
    one_liner: 'Old-school ERP. Weeks to set up.',
    why_buildlish:
      'Odoo covers a lot but takes weeks of consultants. Buildlish covers the same ground, opens in 60 seconds, and the AI assistant does the busywork for you.',
  },
  {
    slug: 'lovable',
    name: 'Lovable',
    one_liner: 'Prompt to a website or app.',
    why_buildlish:
      'Lovable gives you a website. Buildlish gives you a running business — customers, invoices, workflows, AI, and a customer portal — from the same kind of prompt.',
  },
]

export default function ComparePage() {
  return (
    <div className="min-h-screen bg-white">
      <Nav />

      <section className="relative pt-32 sm:pt-40 pb-16 overflow-hidden">
        <div className="absolute inset-0 -z-10 dot-grid pointer-events-none" />
        <div className="absolute left-1/2 top-[35%] -translate-x-1/2 -translate-y-1/2 w-[820px] h-[420px] prompt-halo -z-10 pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="flex justify-center mb-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200/80 bg-white px-3 py-1 text-[12.5px] text-zinc-600 shadow-sm">
              <Sparkles size={12} className="text-violet-600" />
              <span className="font-semibold text-zinc-900">How Buildlish compares</span>
            </div>
          </div>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-zinc-950">
            Pick the tool you're escaping
          </h1>
          <p className="mt-5 text-[15px] sm:text-[16px] text-zinc-600 max-w-2xl mx-auto leading-relaxed">
            See exactly where Buildlish wins, where it overlaps, and where switching saves you time in the first week.
          </p>
        </div>
      </section>

      <section className="pb-24 sm:pb-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-2 gap-4">
            {COMPARES.map((c) => (
              <Link
                key={c.slug}
                href={`/compare/${c.slug}`}
                className="card-soft card-soft-hover group p-6"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold text-zinc-950">vs {c.name}</h3>
                  <ArrowRight
                    size={16}
                    className="text-zinc-400 group-hover:text-zinc-950 group-hover:translate-x-0.5 transition-all"
                  />
                </div>
                <div className="text-[11px] uppercase tracking-[0.12em] text-zinc-500 font-semibold mb-2">
                  {c.one_liner}
                </div>
                <p className="text-[13.5px] text-zinc-600 leading-relaxed">{c.why_buildlish}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
