import Link from 'next/link'
import { ArrowRight, Check, X } from 'lucide-react'

const ROWS: Array<{ feature: string; competitors: 'no' | 'partial' | 'yes'; buildlish: true }> = [
  { feature: 'A running business in under a minute',         competitors: 'no',      buildlish: true },
  { feature: 'Customers, orders, and invoices all connected', competitors: 'partial', buildlish: true },
  { feature: 'Your own private workspace, your branding',     competitors: 'partial', buildlish: true },
  { feature: 'An AI assistant that knows your whole business', competitors: 'no',     buildlish: true },
  { feature: 'Multi-step workflows that never lose data',     competitors: 'no',      buildlish: true },
  { feature: 'A portal your customers can actually use',      competitors: 'partial', buildlish: true },
  { feature: 'Drag-and-drop workflow builder, no code',       competitors: 'partial', buildlish: true },
  { feature: 'Looks like one app, not 12 separate tools',     competitors: 'no',      buildlish: true },
]

const COMPETITORS = ['ClickUp', 'Notion', 'Airtable', 'Odoo']

const Cell = ({ status }: { status: 'no' | 'partial' | 'yes' | true }) => {
  if (status === true || status === 'yes') {
    return (
      <div className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-emerald-50 text-emerald-600 ring-1 ring-emerald-200">
        <Check size={14} strokeWidth={3} />
      </div>
    )
  }
  if (status === 'partial') {
    return (
      <div className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-amber-50 text-amber-700 ring-1 ring-amber-200 text-[11px] font-bold">
        ~
      </div>
    )
  }
  return (
    <div className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-zinc-100 text-zinc-400 ring-1 ring-zinc-200">
      <X size={14} strokeWidth={3} />
    </div>
  )
}

export function ComparisonTeaser() {
  return (
    <section className="py-24 sm:py-32 border-t border-zinc-200/80 bg-white">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-violet-600 mb-4">
            <span className="h-px w-6 bg-violet-300/70" />
            Why Buildlish
            <span className="h-px w-6 bg-violet-300/70" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-950">
            None of them do this. We do.
          </h2>
          <p className="mt-4 text-[15px] text-zinc-600 max-w-xl mx-auto leading-relaxed">
            Most tools give you a piece — tasks, docs, a spreadsheet, an invoice form.
            Buildlish gives you the whole business, ready to operate.
          </p>
        </div>

        <div className="card-soft overflow-hidden">
          <div className="hidden sm:grid grid-cols-[1fr_repeat(4,90px)_120px] gap-2 px-6 py-4 border-b border-zinc-200/80 text-[11px] uppercase tracking-[0.12em] text-zinc-500 font-semibold bg-zinc-50/60">
            <div></div>
            {COMPETITORS.map((c) => (
              <div key={c} className="text-center">{c}</div>
            ))}
            <div className="text-center text-violet-700">Buildlish</div>
          </div>

          {ROWS.map((row, i) => (
            <div
              key={row.feature}
              className={[
                'grid grid-cols-[1fr_repeat(4,minmax(0,1fr))_minmax(0,1fr)] sm:grid-cols-[1fr_repeat(4,90px)_120px]',
                'gap-2 px-6 py-3.5 items-center text-[14px]',
                i < ROWS.length - 1 ? 'border-b border-zinc-100' : '',
              ].join(' ')}
            >
              <div className="text-zinc-800">{row.feature}</div>
              {COMPETITORS.map((c) => (
                <div key={c} className="flex justify-center">
                  <Cell status={row.competitors} />
                </div>
              ))}
              <div className="flex justify-center">
                <Cell status={row.buildlish} />
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-8">
          <Link
            href="/compare"
            className="inline-flex items-center gap-1.5 text-[14px] text-zinc-700 hover:text-zinc-950 bg-white border border-zinc-200 hover:border-zinc-300 rounded-lg px-4 py-2 transition-colors"
          >
            See full side-by-side comparisons
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  )
}
