'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Menu, X } from 'lucide-react'

const LINKS = [
  { label: 'How it works', href: '/#how' },
  { label: 'Pricing',      href: '/pricing' },
  { label: 'Compare',      href: '/compare' },
  { label: 'Open source',  href: 'https://github.com/buildlish/buildlish' },
]

export function Nav() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const original = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = original }
  }, [open])

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  return (
    <>
      <nav
        className={[
          'fixed top-0 w-full z-50 transition-[background-color,border-color,backdrop-filter] duration-200',
          scrolled
            ? 'bg-white/85 backdrop-blur-xl border-b border-zinc-200/80'
            : 'bg-white/0 border-b border-transparent',
        ].join(' ')}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-14">
          <Link href="/" className="flex items-center gap-2">
            <img src="/logo.svg" alt="Buildlish" className="h-5 w-auto" />
          </Link>

          <div className="hidden md:flex items-center gap-7 text-[13px] text-zinc-600">
            {LINKS.map((l) => (
              <Link key={l.label} href={l.href} className="hover:text-zinc-950 transition-colors">
                {l.label}
              </Link>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-2">
            <Link
              href="/login"
              className="text-[13px] text-zinc-600 hover:text-zinc-950 px-3 py-1.5 transition-colors"
            >
              Sign in
            </Link>
            <Link
              href="/#prompt"
              className="inline-flex items-center gap-1.5 text-[13px] font-medium bg-zinc-950 text-white hover:bg-zinc-800 rounded-lg px-3.5 py-1.5 transition-colors"
            >
              Start free
              <ArrowRight size={13} />
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            aria-expanded={open}
            className="md:hidden p-2 -mr-2 text-zinc-700 hover:text-zinc-950"
          >
            <Menu size={20} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <>
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
              className="fixed inset-0 z-[60] md:hidden bg-zinc-950/30 backdrop-blur-sm"
              aria-hidden="true"
            />
            <motion.aside
              key="sheet"
              role="dialog"
              aria-modal="true"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="fixed right-0 top-0 z-[70] h-[100dvh] flex flex-col md:hidden bg-white border-l border-zinc-200"
              style={{ width: 'min(88vw, 360px)', boxShadow: '-12px 0 48px rgba(0,0,0,0.10)' }}
            >
              <div className="flex items-center justify-between px-5 h-14 border-b border-zinc-200/80">
                <Link href="/" onClick={() => setOpen(false)} className="flex items-center gap-2">
                  <img src="/logo.svg" alt="Buildlish" className="h-5 w-auto" />
                </Link>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="p-2 -mr-2 text-zinc-600 hover:text-zinc-950"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-5 py-6">
                <nav className="space-y-1">
                  {LINKS.map((l, i) => (
                    <motion.div
                      key={l.label}
                      initial={{ opacity: 0, x: 18 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.12 + i * 0.06, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <Link
                        href={l.href}
                        onClick={() => setOpen(false)}
                        className="block text-[15px] font-medium text-zinc-800 hover:text-zinc-950 py-3 transition-colors"
                      >
                        {l.label}
                      </Link>
                    </motion.div>
                  ))}
                </nav>
              </div>

              <div className="px-5 pb-6 pt-4 border-t border-zinc-200/80 space-y-2.5">
                <Link
                  href="/login"
                  onClick={() => setOpen(false)}
                  className="block text-center text-[14px] text-zinc-700 hover:text-zinc-950 border border-zinc-200 hover:border-zinc-300 rounded-xl px-4 py-2.5 transition-colors"
                >
                  Sign in
                </Link>
                <Link
                  href="/#prompt"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-1.5 text-[14px] font-medium bg-zinc-950 text-white hover:bg-zinc-800 rounded-xl px-4 py-2.5 transition-colors"
                >
                  Start free
                  <ArrowRight size={14} />
                </Link>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
