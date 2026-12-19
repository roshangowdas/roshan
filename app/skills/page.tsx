import type { Metadata } from 'next'
import Link from 'next/link'
import { SkillsSection } from '@/components/skills-section'

export const metadata: Metadata = {
  title: 'Skills — Roshan Gowda S',
  description: 'Technical skills, languages, frameworks, databases, and developer tools of Roshan Gowda S.',
}

export default function SkillsPage() {
  return (
    <main className="min-h-svh bg-[#171412] text-[#f6f4f0]">
      <header className="mx-auto flex min-h-16 w-[min(100%-32px,1440px)] flex-wrap items-center justify-between gap-3 py-2 sm:w-[min(100%-48px,1440px)] lg:w-[min(100%-80px,1440px)]">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center font-display text-xl font-black tracking-[0.04em] uppercase text-[#ff4829]"
        >
          Roshan
        </Link>
        <nav
          aria-label="Skills navigation"
          className="flex flex-wrap items-center gap-3 font-mono text-[11px] font-medium tracking-[0.1em] uppercase sm:gap-6 sm:text-[12px]"
        >
          <Link href="/" className="inline-flex min-h-11 items-center transition-colors hover:text-[#ff4829]">
            Home
          </Link>
          <Link href="/#projects" className="inline-flex min-h-11 items-center transition-colors hover:text-[#ff4829]">
            Projects
          </Link>
          <Link href="/certificates" className="inline-flex min-h-11 items-center transition-colors hover:text-[#ff4829]">
            Certificates
          </Link>
          <a
            href="mailto:0243roshan@gmail.com"
            className="inline-flex min-h-10 items-center rounded-full bg-[#ff4829] px-4 py-1.5 text-[#f6f4f0] transition-colors hover:bg-[#f6f4f0] hover:text-[#171412]"
          >
            Contact
          </a>
        </nav>
      </header>
      <SkillsSection />
    </main>
  )
}
