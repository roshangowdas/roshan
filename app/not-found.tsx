import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { SiteNavbar } from '@/components/site-navbar'
import { SiteFooter } from '@/components/site-footer'
import { CornerSocialDock } from '@/components/corner-social-dock'

export default function NotFound() {
  return (
    <div className="flex min-h-svh flex-col bg-[#f6f4f0] text-[#171412]">
      <SiteNavbar />
      <main className="mx-auto flex w-[min(100%-32px,1440px)] flex-1 flex-col items-start justify-center py-20 sm:w-[min(100%-48px,1440px)] lg:w-[min(100%-80px,1440px)]">
        <p className="flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.2em] uppercase text-[#171412]">
          <span>Error 404</span>
          <span aria-hidden="true" className="text-[#ff4829]">
            /
          </span>
          <span className="text-[#77716e]">Page Not Found</span>
        </p>
        <h1 className="mt-4 font-display text-[clamp(2.5rem,7vw,6rem)] font-black uppercase leading-[0.95] tracking-[0.03em] text-[#171412]">
          Lost in the <span className="text-[#ff4829]">Grid.</span>
        </h1>
        <hr className="mt-5 h-[2px] w-[52px] border-0 bg-[#ff4829]" />
        <p className="mt-5 max-w-[42ch] text-base leading-relaxed text-[#77716e]">
          The page you&apos;re looking for doesn&apos;t exist or has been moved. Head back to explore my projects, skills, and certificates.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#171412] px-6 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#f6f4f0] transition-colors hover:bg-[#ff4829]"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/contact"
            className="inline-flex min-h-11 items-center rounded-full border border-[#171412]/20 bg-[#fbf9f5] px-6 py-2.5 font-mono text-xs font-medium uppercase tracking-[0.12em] text-[#171412] transition-colors hover:border-[#ff4829] hover:text-[#ff4829]"
          >
            Contact Me
          </Link>
        </div>
      </main>
      <SiteFooter />
      <CornerSocialDock />
    </div>
  )
}
