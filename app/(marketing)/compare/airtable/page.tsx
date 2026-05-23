import { VsLayout } from '@/components/marketing/VsLayout'
import type { VsRow } from '@/components/marketing/VsTable'

const rows: VsRow[] = [
  { feature: 'Prompt to working business',          detail: 'Skip the base-design step entirely.',                competitor: 'no', buildlish: 'yes' },
  { feature: 'Real relational integrity',            detail: 'Airtable links are loose; no foreign-key enforcement.', competitor: 'partial', buildlish: 'yes' },
  { feature: 'Custom UI (not locked to grid)',       detail: 'Airtable Interfaces are constrained.',                competitor: 'partial', buildlish: 'yes' },
  { feature: 'Invoicing + payments built-in',        detail: 'Airtable: bring your own Stripe + script.',           competitor: 'no', buildlish: 'yes' },
  { feature: 'Spreadsheet-style editing',            detail: "Airtable's strength.",                                competitor: 'yes', buildlish: 'partial' },
  { feature: 'Row count limit',                      detail: 'Airtable plans cap at 50k–500k rows.',                 competitor: 'partial', buildlish: 'yes' },
  { feature: 'Per-tenant subdomain',                 detail: 'Airtable: shared workspace.com URLs.',                 competitor: 'no', buildlish: 'yes' },
  { feature: 'Self-host · open source',              detail: 'MIT.',                                                competitor: 'no', buildlish: 'yes' },
  { feature: 'Distributed workflows + Saga',         detail: 'Airtable Automations are single-script.',              competitor: 'partial', buildlish: 'yes' },
  { feature: 'Auto-generated API per record type',   detail: 'Airtable rate-limits + per-base API tokens.',          competitor: 'partial', buildlish: 'yes' },
  { feature: 'AI agents on your data',                detail: '665 MCP tools auto-exposed.',                          competitor: 'partial', buildlish: 'yes' },
  { feature: 'Pricing per seat',                      detail: 'Airtable from $20/user; Buildlish $29/workspace.',     competitor: 'partial', buildlish: 'yes' },
]

export const metadata = {
  title: 'Buildlish vs Airtable — Spreadsheet, or a real platform?',
  description: 'Airtable locks you into their UI. Buildlish gives you full models, workflows, and code you can own.',
}

export default function Page() {
  return (
    <VsLayout
      competitorName="Airtable"
      competitorTagline="Spreadsheet-meets-database. Strong for one-off trackers; brittle as the operations layer of a real business."
      tagline="Airtable tracks rows. Buildlish runs operations."
      body="Airtable is the world's most beautiful spreadsheet. But you'll hit row limits, formula limits, and UI limits the day your business gets serious. Buildlish gives you a real database, real workflows, real AI tools — and the source code if you ever want it."
      rows={rows}
    />
  )
}
