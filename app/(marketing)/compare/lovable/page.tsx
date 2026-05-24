import { VsLayout } from '@/components/marketing/VsLayout'
import type { VsRow } from '@/components/marketing/VsTable'

const rows: VsRow[] = [
  { feature: 'Start from a sentence',                    detail: 'Both turn a prompt into something runnable.',                     competitor: 'yes',     buildlish: 'yes' },
  { feature: 'Output is a real business, not a website', detail: 'Lovable ships a website. Buildlish ships customers, invoices, workflows.', competitor: 'no', buildlish: 'yes' },
  { feature: 'Customers, orders, invoices already wired', detail: 'No need to design tables or set up payments.',                  competitor: 'partial', buildlish: 'yes' },
  { feature: 'Send invoices and get paid',               detail: 'Built in from day one.',                                          competitor: 'no',      buildlish: 'yes' },
  { feature: 'A team can sign in with the right access', detail: 'Production-grade accounts, roles, and permissions on by default.', competitor: 'partial', buildlish: 'yes' },
  { feature: 'Your own private workspace and domain',    detail: 'yourbusiness.buildlish.com, ready immediately.',                  competitor: 'no',      buildlish: 'yes' },
  { feature: 'Drag-and-drop workflow builder',           detail: 'Design how your business runs visually — no code.',               competitor: 'no',      buildlish: 'yes' },
  { feature: 'An AI assistant over your real data',      detail: 'Not a chatbot — it can act on customers, invoices, workflows.',   competitor: 'partial', buildlish: 'yes' },
  { feature: 'Generated website you can keep editing',   detail: "Lovable's strength.",                                              competitor: 'yes',     buildlish: 'partial' },
  { feature: 'A real customer portal',                   detail: 'Customers view orders, pay invoices, book appointments.',          competitor: 'no',      buildlish: 'yes' },
  { feature: 'Best for prototypes and one-off websites', detail: "Lovable's sweet spot.",                                            competitor: 'yes',     buildlish: 'partial' },
  { feature: 'Best for actually running a business',     detail: "Buildlish's sweet spot.",                                          competitor: 'no',      buildlish: 'yes' },
]

export const metadata = {
  title: 'Buildlish vs Lovable — A website, or a business?',
  description: 'Lovable generates a website. Buildlish generates the whole business — customers, invoices, workflows, AI assistant — ready to run.',
}

export default function Page() {
  return (
    <VsLayout
      competitorName="Lovable"
      competitorTagline="Prompt-to-website. You walk away with a great-looking site; you still build the business around it."
      tagline="Lovable gives you a website. Buildlish gives you a business."
      body="Lovable is amazing for one-off websites and prototypes. But you still have to design customers and invoices, set up payments, wire permissions, and find an AI tool. Buildlish does all of that for you — from the same kind of prompt — ready to run."
      rows={rows}
    />
  )
}
