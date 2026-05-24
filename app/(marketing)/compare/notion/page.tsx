import { VsLayout } from '@/components/marketing/VsLayout'
import type { VsRow } from '@/components/marketing/VsTable'

const rows: VsRow[] = [
  { feature: 'Open for business in 60 seconds',           detail: 'Describe what you do, walk away with a working setup.',          competitor: 'no',      buildlish: 'yes' },
  { feature: 'Customers, orders, invoices all connected', detail: "Notion relations are loose — easy to lose track of who owes what.", competitor: 'partial', buildlish: 'yes' },
  { feature: 'Send invoices and get paid',                detail: 'Built in. Stop juggling Stripe + a separate invoicing tool.',    competitor: 'no',      buildlish: 'yes' },
  { feature: 'Permissions per row, per column',           detail: 'Notion permissions are at the page level.',                       competitor: 'partial', buildlish: 'yes' },
  { feature: 'Multi-step workflows that never lose data', detail: 'Notion Automations are rule-based and fragile.',                  competitor: 'partial', buildlish: 'yes' },
  { feature: 'Docs and team wiki',                        detail: "Notion's strength.",                                              competitor: 'yes',     buildlish: 'partial' },
  { feature: 'Your own private workspace and domain',     detail: 'Custom domains cost extra on Notion.',                            competitor: 'partial', buildlish: 'yes' },
  { feature: 'An AI assistant that acts on your data',    detail: 'Not just a chatbot — it can update records and run workflows.',   competitor: 'partial', buildlish: 'yes' },
  { feature: 'A real customer portal',                    detail: 'Customers view orders, pay invoices, book appointments.',          competitor: 'no',      buildlish: 'yes' },
  { feature: 'Beautiful block-based editor',              detail: "Notion's killer feature.",                                         competitor: 'yes',     buildlish: 'partial' },
  { feature: 'Works on phone, tablet, laptop',            detail: 'Both ship apps everywhere.',                                       competitor: 'yes',     buildlish: 'yes' },
  { feature: 'Affordable for small teams',                detail: 'Notion $10/user; Buildlish from $29 for the whole business.',     competitor: 'partial', buildlish: 'yes' },
]

export const metadata = {
  title: 'Buildlish vs Notion — Docs, or a real business?',
  description: 'Notion is a wiki with tables. Buildlish runs your whole business — customers, invoices, workflows, AI assistant — from one sentence.',
}

export default function Page() {
  return (
    <VsLayout
      competitorName="Notion"
      competitorTagline="A docs and wiki tool with lightweight databases. Great for notes; weak for the actual operations of a business."
      tagline="Notion writes docs. Buildlish runs businesses."
      body="Notion is the best collaborative wiki in the world. But its databases are flat and its automations are toys — you outgrow it the day you send your first invoice. Buildlish gives you the operating system Notion's tables aspire to be."
      rows={rows}
    />
  )
}
