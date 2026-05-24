import {
  Users, Package, FileText, Workflow, Sparkles, Globe,
  Lock, BarChart3, Smartphone, Code2, Zap, Database,
} from 'lucide-react'

const FEATURES = [
  { icon: Users,      title: 'CRM & Contacts',     body: 'Customers, vendors, leads, partners — one polymorphic table that powers every workflow.' },
  { icon: Package,    title: 'Catalog',            body: 'Goods, services, subscriptions, digital. Pricelists, units, bundles.' },
  { icon: FileText,   title: 'Invoicing',          body: 'Customer invoices, vendor bills, credit notes, partial payments, multi-currency.' },
  { icon: Workflow,   title: 'Workflows',          body: 'No-code Saga editor for distributed transactions across modules. Quote-to-cash in minutes.' },
  { icon: Sparkles,   title: 'AI agents',          body: '665 MCP tools auto-generated from your models. Talk to your data — and let agents act.' },
  { icon: Globe,      title: 'Your subdomain',     body: 'business.buildlish.com — your team, your data, your branding. Custom domains supported.' },
  { icon: Lock,       title: 'Bank-grade ACL',     body: 'Row-level security, field-level permissions, full audit trail, SOC 2-ready.' },
  { icon: BarChart3,  title: 'Reports + BI',       body: 'Pivot, dashboards, PDF/Excel exports, scheduled deliveries.' },
  { icon: Smartphone, title: 'Mobile-ready',       body: 'Every view renders responsive. PWA support out of the box.' },
  { icon: Code2,      title: 'Open architecture',  body: 'REST · GraphQL · WebSocket · gRPC · MCP — pick your transport.' },
  { icon: Zap,        title: 'Real-time',          body: 'Live invalidation across tabs and teammates. WebSocket-powered by default.' },
  { icon: Database,   title: 'Your data, your DB', body: 'Postgres-native. Self-host the open-source core or let us run it for you.' },
]

export function WhatYouGet() {
  return (
    <section className="py-24 sm:py-32 border-t border-zinc-200/80 bg-zinc-50/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-14">
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-violet-600 mb-4">
            <span className="h-px w-6 bg-violet-300/70" />
            What you get
            <span className="h-px w-6 bg-violet-300/70" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-tight text-zinc-950">
            Everything a real business needs — generated, not assembled
          </h2>
          <p className="mt-4 text-[15px] text-zinc-600 max-w-2xl mx-auto leading-relaxed">
            ClickUp gives you tasks. Notion gives you docs. Airtable gives you tables.
            <span className="text-zinc-900 font-medium"> Buildlish gives you the operating system.</span>
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-zinc-200/80 rounded-2xl overflow-hidden border border-zinc-200/80">
          {FEATURES.map((f) => (
            <div key={f.title} className="bg-white p-6 hover:bg-zinc-50/70 transition-colors">
              <div className="h-9 w-9 rounded-lg bg-zinc-50 border border-zinc-200/80 flex items-center justify-center mb-3">
                <f.icon size={16} className="text-violet-600" strokeWidth={2.2} />
              </div>
              <h3 className="text-[15px] font-semibold text-zinc-950 mb-1.5">{f.title}</h3>
              <p className="text-[13.5px] text-zinc-600 leading-relaxed">{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
