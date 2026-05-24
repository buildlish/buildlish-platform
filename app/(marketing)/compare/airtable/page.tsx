import { VsLayout } from '@/components/marketing/VsLayout'
import type { VsRow } from '@/components/marketing/VsTable'

const rows: VsRow[] = [
  { feature: 'Open for business in 60 seconds',           detail: 'Skip the base-design step entirely.',                            competitor: 'no',      buildlish: 'yes' },
  { feature: 'Customers, orders, invoices all connected', detail: "Airtable links are loose — invoices, orders, and customers drift apart.", competitor: 'partial', buildlish: 'yes' },
  { feature: 'A real app, not a glorified grid',          detail: 'Airtable Interfaces are pretty but limited.',                     competitor: 'partial', buildlish: 'yes' },
  { feature: 'Send invoices and get paid',                detail: 'Built in. No DIY Stripe scripts.',                                competitor: 'no',      buildlish: 'yes' },
  { feature: 'Spreadsheet-style editing when you want it', detail: "Airtable's strength.",                                            competitor: 'yes',     buildlish: 'partial' },
  { feature: 'No row limits that surprise you',           detail: 'Airtable plans cap at 50k–500k rows.',                            competitor: 'partial', buildlish: 'yes' },
  { feature: 'Your own private workspace and domain',     detail: 'Airtable: shared workspace URLs.',                                competitor: 'no',      buildlish: 'yes' },
  { feature: 'Multi-step workflows that never lose data', detail: 'Airtable Automations are single-step scripts.',                   competitor: 'partial', buildlish: 'yes' },
  { feature: 'A real customer portal',                    detail: 'Customers view orders, pay invoices, book appointments.',          competitor: 'no',      buildlish: 'yes' },
  { feature: 'An AI assistant that knows your business',  detail: 'Not just a chatbot — it can act on your data.',                   competitor: 'partial', buildlish: 'yes' },
  { feature: 'Works on phone, tablet, laptop',            detail: 'Both work everywhere.',                                            competitor: 'yes',     buildlish: 'yes' },
  { feature: 'Predictable team pricing',                  detail: 'Airtable from $20/user; Buildlish from $29 per business.',         competitor: 'partial', buildlish: 'yes' },
]

export const metadata = {
  title: 'Buildlish vs Airtable — Spreadsheet, or a real business?',
  description: 'Airtable lets you build trackers. Buildlish gives you a real business — customers, invoices, workflows, AI assistant — from one sentence.',
}

export default function Page() {
  return (
    <VsLayout
      competitorName="Airtable"
      competitorTagline="A spreadsheet-meets-database tool. Strong for one-off trackers; brittle as the operations layer of a real business."
      tagline="Airtable tracks rows. Buildlish runs operations."
      body="Airtable is the world's most beautiful spreadsheet. But you'll hit row limits, formula limits, and UI limits the day your business gets serious. Buildlish gives you the whole operation — invoices, workflows, an AI assistant, and a customer portal — ready on day one."
      rows={rows}
    />
  )
}
