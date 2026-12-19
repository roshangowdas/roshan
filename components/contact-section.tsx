'use client'

import * as React from 'react'
import { Mail, MapPin, Phone } from 'lucide-react'
import { PaperPlane, type PaperPlaneData } from '@/components/ui/paper-plane'

export function ContactSection() {
  const [status, setStatus] = React.useState<{ type: 'idle' | 'sent' | 'error'; message?: string }>({
    type: 'idle',
  })

  const handleSubmit = async (data: PaperPlaneData) => {
    setStatus({ type: 'idle' })
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      })
      const json = (await res.json().catch(() => ({}))) as { error?: string }
      if (!res.ok) {
        setStatus({ type: 'error', message: json.error || 'Could not send message. Please email directly.' })
        return
      }
      setStatus({ type: 'sent', message: 'Message delivered directly to Roshan.' })
    } catch {
      setStatus({ type: 'error', message: 'Network error. Please email 0243roshan@gmail.com directly.' })
    }
  }

  return (
    <div className="mx-auto w-[min(100%-32px,1440px)] py-20 sm:w-[min(100%-48px,1440px)] lg:w-[min(100%-80px,1440px)] lg:py-28">
      <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,460px)] lg:gap-16">
        <div>
          <p className="flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.2em] uppercase text-[#171412]">
            <span>Contact</span>
            <span aria-hidden="true" className="text-[#ff4829]">
              /
            </span>
            <span className="text-[#77716e]">Get in Touch</span>
          </p>
          <h2 className="mt-4 font-display text-[clamp(2.25rem,5vw,4.5rem)] font-black uppercase leading-[0.95] tracking-[0.03em] text-[#171412]">
            Send a note,
            <br />
            let&apos;s <span className="text-[#77716e]">build.</span>
          </h2>
          <hr className="mt-5 h-[2px] w-[52px] border-0 bg-[#ff4829]" />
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
          {status.type !== 'idle' && (
            <p
              role="status"
              className={`mt-3 text-center font-mono text-xs ${
                status.type === 'error' ? 'text-[#ff4829]' : 'text-[#77716e]'
              }`}
            >
              {status.message}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
