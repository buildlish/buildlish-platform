import { PenLine, Wand2, Rocket } from 'lucide-react'

const STEPS = [
  {
    icon: PenLine,
    title: 'Tell us about your business',
    body: 'Write what you do in normal English. A car dealer. A clinic. A bakery. A law firm. We take it from there.',
  },
  {
    icon: Wand2,
    title: 'We build it for you',
    body: 'In under a minute, Buildlish sets up your customer list, product catalog, invoices, workflows, and AI assistant — tuned to the kind of business you described.',
  },
  {
    icon: Rocket,
    title: 'Open the doors',
    body: 'Your workspace is live at yourbusiness.buildlish.com. Invite your team, send your first invoice, and start running.',
  },
]

export function HowItWorks() {
  return (
    <section id="how" className="py-24 sm:py-32 border-t border-zinc-200/80 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-violet-600 mb-4">
            <span className="h-px w-6 bg-violet-300/70" />
            How it works
            <span className="h-px w-6 bg-violet-300/70" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-950">
            From a sentence to a running business in three steps
          </h2>
          <p className="mt-4 text-[15px] text-zinc-600 max-w-xl mx-auto leading-relaxed">
            No setup wizards. No templates to wrestle with. The system shapes itself to your business — not the other way around.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-5">
          {STEPS.map((s, i) => (
            <div key={s.title} className="card-soft card-soft-hover p-6 relative">
              <div className="absolute -top-2.5 left-5 bg-white px-2 text-[11px] font-mono text-zinc-400">
                {String(i + 1).padStart(2, '0')}
              </div>
              <div className="h-9 w-9 rounded-lg bg-zinc-50 border border-zinc-200/80 flex items-center justify-center mb-4">
                <s.icon size={17} className="text-violet-600" strokeWidth={2.2} />
              </div>
              <h3 className="text-[16px] font-semibold text-zinc-950 mb-2">{s.title}</h3>
              <p className="text-[14px] text-zinc-600 leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
