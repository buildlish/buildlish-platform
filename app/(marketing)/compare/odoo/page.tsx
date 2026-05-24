import { VsLayout } from '@/components/marketing/VsLayout'
import type { VsRow } from '@/components/marketing/VsTable'

const rows: VsRow[] = [
  { feature: 'Open for business in 60 seconds',           detail: 'Buildlish: a sentence. Odoo: weeks of consultants.',             competitor: 'no',      buildlish: 'yes' },
  { feature: 'An AI assistant that runs the busywork',    detail: 'Built in, knows your business, can take action.',                competitor: 'no',      buildlish: 'yes' },
  { feature: 'Modern interface, fast on any device',      detail: 'Odoo feels dated; mobile is an afterthought.',                   competitor: 'partial', buildlish: 'yes' },
  { feature: 'Drag-and-drop workflows, no code',          detail: 'Design how your business runs visually — no developer required.', competitor: 'partial', buildlish: 'yes' },
  { feature: 'Customers, sales, inventory, accounting',   detail: 'Both cover the core modules of a real business.',                competitor: 'yes',     buildlish: 'yes' },
  { feature: 'POS, manufacturing, e-commerce add-ons',    detail: "Odoo's depth across niche verticals.",                            competitor: 'yes',     buildlish: 'partial' },
  { feature: 'Your own private workspace, ready in 60s',  detail: 'Odoo SaaS exists but takes setup.',                              competitor: 'partial', buildlish: 'yes' },
  { feature: 'Predictable, simple pricing',               detail: "Odoo's pricing is module-by-module + Enterprise tiers.",          competitor: 'partial', buildlish: 'yes' },
  { feature: 'Time to your first invoice',                detail: 'Buildlish: minutes. Odoo: hours to weeks.',                       competitor: 'no',      buildlish: 'yes' },
  { feature: '20+ years of niche modules',                detail: "Odoo's mature ecosystem and partner network.",                    competitor: 'yes',     buildlish: 'no' },
]

export const metadata = {
  title: 'Buildlish vs Odoo — Same coverage. 60 seconds, not 6 weeks.',
  description: "Odoo covers a lot but takes weeks to deploy. Buildlish covers the same ground, opens in 60 seconds, and the AI assistant handles the busywork.",
}

export default function Page() {
  return (
    <VsLayout
      competitorName="Odoo"
      competitorTagline="A classic ERP with a deep module library. Powerful but slow to deploy and heavy to customize."
      tagline="Odoo's coverage. Buildlish's speed."
      body="Odoo covers more business types than almost anyone — 20 years of work. But every deployment is a consulting project. Buildlish gives you the same kind of coverage, opens in 60 seconds, and lets non-technical operators shape the system from a sentence."
      rows={rows}
    />
  )
}
