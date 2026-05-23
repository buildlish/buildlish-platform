'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { Sparkles, Menu, X } from 'lucide-react'

const LINKS = [
  { label: 'How it works', href: '/#how' },
  { label: 'Pricing',      href: '/pricing' },
  { label: 'Compare',      href: '/compare' },
  { label: 'Open source',  href: 'https://github.com/buildlish/buildlish' },
]

export function Nav() {
  const [open, setOpen] = useState(false)

  // Lock body scroll while the mobile sheet is open
  useEffect(() => {
    if (!open) return
    const original = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = original }
  }, [open])

  // Close on ESC
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <nav className="fixed top-0 w-full z-50 bg-[#09090b]/80 backdrop-blur-2xl border-b border-white/[0.04]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14">
          <Link href="/" className="flex items-center gap-2">
            <img src="/logo-white.svg" alt="Buildlish" className="h-6" />
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-7 text-[13px] text-gray-400">
            {LINKS.map((l) => (
              <Link key={l.label} href={l.href} className="hover:text-white transition-colors">
                {l.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden md:flex items-center gap-2.5">
            <Link
              href="/login"
              className="text-[13px] text-gray-300 hover:text-white px-3 py-1.5 transition-colors"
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

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            className="md:hidden p-2 -mr-2 text-gray-300 hover:text-white"
          >
            <Menu size={20} />
          </button>
        </div>
      </nav>

      {/* ── Mobile sheet menu ── */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[60] md:hidden"
              style={{
                background: 'rgba(9, 9, 11, 0.55)',
                backdropFilter: 'blur(8px)',
                WebkitBackdropFilter: 'blur(8px)',
              }}
              aria-hidden="true"
            />
            <motion.aside
              key="sheet"
              role="dialog"
              aria-modal="true"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="fixed right-0 top-0 z-[70] h-[100dvh] flex flex-col md:hidden"
              style={{
                width: 'min(88vw, 360px)',
                background: '#0e0e11',
                borderLeft: '1px solid rgba(255,255,255,0.06)',
                boxShadow: '-12px 0 48px rgba(0,0,0,0.45)',
              }}
            >
              {/* Header */}
              <div className="flex items-center justify-between px-5 h-14 border-b border-white/[0.06]">
                <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-2">
                  <img src="/logo-white.svg" alt="Buildlish" className="h-6" />
                </Link>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="p-2 -mr-2 text-gray-300 hover:text-white"
                >
                  <X size={20} />
                </button>
              </div>

              {/* Staggered links */}
              <div className="flex-1 overflow-y-auto px-5 py-6">
                <nav className="space-y-1">
                  {LINKS.map((l, i) => (
                    <motion.div
                      key={l.label}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.18 + i * 0.07, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <Link
                        href={l.href}
                        onClick={() => setOpen(false)}
                        className="block text-[15px] font-medium text-gray-200 hover:text-white py-3 transition-colors"
                      >
                        {l.label}
                      </Link>
                    </motion.div>
                  ))}
                </nav>
              </div>

              {/* Bottom CTAs */}
              <div className="px-5 pb-6 pt-4 border-t border-white/[0.06] space-y-2.5">
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="block text-center text-[14px] text-gray-200 hover:text-white border border-white/[0.10] hover:border-white/20 rounded-xl px-4 py-2.5 transition-colors"
                >
                  Sign in
                </Link>
                <Link
                  href="/#prompt"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-1.5 text-[14px] font-medium bg-white text-[#09090b] hover:bg-gray-200 rounded-xl px-4 py-2.5 transition-colors"
                >
                  <Sparkles size={14} />
                  Start free
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
