import Link from 'next/link'
import { ArrowRight, Check, X } from 'lucide-react'

const ROWS: Array<{ feature: string; competitors: 'no' | 'partial' | 'yes'; buildlish: true }> = [
  { feature: 'Prompt to working business in 60 seconds',     competitors: 'no',      buildlish: true },
  { feature: 'Real relational database (not flat tables)',   competitors: 'partial', buildlish: true },
  { feature: 'Per-tenant subdomain + isolation',             competitors: 'partial', buildlish: true },
  { feature: '665 AI tools auto-generated from your data',   competitors: 'no',      buildlish: true },
  { feature: 'Distributed transactions across modules',      competitors: 'no',      buildlish: true },
  { feature: 'Open source, self-hostable',                   competitors: 'no',      buildlish: true },
  { feature: 'REST + GraphQL + gRPC + MCP transports',       competitors: 'no',      buildlish: true },
  { feature: 'No-code workflow editor',                      competitors: 'partial', buildlish: true },
]

const COMPETITORS = ['ClickUp', 'Notion', 'Airtable', 'Odoo']

const Cell = ({ status }: { status: 'no' | 'partial' | 'yes' | true }) => {
  if (status === true || status === 'yes') {
    return (
      <div className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-emerald-500/15 text-emerald-400">
        <Check size={14} strokeWidth={3} />
      </div>
    )
  }
  if (status === 'partial') {
    return (
      <div className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-amber-500/15 text-amber-400 text-[11px] font-bold">
        ~
      </div>
    )
  }
  return (
    <div className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-white/[0.04] text-gray-600">
      <X size={14} strokeWidth={3} />
    </div>
  )
}

export function ComparisonTeaser() {
  return (
    <section className="py-24 sm:py-32 border-t border-white/[0.04]">
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            None of them do this. We do.
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            The market is fragmented across tasks, docs, tables, and ERP.
            Buildlish is the only platform that ships all of it generated from a prompt.
          </p>
        </div>

        <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] overflow-hidden">
          <div className="hidden sm:grid grid-cols-[1fr_repeat(4,90px)_120px] gap-2 px-6 py-4 border-b border-white/[0.06] text-[12px] uppercase tracking-wider text-gray-500 font-medium">
            <div></div>
            {COMPETITORS.map((c) => (
              <div key={c} className="text-center">{c}</div>
            ))}
            <div className="text-center text-brand-400 font-semibold">Buildlish</div>
          </div>

          {ROWS.map((row, i) => (
            <div
              key={row.feature}
              className={`grid grid-cols-[1fr_repeat(4,minmax(0,1fr))_minmax(0,1fr)] sm:grid-cols-[1fr_repeat(4,90px)_120px] gap-2 px-6 py-3.5 items-center text-[14px] ${
                i < ROWS.length - 1 ? 'border-b border-white/[0.04]' : ''
              }`}
            >
              <div className="text-gray-300">{row.feature}</div>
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
            className="inline-flex items-center gap-1.5 text-[14px] text-gray-300 hover:text-white border border-white/10 hover:border-white/20 rounded-lg px-4 py-2 transition-colors"
          >
            See full side-by-side comparisons
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    </section>
  )
}
