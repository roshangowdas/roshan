'use client'

import * as React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUpRightIcon, MenuIcon, XIcon } from 'lucide-react'

const NAV_LINKS = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Projects', href: '/#projects' },
  { label: 'Certificates', href: '/certificates' },
  { label: 'Skills', href: '/skills' },
]

export function SiteNavbar({ dark = false }: { dark?: boolean }) {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = React.useState(false)

  React.useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false)
    }
    const prev = document.documentElement.style.overflow
    document.documentElement.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.documentElement.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  const textClass = dark ? 'text-[#f6f4f0]' : 'text-[#171412]'
  const borderClass = dark ? 'border-[#f6f4f0]/20' : 'border-[#171412]/15'

  return (
    <>
      <header
        className={`relative z-30 border-b ${borderClass} ${
          dark ? 'bg-[#171412] text-[#f6f4f0]' : 'bg-[#f6f4f0] text-[#171412]'
        }`}
      >
        <div className="mx-auto flex min-h-16 w-[min(100%-32px,1440px)] items-center justify-between gap-4 py-2 sm:w-[min(100%-48px,1440px)] lg:w-[min(100%-80px,1440px)]">
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="site-mobile-drawer"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className={`inline-flex size-11 items-center justify-center rounded-full border ${borderClass} ${textClass} transition-colors hover:border-[#ff4829] hover:text-[#ff4829] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff4829] lg:hidden`}
          >
            {menuOpen ? <XIcon className="size-5" /> : <MenuIcon className="size-5" />}
          </button>

          <Link
            href="/"
            className="inline-flex min-h-11 items-center font-display text-2xl font-black tracking-[0.04em] uppercase text-[#ff4829]"
          >
            Roshan
          </Link>

          <nav aria-label="Primary navigation" className="hidden items-center gap-7 font-mono text-[13px] font-medium lg:flex">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? 'page' : undefined}
                  className={`inline-flex min-h-11 items-center transition-colors hover:text-[#ff4829] ${
                    active ? 'text-[#ff4829]' : textClass
                  }`}
                >
                  {link.label}
                </Link>
              )
            })}
          </nav>

          <Link
            href="/contact"
            aria-current={pathname === '/contact' ? 'page' : undefined}
            className={`inline-flex min-h-10 items-center gap-1.5 rounded-full px-4 py-1.5 font-mono text-[12px] font-medium uppercase tracking-[0.08em] transition-colors ${
              dark
                ? 'bg-[#ff4829] text-[#f6f4f0] hover:bg-[#f6f4f0] hover:text-[#171412]'
                : 'bg-[#171412] text-[#f6f4f0] hover:bg-[#ff4829]'
            }`}
          >
            <span>Contact</span>
            <ArrowUpRightIcon className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      </header>

      {menuOpen && (
        <div
          id="site-mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[#f6f4f0] px-5 py-6 text-[#171412] lg:hidden"
        >
          <div className="flex items-center justify-between">
            <span className="font-display text-2xl font-black tracking-[0.04em] uppercase text-[#ff4829]">
              Roshan
            </span>
            <button
              type="button"
              onClick={() => setMenuOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex size-11 items-center justify-center rounded-full border border-[#171412]/20 text-[#171412] transition-colors hover:border-[#ff4829] hover:text-[#ff4829]"
            >
              <XIcon className="size-5" />
            </button>
          </div>

          <ul className="flex flex-col gap-2 py-8">
            {[...NAV_LINKS, { label: 'Contact', href: '/contact' }].map((link) => {
              const active = pathname === link.href
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={active ? 'page' : undefined}
                    className={`flex min-h-12 items-center justify-between border-b border-[#171412]/10 py-3 font-display text-3xl font-black tracking-[0.03em] uppercase transition-colors hover:text-[#ff4829] ${
                      active ? 'text-[#ff4829]' : 'text-[#171412]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <ArrowUpRightIcon className="size-5 text-[#ff4829]" aria-hidden="true" />
                  </Link>
                </li>
              )
            })}
          </ul>

          <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#77716e]">
            Bengaluru, IN · Open to Internships &amp; Graduate Roles
          </p>
        </div>
      )}
    </>
  )
}
