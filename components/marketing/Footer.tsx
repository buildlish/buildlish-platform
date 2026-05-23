import Link from 'next/link'

const COLUMNS = [
  {
    title: 'Product',
    links: [
      { label: 'How it works',   href: '/#how' },
      { label: 'Pricing',        href: '/pricing' },
      { label: 'Compare',        href: '/compare' },
      { label: 'Open source',    href: 'https://github.com/buildlish/buildlish' },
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
    title: 'Help',
    links: [
      { label: 'Sign in',   href: '/login' },
      { label: 'Get started', href: '/signup' },
      { label: 'Status',     href: '/status' },
    ],
  },
]

export function Footer() {
  return (
    <footer className="border-t border-white/[0.04] py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-10 mb-12">
          <div className="col-span-2 sm:col-span-4 lg:col-span-1">
            <img src="/logo-white.svg" alt="Buildlish" className="h-6 mb-4" />
            <p className="text-[13px] text-gray-500 max-w-xs leading-relaxed">
              The agentic ERP. Prompt your business into existence.
            </p>
          </div>

          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="text-[13px] font-semibold text-white mb-4">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href} className="text-[13px] text-gray-400 hover:text-white transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-8 border-t border-white/[0.04] text-[12px] text-gray-500">
          <div>© {new Date().getFullYear()} Buildlish · Open source under MIT</div>
          <div className="flex items-center gap-5">
            <Link href="/legal/privacy" className="hover:text-white transition-colors">Privacy</Link>
            <Link href="/legal/terms" className="hover:text-white transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
