import Link from 'next/link'
import { Nav, Footer } from '@/components/marketing'
import { ArrowRight } from 'lucide-react'

const COMPARES = [
  {
    slug: 'clickup',
    name: 'ClickUp',
    one_liner: 'Tasks, docs, goals. Single workspace.',
    why_buildlish: 'Buildlish is a real business platform, not a project tracker. Real database, real invoicing, real AI agents — generated from a prompt.',
  },
  {
    slug: 'notion',
    name: 'Notion',
    one_liner: 'Docs, wikis, lightweight databases.',
    why_buildlish: 'Notion is a wiki with tables. Buildlish ships a relational ERP with workflows, billing, and AI tools your team can actually run a business on.',
  },
  {
    slug: 'airtable',
    name: 'Airtable',
    one_liner: 'Spreadsheet-database hybrid.',
    why_buildlish: "Airtable can't bend into an operations platform — you're locked into their UI. Buildlish gives you full models, views, workflows, and source you can own.",
  },
  {
    slug: 'odoo',
    name: 'Odoo',
    one_liner: 'Open-source ERP. Python + XML.',
    why_buildlish: 'Odoo takes weeks of consultants to deploy. Buildlish takes 60 seconds — same domain coverage, modern stack, agent-first.',
  },
  {
    slug: 'lovable',
    name: 'Lovable',
    one_liner: 'Prompt to web app.',
    why_buildlish: 'Lovable makes you a Next.js app. Buildlish makes you a business — database, ACL, workflows, billing, AI agents, subdomain — generated from the same prompt.',
  },
]

export default function ComparePage() {
  return (
    <div className="min-h-screen">
      <Nav />

      <section className="relative pt-32 sm:pt-40 pb-16">
        <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
          <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-brand-500/[0.08] rounded-full blur-[140px] animate-glow-pulse" />
        </div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-5">
            How Buildlish compares
          </h1>
          <p className="text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Pick the tool you're escaping. See exactly where Buildlish wins, where it overlaps, and
            where switching pays off in week one.
          </p>
        </div>
      </section>

      <section className="pb-24 sm:pb-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="grid sm:grid-cols-2 gap-3">
            {COMPARES.map((c) => (
              <Link
                key={c.slug}
                href={`/compare/${c.slug}`}
                className="group rounded-2xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/[0.12] p-6 transition-colors"
              >
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg font-semibold">vs {c.name}</h3>
                  <ArrowRight
                    size={16}
                    className="text-gray-500 group-hover:text-white group-hover:translate-x-0.5 transition-all"
                  />
                </div>
                <div className="text-[12px] uppercase tracking-wider text-gray-500 mb-2">
                  {c.one_liner}
                </div>
                <p className="text-[13.5px] text-gray-400 leading-relaxed">{c.why_buildlish}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
