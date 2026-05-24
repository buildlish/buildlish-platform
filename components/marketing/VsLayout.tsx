import Link from 'next/link'
import { Nav, Footer } from '@/components/marketing'
import { VsTable, type VsRow } from '@/components/marketing/VsTable'
import { ArrowRight, Sparkles } from 'lucide-react'

interface VsLayoutProps {
  competitorName: string
  competitorTagline: string
  tagline: string
  body: string
  rows: VsRow[]
}

export function VsLayout({ competitorName, competitorTagline, tagline, body, rows }: VsLayoutProps) {
  return (
    <div className="min-h-screen bg-white">
      <Nav />

      <section className="relative pt-32 sm:pt-40 pb-12 sm:pb-16 overflow-hidden">
        <div className="absolute inset-0 -z-10 dot-grid pointer-events-none" />
        <div className="absolute left-1/2 top-[35%] -translate-x-1/2 -translate-y-1/2 w-[820px] h-[420px] prompt-halo -z-10 pointer-events-none" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="flex justify-center mb-6">
            <Link
              href="/compare"
              className="inline-flex items-center gap-2 rounded-full border border-zinc-200/80 bg-white hover:bg-zinc-50 px-3 py-1 text-[12.5px] text-zinc-600 shadow-sm transition-colors"
            >
              <Sparkles size={12} className="text-violet-600" />
              <span className="font-semibold text-zinc-900">Buildlish vs {competitorName}</span>
            </Link>
          </div>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.05] text-zinc-950">
            {tagline}
          </h1>
          <p className="mt-5 text-[15px] sm:text-[16px] text-zinc-600 max-w-2xl mx-auto leading-relaxed">
            {body}
          </p>
        </div>
      </section>

      <section className="pb-12 sm:pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-2 gap-3 mb-10">
            <div className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
              <div className="text-[11px] uppercase tracking-[0.12em] text-zinc-500 font-semibold mb-1.5">{competitorName}</div>
              <div className="text-[14px] text-zinc-700 leading-relaxed">{competitorTagline}</div>
            </div>
            <div className="rounded-2xl border border-violet-300 bg-gradient-to-b from-violet-50/70 to-white p-5 shadow-[0_8px_30px_-16px_rgba(124,58,237,0.18)]">
              <div className="text-[11px] uppercase tracking-[0.12em] text-violet-700 font-semibold mb-1.5">Buildlish</div>
              <div className="text-[14px] text-zinc-800 leading-relaxed">
                Describe your business in one sentence. Open for business in 60 seconds — customers, invoices, workflows, AI assistant, and a private workspace for your team.
              </div>
            </div>
          </div>

          <VsTable competitorName={competitorName} rows={rows} />

          <div className="flex flex-wrap items-center justify-center gap-3 mt-12">
            <Link
              href="/#prompt"
              className="inline-flex items-center gap-2 bg-zinc-950 text-white font-medium rounded-xl px-5 py-3 text-[14px] hover:bg-zinc-800 transition-colors shadow-sm"
            >
              <Sparkles size={14} />
              Try Buildlish free
              <ArrowRight size={14} />
            </Link>
            <Link
              href="/compare"
              className="inline-flex items-center text-[14px] text-zinc-700 hover:text-zinc-950 bg-white border border-zinc-200 hover:border-zinc-300 rounded-xl px-5 py-3 transition-colors"
            >
              See all comparisons
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
