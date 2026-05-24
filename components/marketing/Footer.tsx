import Link from 'next/link'

const COLUMNS = [
  {
    title: 'Product',
    links: [
      { label: 'How it works', href: '/#how' },
      { label: 'Pricing',      href: '/pricing' },
      { label: 'Compare',      href: '/compare' },
      { label: 'Open source',  href: 'https://github.com/buildlish/buildlish' },
    ],
  },
  {
    title: 'Compare',
    links: [
      { label: 'vs ClickUp',  href: '/compare/clickup' },
      { label: 'vs Notion',   href: '/compare/notion' },
      { label: 'vs Airtable', href: '/compare/airtable' },
      { label: 'vs Odoo',     href: '/compare/odoo' },
      { label: 'vs Lovable',  href: '/compare/lovable' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'GitHub',  href: 'https://github.com/buildlish/buildlish' },
      { label: 'Contact', href: 'mailto:hello@buildlish.com' },
    ],
  },
  {
    title: 'Get started',
    links: [
      { label: 'Sign in',      href: '/login' },
      { label: 'Create account', href: '/signup' },
      { label: 'Status',       href: '/status' },
    ],
  },
]

export function Footer() {
  return (
    <footer className="border-t border-zinc-200/80 py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-10 mb-12">
          <div className="col-span-2 sm:col-span-4 lg:col-span-1">
            <img src="/logo.svg" alt="Buildlish" className="h-5 w-auto mb-4" />
            <p className="text-[13px] text-zinc-500 max-w-xs leading-relaxed">
              The prompt-to-business platform. One sentence, a working operating system.
            </p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="text-[12.5px] font-semibold text-zinc-950 uppercase tracking-wide mb-4">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-[13px] text-zinc-600 hover:text-zinc-950 transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-8 border-t border-zinc-200/80 text-[12px] text-zinc-500">
          <div>© {new Date().getFullYear()} Buildlish · Open source under MIT</div>
          <div className="flex items-center gap-5">
            <Link href="/legal/privacy" className="hover:text-zinc-950 transition-colors">Privacy</Link>
            <Link href="/legal/terms" className="hover:text-zinc-950 transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
