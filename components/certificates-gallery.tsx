'use client'

import { useEffect, useState } from 'react'
import { XIcon } from 'lucide-react'
import { ArcGallery, type ArcItem } from '@/components/ui/arc-gallery'

const CERTIFICATES: ArcItem[] = [
  {
    image: '/certificates/cognifyz-internship.jpg',
    title: 'Cognifyz Internship',
    caption: 'Front-End Development Intern · Cognifyz Technologies (Jan 2026).',
  },
  {
    image: '/certificates/cisco-js-2.jpg',
    title: 'JavaScript Essentials 2',
    caption: 'Cisco Networking Academy & JS Institute · NCET (May 2026).',
  },
  {
    image: '/certificates/cisco-js-1.png',
    title: 'JavaScript Essentials 1',
    caption: 'Cisco Networking Academy & JS Institute · NCET (Mar 2026).',
  },
  {
    image: '/certificates/redhat-python.jpg',
    title: 'Python with Red Hat',
    caption: 'Python Programming with Red Hat (AD141 - RHA) · 32 Credit Hours (Mar 2026).',
  },
  {
    image: '/certificates/scaler-java.png',
    title: 'Java Fundamentals',
    caption: 'Scaler Topics · Certificate of Excellence (Feb 2026).',
  },
  {
    image: '/certificates/cisco-css.jpg',
    title: 'CSS Essentials',
    caption: 'Cisco Networking Academy & JS Institute · NCET (Feb 2026).',
  },
  {
    image: '/certificates/cisco-html.jpg',
    title: 'HTML Essentials',
    caption: 'Cisco Networking Academy & JS Institute · NCET (Nov 2025).',
  },
  {
    image: '/certificates/scholarhat-js.jpg',
    title: 'JavaScript Course',
    caption: 'ScholarHat · JavaScript Programming For Beginners (Mar 2026).',
  },
  {
    image: '/certificates/hp-ai-beginners.jpg',
    title: 'AI for Beginners',
    caption: 'HP LIFE & HP Foundation · Certificate of Completion (Jan 2026).',
  },
  {
    image: '/certificates/google-workspace-gemini.jpg',
    title: 'Workspace with Gemini',
    caption: 'Google Cloud & Simplilearn SkillUP (Nov 2025).',
  },
  {
    image: '/certificates/365-ai-agents.jpg',
    title: 'AI Agents & Agentic AI',
    caption: '365 DataScience · Certificate of Achievement (Nov 2025).',
  },
  {
    image: '/certificates/simplilearn-ai-healthcare.jpg',
    title: 'AI in Healthcare',
    caption: 'Simplilearn SkillUP · Certificate of Completion (Nov 2025).',
  },
]

export function CertificatesGallery({ captureVerticalWheel = true }: { captureVerticalWheel?: boolean }) {
  const [selected, setSelected] = useState<ArcItem | null>(null)

  useEffect(() => {
    if (!selected) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selected])

  return (
    <>
      <ArcGallery
        items={CERTIFICATES}
        curve={1}
        split={1}
        parallax={0.8}
        zoom={1.06}
        ratio={1.38}
        accent="#171412"
        ink="#77716e"
        titleWeight={700}
        captionWeight={400}
        captureVerticalWheel={captureVerticalWheel}
        className="bg-[#f6f4f0] font-sans text-[#171412]"
        onItemClick={(item) => setSelected(item)}
        cursor={
          <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#ff4829] font-mono text-[11px] font-medium tracking-[0.12em] uppercase text-[#f6f4f0] shadow-[0_16px_36px_-12px_rgba(23,20,18,0.45)]">
            View
          </span>
        }
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 z-10 mx-auto w-[min(100%-32px,1440px)] pt-[6svh] sm:w-[min(100%-48px,1440px)] lg:w-[min(100%-80px,1440px)]">
          <p className="mb-3 flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.2em] uppercase text-[#171412]">
            <span>Credentials</span>
            <span aria-hidden="true" className="text-[#ff4829]">
              /
            </span>
            <span className="text-[#77716e]">12 Verified</span>
          </p>
          <h2 className="font-display text-[clamp(2rem,4vw,3.5rem)] leading-[0.98] font-black tracking-[-0.03em] uppercase text-[#171412]">
            Certificates <span className="text-[#77716e] pointer-coarse:hidden">· Scroll or Drag</span>
            <span className="hidden text-[#77716e] pointer-coarse:inline">· Swipe</span>
          </h2>
          <hr className="mt-4 h-[2px] w-[52px] border-0 bg-[#ff4829]" />
        </div>
      </ArcGallery>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selected.title}
          onClick={() => setSelected(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#171412]/80 p-4 backdrop-blur-sm"
        >
          <div
            className="relative flex max-h-[90svh] max-w-4xl flex-col gap-3 rounded-[12px] bg-[#fbf9f5] p-4 text-[#171412] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <h3 className="font-display text-lg font-black uppercase tracking-[-0.01em]">{selected.title}</h3>
                {selected.caption && <p className="font-mono text-[12px] text-[#77716e]">{selected.caption}</p>}
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close certificate preview"
                className="grid size-11 shrink-0 place-items-center rounded-full border border-[#171412]/15 text-[#171412] transition-colors hover:border-[#ff4829] hover:text-[#ff4829]"
              >
                <XIcon className="size-4" />
              </button>
            </div>
            {/* eslint-disable-next-line @next/next/no-img-element -- local static certificate */}
            <img
              src={selected.image}
              alt={selected.title}
              className="max-h-[75svh] w-auto rounded-[8px] border border-[#171412]/10 object-contain"
            />
          </div>
        </div>
      )}
    </>
  )
}
