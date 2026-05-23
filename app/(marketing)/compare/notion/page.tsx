import { VsLayout } from '@/components/marketing/VsLayout'
import type { VsRow } from '@/components/marketing/VsTable'

const rows: VsRow[] = [
  { feature: 'Prompt to working business',          detail: 'Type a sentence, get a working ERP.',                   competitor: 'no', buildlish: 'yes' },
  { feature: 'Real foreign keys + joins',            detail: 'Notion relations are weak refs, not enforced.',          competitor: 'partial', buildlish: 'yes' },
  { feature: 'Row-level + column-level ACL',         detail: 'Notion permissions are page-level.',                      competitor: 'partial', buildlish: 'yes' },
  { feature: 'Workflows + automations',              detail: 'Notion Automations are rule-based; no Sagas.',            competitor: 'partial', buildlish: 'yes' },
  { feature: 'Invoicing + payments built-in',        detail: 'Notion: bring your own Stripe.',                          competitor: 'no', buildlish: 'yes' },
  { feature: 'Docs + wikis + collaboration',         detail: "Notion's strength.",                                      competitor: 'yes', buildlish: 'partial' },
  { feature: 'Per-tenant subdomain',                 detail: 'Custom domain costs extra on Notion.',                    competitor: 'partial', buildlish: 'yes' },
  { feature: 'Auto-generated REST / GraphQL / MCP',  detail: 'Notion API is read-mostly + slow.',                       competitor: 'partial', buildlish: 'yes' },
  { feature: 'Self-host · open source',              detail: 'MIT.',                                                    competitor: 'no', buildlish: 'yes' },
  { feature: 'AI agents that act on your data',      detail: '665 MCP tools auto-generated.',                            competitor: 'partial', buildlish: 'yes' },
  { feature: 'Block-based editor for content',       detail: "Notion's killer feature.",                                 competitor: 'yes', buildlish: 'partial' },
  { feature: 'Pricing for a small team',             detail: 'Notion $10/user; Buildlish from $29/workspace.',           competitor: 'yes', buildlish: 'yes' },
]

export const metadata = {
  title: 'Buildlish vs Notion — Docs, or a real business platform?',
  description: 'Notion is a wiki with tables. Buildlish ships an ERP — real database, workflows, billing, AI agents.',
}

export default function Page() {
  return (
    <VsLayout
      competitorName="Notion"
      competitorTagline="A docs and wiki tool with lightweight databases. Great for content; weak for operations."
      tagline="Notion writes docs. Buildlish writes businesses."
      body="Notion is the best collaborative wiki in the world. But its databases are flat, its automations are toys, and you'll outgrow it the day you bill a customer. Buildlish gives you the operating system Notion's tables aspire to be."
      rows={rows}
    />
  )
}
