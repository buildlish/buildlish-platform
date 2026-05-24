import {
  Users, Package, Receipt, Workflow, Bot, Globe,
  Lock, BarChart3, Smartphone, Plug, Zap, MessageSquare,
} from 'lucide-react'

const FEATURES = [
  { icon: Users,         title: 'Customers & leads',     body: 'Every customer, supplier, and lead in one place. Notes, history, and reminders so nothing falls through the cracks.' },
  { icon: Package,       title: 'Products & services',   body: 'Your full catalog — items, services, subscriptions, bundles. Pricing, units, and stock that stays in sync.' },
  { icon: Receipt,       title: 'Invoices & payments',   body: 'Send invoices in seconds. Get paid by card or bank transfer. Track who owes what without spreadsheets.' },
  { icon: Workflow,      title: 'Workflows on autopilot',body: 'Drag-and-drop the way your business runs. Quotes to orders, orders to invoices — automatic and reliable.' },
  { icon: Bot,           title: 'Your AI assistant',     body: 'Ask anything about your business. Let the assistant handle the busywork while you focus on the customer.' },
  { icon: Globe,         title: 'Your own workspace',    body: 'yourbusiness.buildlish.com — your branding, your team, your private space. Custom domains supported.' },
  { icon: Lock,          title: 'Bank-level security',   body: 'Only the right people see the right things. Every change is recorded. Sleep at night.' },
  { icon: BarChart3,     title: 'Reports you’ll use',    body: 'Live dashboards, simple charts, one-click PDF exports. See how the business is doing without asking anyone.' },
  { icon: Smartphone,    title: 'Works on any device',   body: 'Phone, tablet, laptop. Take orders at the counter, send invoices from the car, manage from the couch.' },
  { icon: Plug,          title: 'Connects to your tools',body: 'Plug in Stripe, email, calendar, payments, shipping — and dozens more. Your existing tools keep working.' },
  { icon: Zap,           title: 'Always in sync',        body: 'When your team adds something, you see it instantly. No refresh, no duplicates, no “which copy is right?”' },
  { icon: MessageSquare, title: 'A portal for customers',body: 'Let customers view orders, pay invoices, book appointments — under your brand, on your own domain.' },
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
            Everything a real business needs — already there, day one
          </h2>
          <p className="mt-4 text-[15px] text-zinc-600 max-w-2xl mx-auto leading-relaxed">
            Stop stitching together a spreadsheet, an inbox, an invoicing app, and a notes tool.
            <span className="text-zinc-900 font-medium"> Buildlish is the one place your business runs from.</span>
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
