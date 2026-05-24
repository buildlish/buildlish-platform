import { VsLayout } from '@/components/marketing/VsLayout'
import type { VsRow } from '@/components/marketing/VsTable'

const rows: VsRow[] = [
  { feature: 'Open for business in 60 seconds',         detail: 'Describe what you do, walk away with a working setup.',         competitor: 'no',      buildlish: 'yes' },
  { feature: 'Customers, orders, invoices all connected', detail: "ClickUp's data is task-shaped — building a real CRM is a stretch.", competitor: 'no', buildlish: 'yes' },
  { feature: 'Send invoices and get paid',              detail: 'Built in. No add-ons, no per-seat integration tax.',            competitor: 'no',      buildlish: 'yes' },
  { feature: 'Track tasks and projects',                detail: "ClickUp's strong suit. Buildlish does it too via the project module.", competitor: 'yes', buildlish: 'yes' },
  { feature: 'Docs and notes',                          detail: 'Both ship lightweight docs.',                                    competitor: 'yes',     buildlish: 'partial' },
  { feature: 'Make your own data fields',               detail: 'ClickUp Custom Fields hit limits fast.',                         competitor: 'partial', buildlish: 'yes' },
  { feature: 'Your own private workspace and domain',   detail: 'yourbusiness.buildlish.com vs a subspace inside ClickUp.',       competitor: 'no',      buildlish: 'yes' },
  { feature: 'An AI assistant that knows your business', detail: "Not a chatbot — it can act on your data.",                       competitor: 'no',      buildlish: 'yes' },
  { feature: 'Multi-step workflows that never lose data', detail: 'Quote → order → invoice, automated and safe.',                  competitor: 'no',      buildlish: 'yes' },
  { feature: 'A real customer portal',                  detail: 'Customers view orders, pay invoices, book appointments.',         competitor: 'no',      buildlish: 'yes' },
  { feature: 'Works on phone, tablet, laptop',          detail: 'Both ship apps that work everywhere.',                            competitor: 'yes',     buildlish: 'yes' },
  { feature: 'Affordable for small teams',              detail: 'ClickUp Free is fine; Pro from $7/seat. Buildlish free for one business.', competitor: 'yes', buildlish: 'yes' },
]

export const metadata = {
  title: 'Buildlish vs ClickUp — Tasks, or a real business?',
  description: 'ClickUp tracks tasks. Buildlish runs your business — customers, invoices, workflows, AI assistant — all from one prompt.',
}

export default function Page() {
  return (
    <VsLayout
      competitorName="ClickUp"
      competitorTagline="A task tracker with docs and chat. Strong on projects, weak on the operations side — no real customer system, no built-in invoicing."
      tagline="ClickUp tracks tasks. Buildlish runs your business."
      body="ClickUp is great for project ops. But the moment you need real customers, invoices, and a place for buyers to log in, you're back to stitching together five tools. Buildlish gives you all of it — from a single sentence."
      rows={rows}
    />
  )
}
