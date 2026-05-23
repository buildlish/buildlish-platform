import { VsLayout } from '@/components/marketing/VsLayout'
import type { VsRow } from '@/components/marketing/VsTable'

const rows: VsRow[] = [
  { feature: 'Prompt to result',                detail: 'Both turn a sentence into something runnable.',      competitor: 'yes', buildlish: 'yes' },
  { feature: 'Output is a real business platform', detail: 'Lovable ships an app. Buildlish ships ERP + CRM + invoicing.', competitor: 'no', buildlish: 'yes' },
  { feature: 'Real database + relations',         detail: 'Lovable wires Supabase. Buildlish IS the database layer.', competitor: 'partial', buildlish: 'yes' },
  { feature: 'Built-in modules (CRM, invoicing, HR)', detail: 'Pre-built and discoverable. Lovable generates ad-hoc.', competitor: 'no', buildlish: 'yes' },
  { feature: 'Auto auth · ACL · multi-tenant',     detail: 'Production-grade out of the box.',                  competitor: 'partial', buildlish: 'yes' },
  { feature: 'Per-tenant subdomain provisioning',  detail: 'business.buildlish.com.',                            competitor: 'no', buildlish: 'yes' },
  { feature: 'No-code workflow / Saga editor',     detail: 'Build distributed flows visually.',                   competitor: 'no', buildlish: 'yes' },
  { feature: 'AI agents over real business data',  detail: '665 MCP tools per workspace.',                        competitor: 'partial', buildlish: 'yes' },
  { feature: 'Generated frontend code editable',   detail: "Lovable's strength — you own the React.",             competitor: 'yes', buildlish: 'partial' },
  { feature: 'Open source · self-host',             detail: 'MIT.',                                               competitor: 'no', buildlish: 'yes' },
  { feature: 'Best for prototypes / one-off apps',  detail: "Lovable's sweet spot.",                              competitor: 'yes', buildlish: 'partial' },
  { feature: 'Best for running a real business',    detail: "Buildlish's sweet spot.",                             competitor: 'no', buildlish: 'yes' },
]

export const metadata = {
  title: 'Buildlish vs Lovable — App, or a business?',
  description: 'Lovable generates an app. Buildlish generates an entire business platform — database, workflows, billing, AI.',
}

export default function Page() {
  return (
    <VsLayout
      competitorName="Lovable"
      competitorTagline="Prompt-to-app code generator. You get a Next.js project; you still build the business around it."
      tagline="Lovable gives you a project. Buildlish gives you a business."
      body="Lovable is amazing for prototypes and one-off web apps — you walk away with code you own. But you still have to design the data model, hook up auth, wire payments, build admin views, and connect AI tools. Buildlish does all of that for you, generated from the same kind of prompt, ready to run."
      rows={rows}
    />
  )
}
