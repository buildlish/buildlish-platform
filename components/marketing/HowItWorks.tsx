import { PenLine, Cpu, Rocket } from 'lucide-react'

const STEPS = [
  {
    icon: PenLine,
    title: 'Describe',
    body:
      'Write what your business does in plain English. A car dealer. A clinic. A law firm. Whatever you run.',
  },
  {
    icon: Cpu,
    title: 'Buildlish builds',
    body:
      'In under a minute, our agents generate the models, REST API, GraphQL, React UI, MCP server, and workflows that fit your business.',
  },
  {
    icon: Rocket,
    title: 'You ship',
    body:
      'Your workspace boots at yourbusiness.buildlish.com — invite your team, plug in payments, and start operating today.',
  },
]

export function HowItWorks() {
  return (
    <section id="how" className="py-24 sm:py-32 border-t border-white/[0.04]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            From a sentence to a running business in three steps
          </h2>
          <p className="text-gray-400 max-w-xl mx-auto">
            No setup wizards. No template configuration. The platform writes itself around what you say.
          </p>
        </div>

        <div className="grid sm:grid-cols-3 gap-6">
          {STEPS.map((s, i) => (
            <div
              key={s.title}
              className="relative rounded-2xl border border-white/[0.06] bg-white/[0.02] p-6 hover:border-white/[0.12] transition-colors"
            >
              <div className="absolute -top-3 left-6 text-[11px] font-mono text-gray-500 bg-[#09090b] px-2">
                {String(i + 1).padStart(2, '0')}
              </div>
              <s.icon size={20} className="text-brand-400 mb-4" />
              <h3 className="text-lg font-semibold mb-2">{s.title}</h3>
              <p className="text-[14px] text-gray-400 leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
