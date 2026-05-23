import Link from 'next/link'
import { Sparkles } from 'lucide-react'

export function Nav() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-[#09090b]/80 backdrop-blur-2xl border-b border-white/[0.04]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14">
        <Link href="/" className="flex items-center gap-2">
          <img src="/logo-white.svg" alt="Buildlish" className="h-6" />
        </Link>

        <div className="hidden md:flex items-center gap-7 text-[13px] text-gray-400">
          <Link href="/#how" className="hover:text-white transition-colors">How it works</Link>
          <Link href="/pricing" className="hover:text-white transition-colors">Pricing</Link>
          <Link href="/compare" className="hover:text-white transition-colors">Compare</Link>
          <a href="https://github.com/buildlish/buildlish" className="hover:text-white transition-colors">Open source</a>
        </div>

        <div className="flex items-center gap-2.5">
          <Link
            href="/login"
            className="hidden sm:inline-flex text-[13px] text-gray-300 hover:text-white px-3 py-1.5 transition-colors"
          >
            Sign in
          </Link>
          <Link
            href="/#prompt"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium bg-white text-[#09090b] hover:bg-gray-200 rounded-lg px-3.5 py-1.5 transition-colors"
          >
            <Sparkles size={13} />
            Start free
          </Link>
        </div>
      </div>
    </nav>
  )
}
