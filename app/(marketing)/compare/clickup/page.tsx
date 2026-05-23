import { VsLayout } from '@/components/marketing/VsLayout'
import type { VsRow } from '@/components/marketing/VsTable'

const rows: VsRow[] = [
  { feature: 'Prompt to working business',         detail: 'Type a sentence, get an ERP — no template setup.', competitor: 'no', buildlish: 'yes' },
  { feature: 'Real relational database',            detail: 'Foreign keys, joins, transactions, RLS.',            competitor: 'no', buildlish: 'yes' },
  { feature: 'Invoicing + payments',                detail: 'Built-in. Not a separate $20/seat integration.',     competitor: 'no', buildlish: 'yes' },
  { feature: 'Task & project management',           detail: "ClickUp's core. Buildlish offers it via the project module.", competitor: 'yes', buildlish: 'yes' },
  { feature: 'Docs + wikis',                        detail: 'Both ship lightweight docs.',                         competitor: 'yes', buildlish: 'partial' },
  { feature: 'Custom data models',                  detail: 'ClickUp Custom Fields cap out fast.',                 competitor: 'partial', buildlish: 'yes' },
  { feature: 'Per-tenant subdomain isolation',      detail: 'business.buildlish.com vs subspace inside ClickUp.',  competitor: 'no', buildlish: 'yes' },
  { feature: 'Auto-generated REST + GraphQL + MCP', detail: '665 AI tools from your data.',                         competitor: 'no', buildlish: 'yes' },
  { feature: 'Distributed workflows (Saga)',        detail: 'Cross-module transactions with compensation.',         competitor: 'no', buildlish: 'yes' },
  { feature: 'Open source · self-host',             detail: 'MIT. Fork it, run it on-prem.',                        competitor: 'no', buildlish: 'yes' },
  { feature: 'Mobile + offline',                    detail: 'Both ship native apps.',                              competitor: 'yes', buildlish: 'partial' },
  { feature: 'Pricing under 5 seats',               detail: 'ClickUp Free OK; pro+ from $7/seat.',                  competitor: 'yes', buildlish: 'yes' },
]

export const metadata = {
  title: 'Buildlish vs ClickUp — Tasks, or a real business?',
  description: 'ClickUp tracks tasks. Buildlish runs your business. Side-by-side comparison.',
}

export default function Page() {
  return (
    <VsLayout
      competitorName="ClickUp"
      competitorTagline="A task tracker with docs and chat. Strong project ops, weak data backbone — no real database, no built-in billing."
      tagline="ClickUp tracks tasks. Buildlish runs your business."
      body="ClickUp is a great project tool. But the moment you need real customers, invoices, and a customer portal, you're stitching together Stripe + Zapier + a CRM. Buildlish ships all of it — generated from one sentence."
      rows={rows}
    />
  )
}
