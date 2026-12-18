import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { ContactSection } from '@/components/contact-section'

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#f6f4f0] text-[#171412]">
      <div className="mx-auto w-[min(100%-32px,1440px)] pt-8 sm:w-[min(100%-48px,1440px)] lg:w-[min(100%-80px,1440px)]">
        <Link
          href="/"
          className="inline-flex min-h-11 items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#77716e] transition-colors hover:text-[#ff4829]"
        >
          <ArrowLeft className="size-4" aria-hidden="true" />
          Back to Portfolio
        </Link>
      </div>
      <ContactSection />
    </main>
  )
}
