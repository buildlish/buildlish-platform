import {
  Users, Package, FileText, Workflow, Sparkles, Globe,
  Lock, BarChart3, Smartphone, Code2, Zap, Database,
} from 'lucide-react'

const FEATURES = [
  { icon: Users,     title: 'CRM & Contacts',  body: 'Customers, vendors, leads, partners — one polymorphic table that powers every workflow.' },
  { icon: Package,   title: 'Catalog',          body: 'Goods, services, subscriptions, digital. Pricelists, units, bundles.' },
  { icon: FileText,  title: 'Invoicing',        body: 'Customer invoices, vendor bills, credit notes, partial payments, multi-currency.' },
  { icon: Workflow,  title: 'Workflows',        body: 'No-code Saga editor for distributed transactions across modules. Build a quote-to-cash flow in minutes.' },
  { icon: Sparkles,  title: 'AI agents',        body: '665 MCP tools auto-generated from your models. Talk to your data; let agents act.' },
  { icon: Globe,     title: 'Your subdomain',   body: 'business.buildlish.com — your team, your data, your branding.' },
  { icon: Lock,      title: 'Bank-grade ACL',   body: 'Row-level security, field-level permissions, full audit trail, SOC 2 ready.' },
  { icon: BarChart3, title: 'Reports + BI',     body: 'Pivot, dashboards, PDF/Excel exports, scheduled deliveries.' },
  { icon: Smartphone,title: 'Mobile-ready',     body: 'Every view renders responsive. PWA support out of the box.' },
  { icon: Code2,     title: 'Open architecture',body: 'REST · GraphQL · WebSocket · gRPC · MCP — pick your transport.' },
  { icon: Zap,       title: 'Real-time',        body: 'Live invalidation across tabs and teammates. WebSocket-powered by default.' },
  { icon: Database,  title: 'Your data, your DB',body: 'Postgres-native. Self-host the open-source core or let us run it for you.' },
]

export function WhatYouGet() {
  return (
    <section className="py-24 sm:py-32 border-t border-white/[0.04]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight mb-4">
            Everything a real business needs — generated, not assembled
          </h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            ClickUp gives you tasks. Notion gives you docs. Airtable gives you tables.
            Buildlish gives you the actual operating system to run a business.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.04] rounded-2xl overflow-hidden border border-white/[0.06]">
          {FEATURES.map((f) => (
            <div key={f.title} className="bg-[#09090b] p-6 hover:bg-white/[0.02] transition-colors">
              <f.icon size={18} className="text-brand-400 mb-3" />
              <h3 className="text-[15px] font-semibold mb-1.5">{f.title}</h3>
              <p className="text-[13px] text-gray-400 leading-relaxed">{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
