import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'Buildlish — Describe your business. Open for business tonight.',
  description:
    'Tell Buildlish what you do. We set up your customers, products, invoices, workflows, and AI assistant — live on your own workspace in under a minute. No setup. No training. No code.',
  keywords: [
    'small business software',
    'crm',
    'invoicing',
    'erp',
    'ai assistant',
    'business operations',
    'customer portal',
    'business platform',
  ],
  openGraph: {
    title: 'Buildlish — Describe your business. Open for business tonight.',
    description:
      'Tell us what you do. We build your customers, products, invoices, workflows, and AI assistant — live in under a minute.',
    url: 'https://buildlish.com',
    siteName: 'Buildlish',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Buildlish — Describe your business. Open for business tonight.',
    description:
      'One sentence becomes a working business — customers, invoices, workflows, AI assistant — in 60 seconds.',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  )
}
