import Link from 'next/link'
import { ArrowRight, Sparkles } from 'lucide-react'

export function CTA() {
  return (
    <section className="py-24 sm:py-32 border-t border-white/[0.04]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <div className="relative inline-block">
          <div className="absolute -inset-6 bg-gradient-to-r from-brand-500/20 via-accent-500/20 to-emerald-500/20 blur-3xl opacity-60 rounded-full" />
          <h2 className="relative text-4xl sm:text-5xl font-extrabold tracking-tight mb-5">
            Ready to run your business
            <br />
            on something built for it?
          </h2>
        </div>
        <p className="text-gray-400 max-w-xl mx-auto mb-10">
          Type a sentence. We'll provision your workspace, your data model, and your AI agents in
          under a minute. Free forever for one business.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/#prompt"
            className="inline-flex items-center gap-2 bg-white text-[#09090b] font-semibold rounded-xl px-6 py-3 text-sm hover:bg-gray-200 transition-colors shadow-lg shadow-white/5"
          >
            <Sparkles size={15} />
            Describe your business
            <ArrowRight size={15} />
          </Link>
          <Link
            href="/pricing"
            className="inline-flex items-center text-[14px] text-gray-300 hover:text-white border border-white/10 hover:border-white/20 rounded-xl px-5 py-3 transition-colors"
          >
            See pricing
          </Link>
        </div>
      </div>
    </section>
  )
}
