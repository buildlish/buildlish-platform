import { VsLayout } from '@/components/marketing/VsLayout'
import type { VsRow } from '@/components/marketing/VsTable'

const rows: VsRow[] = [
  { feature: 'Prompt to working business',         detail: 'Sentence in, ERP out. Odoo needs weeks of setup.',   competitor: 'no', buildlish: 'yes' },
  { feature: 'AI-first / MCP server built-in',     detail: '665 tools auto-exposed for Claude/GPT.',              competitor: 'no', buildlish: 'yes' },
  { feature: 'Modern stack (TypeScript + React)',   detail: 'Odoo is Python + XML templates.',                     competitor: 'no', buildlish: 'yes' },
  { feature: 'No-code Saga editor for workflows',   detail: 'Distributed transactions with compensation.',          competitor: 'no', buildlish: 'yes' },
  { feature: 'Federated modules across servers',     detail: 'Run CRM, accounting, inventory on different hosts.', competitor: 'no', buildlish: 'yes' },
  { feature: 'Full module library',                  detail: 'CRM, sales, accounting, inventory, HR, etc.',         competitor: 'yes', buildlish: 'yes' },
  { feature: 'POS · manufacturing · e-commerce',     detail: "Odoo's depth across verticals.",                       competitor: 'yes', buildlish: 'partial' },
  { feature: 'Per-tenant subdomain · auto-provisioning', detail: 'Odoo SaaS exists but heavy.',                      competitor: 'partial', buildlish: 'yes' },
  { feature: 'Open source · MIT',                    detail: 'Odoo Community is LGPL; Enterprise is proprietary.',   competitor: 'partial', buildlish: 'yes' },
  { feature: 'Time to first record',                  detail: 'Buildlish: 60 seconds. Odoo: hours-to-weeks.',         competitor: 'no', buildlish: 'yes' },
  { feature: 'Mobile-first UI',                       detail: 'Odoo desktop-first; mobile is an afterthought.',       competitor: 'partial', buildlish: 'yes' },
  { feature: '20+ years of ecosystem · 30k+ apps',     detail: "Odoo's depth and partner network.",                    competitor: 'yes', buildlish: 'no' },
]

export const metadata = {
  title: 'Buildlish vs Odoo — Same domain, modern stack.',
  description: 'Odoo takes weeks. Buildlish takes 60 seconds. Same coverage, modern stack, agent-first.',
}

export default function Page() {
  return (
    <VsLayout
      competitorName="Odoo"
      competitorTagline="Open-source ERP in Python + XML. Deep module library; slow to deploy and customize."
      tagline="Odoo's coverage, Buildlish's velocity."
      body="Odoo covers more verticals than anyone — 20 years of ecosystem. But every deployment is a consulting project. Buildlish takes Odoo's domain coverage and ships it on a modern stack that boots in seconds, talks to AI natively, and lets non-technical operators build the thing they need from a prompt."
      rows={rows}
    />
  )
}
