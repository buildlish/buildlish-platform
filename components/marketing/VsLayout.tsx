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
    <div className="min-h-screen">
      <Nav />

      <section className="relative pt-32 sm:pt-40 pb-12 sm:pb-16">
        <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
          <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-brand-500/[0.08] rounded-full blur-[140px] animate-glow-pulse" />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <div className="flex justify-center mb-6">
            <Link
              href="/compare"
              className="inline-flex items-center gap-2 bg-white/[0.04] hover:bg-white/[0.06] border border-white/[0.08] rounded-full px-4 py-1.5 text-[13px] text-gray-300 transition-colors"
            >
              <Sparkles size={13} className="text-brand-400" />
              Buildlish vs {competitorName}
            </Link>
          </div>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-5">
            {tagline}
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">{body}</p>
        </div>
      </section>

      <section className="pb-12 sm:pb-16">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-2 gap-3 mb-10">
            <div className="rounded-xl border border-white/[0.06] bg-white/[0.02] p-5">
              <div className="text-[12px] uppercase tracking-wider text-gray-500 mb-1.5">{competitorName}</div>
              <div className="text-[14px] text-gray-300 leading-relaxed">{competitorTagline}</div>
            </div>
            <div className="rounded-xl border border-brand-500/30 bg-gradient-to-b from-brand-500/[0.06] to-transparent p-5">
              <div className="text-[12px] uppercase tracking-wider text-brand-400 mb-1.5">Buildlish</div>
              <div className="text-[14px] text-white leading-relaxed">
                Prompt your business into existence. Real ERP, real database, real AI agents — generated, not assembled.
              </div>
            </div>
          </div>

          <VsTable competitorName={competitorName} rows={rows} />

          <div className="flex flex-wrap items-center justify-center gap-3 mt-12">
            <Link
              href="/#prompt"
              className="inline-flex items-center gap-2 bg-white text-[#09090b] font-semibold rounded-xl px-6 py-3 text-sm hover:bg-gray-200 transition-colors"
            >
              Try Buildlish free
              <ArrowRight size={15} />
            </Link>
            <Link
              href="/compare"
              className="inline-flex items-center text-[14px] text-gray-300 hover:text-white border border-white/10 hover:border-white/20 rounded-xl px-5 py-3 transition-colors"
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
