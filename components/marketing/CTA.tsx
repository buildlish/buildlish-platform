import Link from 'next/link'
import { ArrowRight, Sparkles } from 'lucide-react'

export function CTA() {
  return (
    <section className="py-24 sm:py-32 border-t border-zinc-200/80 bg-zinc-50/60 relative overflow-hidden">
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 -top-40 -translate-x-1/2 w-[900px] h-[420px] prompt-halo"
      />

      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center relative">
        <h2 className="text-4xl sm:text-5xl font-semibold tracking-[-0.03em] leading-[1.05] text-zinc-950">
          You've spent years describing your business.
          <br />
          <span className="bg-gradient-to-r from-violet-600 via-indigo-600 to-emerald-500 bg-clip-text text-transparent">
            Try saying it once.
          </span>
        </h2>
        <p className="mt-6 text-[16px] text-zinc-600 max-w-xl mx-auto leading-relaxed">
          One sentence. Sixty seconds. A real workspace, data model, and AI agents — yours.
          Free forever for one business.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/#prompt"
            className="inline-flex items-center gap-2 bg-zinc-950 text-white font-medium rounded-xl px-5 py-3 text-[14px] hover:bg-zinc-800 transition-colors shadow-sm"
          >
            <Sparkles size={15} />
            Describe your business
            <ArrowRight size={15} />
          </Link>
          <Link
            href="/pricing"
            className="inline-flex items-center text-[14px] text-zinc-700 hover:text-zinc-950 bg-white border border-zinc-200 hover:border-zinc-300 rounded-xl px-5 py-3 transition-colors"
          >
            See pricing
          </Link>
        </div>
      </div>
    </section>
  )
}
