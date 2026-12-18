'use client'

import { Mail, MapPin, Phone } from 'lucide-react'
import { PaperPlane, type PaperPlaneData } from '@/components/ui/paper-plane'

export function ContactSection() {
  const handleSubmit = (data: PaperPlaneData) => {
    const subject = encodeURIComponent(`Portfolio Inquiry from ${data.name || 'Visitor'}`)
    const body = encodeURIComponent(`${data.message}\n\nFrom: ${data.name || 'Visitor'} (${data.email})`)
    window.location.href = `mailto:0243roshan@gmail.com?subject=${subject}&body=${body}`
  }

  return (
    <div className="mx-auto w-[min(100%-32px,1440px)] py-20 sm:w-[min(100%-48px,1440px)] lg:w-[min(100%-80px,1440px)] lg:py-28">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)] lg:gap-16">
        <div>
          <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#ff4829]">
            ( Contact )
          </p>
          <h2 className="mt-4 font-display text-[clamp(2.25rem,5vw,4.5rem)] font-black uppercase leading-[0.95] tracking-[0.03em] text-[#171412]">
            Send a note,
            <br />
            let&apos;s build.
          </h2>
          <p className="mt-5 max-w-[44ch] font-sans text-base leading-relaxed text-[#77716e] sm:text-lg">
            Open to Software Developer Graduate Associate roles, full-stack MERN / Next.js projects, and open-source collaboration. Write your letter on the sheet and hit <span className="font-medium text-[#171412]">Fold &amp; send</span>.
          </p>

          <dl className="mt-8 grid gap-4 border-t border-[#171412]/10 pt-6 font-mono text-xs sm:grid-cols-3">
            <div className="flex items-start gap-2.5">
              <Mail className="mt-0.5 size-4 shrink-0 text-[#ff4829]" aria-hidden="true" />
              <div>
                <dt className="uppercase tracking-[0.14em] text-[#77716e]">Email</dt>
                <dd className="mt-1">
                  <a
                    href="mailto:0243roshan@gmail.com"
                    className="break-all font-medium text-[#171412] underline decoration-[#ff4829] underline-offset-4 hover:text-[#ff4829]"
                  >
                    0243roshan@gmail.com
                  </a>
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <Phone className="mt-0.5 size-4 shrink-0 text-[#ff4829]" aria-hidden="true" />
              <div>
                <dt className="uppercase tracking-[0.14em] text-[#77716e]">Phone</dt>
                <dd className="mt-1">
                  <a href="tel:+916366309511" className="font-medium text-[#171412] hover:text-[#ff4829]">
                    +91 6366309511
                  </a>
                </dd>
              </div>
            </div>

            <div className="flex items-start gap-2.5">
              <MapPin className="mt-0.5 size-4 shrink-0 text-[#ff4829]" aria-hidden="true" />
              <div>
                <dt className="uppercase tracking-[0.14em] text-[#77716e]">Location</dt>
                <dd className="mt-1 font-medium text-[#171412]">Bengaluru, IN</dd>
              </div>
            </div>
          </dl>
        </div>

        <div className="w-full">
          <PaperPlane
            to="Roshan"
            accent="#ff4829"
            watermark={false}
            sentTitle="Your letter is in the air"
            placeholder="Write a hello, a project idea, or a role..."
            onSubmit={handleSubmit}
          />
        </div>
      </div>
    </div>
  )
}
