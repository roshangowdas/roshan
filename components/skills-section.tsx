'use client'

import * as React from 'react'
import Link from 'next/link'
import { ArrowUpRightIcon, XIcon } from 'lucide-react'
import { AsciiCursor } from '@/components/ui/ascii-cursor'
import PowerChip, { SKILL_NODES } from '@/components/ui/power-chip'

export function SkillsSection() {
  const [selectedIndex, setSelectedIndex] = React.useState<number | null>(0)

  const toggleNode = (index: number) => {
    setSelectedIndex((prev) => (prev === index ? null : index))
  }

  const activeNode = selectedIndex !== null ? SKILL_NODES[selectedIndex] : null

  return (
    <div className="dark relative overflow-hidden bg-[#171412] text-[#f6f4f0]">
      <AsciiCursor
        characters="✶✷✦☉∗ϟ{}<>/#*"
        size={36}
        spread={18}
        persistence={1.8}
        color="#ff4829"
        backgroundColor="rgba(255, 72, 41, 0.14)"
        density={0.75}
        scramble={0.45}
        scatter={0.45}
        gap={0.08}
        enableBloom
        bloomStrength={1.6}
      />

      <div className="relative z-10 mx-auto w-[min(100%-32px,1440px)] py-16 sm:w-[min(100%-48px,1440px)] sm:py-24 lg:w-[min(100%-80px,1440px)] lg:py-28">
        <div className="mb-10 flex flex-col gap-4 sm:mb-12">
          <p className="flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.2em] uppercase text-[#f6f4f0]">
            <span>Capabilities</span>
            <span aria-hidden="true" className="text-[#ff4829]">
              /
            </span>
            <span className="text-[#f6f4f0]/60">Technical Stack</span>
          </p>
          <h2 className="font-display text-[clamp(2rem,4.2vw,3.75rem)] leading-[0.95] font-black tracking-[0.03em] uppercase text-[#f6f4f0]">
            Skills <span className="text-[#ff4829]">&amp; Stack</span>
          </h2>
          <hr className="h-[2px] w-[52px] border-0 bg-[#ff4829]" />
          <p className="max-w-xl text-[14px] leading-relaxed text-[#f6f4f0]/70">
            Click any PowerChip node to inspect the languages, frameworks, databases, and tools behind my projects.
          </p>
        </div>

        {/* Mobile & Small Tablet (< 768px): legible PowerChip nodes */}
        <div className="flex flex-col items-center gap-5 md:hidden">
          <div className="flex flex-col items-center justify-center rounded-xl border border-[#27272A] bg-[radial-gradient(circle_at_50%_20%,#15D8FF_0%,#080E49_100%)] px-6 py-4 text-center shadow-lg">
            <span className="text-sm font-extrabold tracking-[0.12em] text-[#F4FFFF]">STACK</span>
            <span className="mt-1 font-mono text-[9px] font-semibold tracking-[0.16em] text-[#BDF7FF]">
              WEB STACK · MERN · NEXT
            </span>
          </div>
          <div className="h-5 w-px bg-gradient-to-b from-[#56DAFF] to-[#3F3F46]" aria-hidden="true" />
          <div className="grid w-full grid-cols-1 gap-3 sm:grid-cols-2">
            {SKILL_NODES.map(({ title, line1, line2, Icon }, i) => {
              const active = selectedIndex === i
              return (
                <button
                  key={title}
                  type="button"
                  onClick={() => toggleNode(i)}
                  aria-pressed={active}
                  className={`flex items-center gap-3.5 rounded-2xl border p-3.5 text-left transition-colors ${
                    active
                      ? 'border-[#ff4829] bg-[#1e1917]'
                      : 'border-[#27272A] bg-[#18181B]/90 hover:border-[#ff4829]/50'
                  }`}
                >
                  <div
                    className={`grid size-11 shrink-0 place-items-center rounded-xl border ${
                      active
                        ? 'border-[#ff4829] bg-[#ff4829]/15 text-[#ff4829]'
                        : 'border-[#27272A] bg-[#121215] text-[#E4E4E7]'
                    }`}
                  >
                    <Icon className="size-5" strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-extrabold tracking-[0.08em] text-[#f6f4f0]">{title}</p>
                    <p className="mt-0.5 font-mono text-[10px] leading-snug text-[#A1A1AA]">{line1}</p>
                    <p className="font-mono text-[10px] leading-snug text-[#A1A1AA]/80">{line2}</p>
                  </div>
                </button>
              )
            })}
          </div>
        </div>

        {/* Tablet & Desktop (>= 768px): full animated interactive PowerChip SVG */}
        <div className="hidden w-full items-center justify-center py-4 md:flex lg:py-8">
          <PowerChip
            className="h-auto w-full max-w-[1120px]"
            activeIndex={selectedIndex}
            onSelectNode={toggleNode}
          />
        </div>

        {/* Interactive Node Detail Drawer */}
        {activeNode && (
          <div className="mx-auto mt-8 max-w-3xl rounded-2xl border border-[#ff4829]/35 bg-[#1b1815]/95 p-5 shadow-2xl backdrop-blur-sm sm:p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-[#ff4829]">
                  Active Node · {activeNode.title}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[#f6f4f0]/80">{activeNode.summary}</p>
              </div>
              <div className="flex items-center gap-2">
                <Link
                  href={activeNode.relatedHref}
                  className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#ff4829] px-4 py-1.5 font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-[#f6f4f0] transition-colors hover:bg-[#f6f4f0] hover:text-[#171412]"
                >
                  <span>{activeNode.relatedLabel}</span>
                  <ArrowUpRightIcon className="size-3.5" aria-hidden="true" />
                </Link>
                <button
                  type="button"
                  onClick={() => setSelectedIndex(null)}
                  aria-label="Close skill node details"
                  className="grid size-10 place-items-center rounded-full border border-[#f6f4f0]/15 text-[#f6f4f0]/75 transition-colors hover:border-[#ff4829] hover:text-[#ff4829]"
                >
                  <XIcon className="size-4" aria-hidden="true" />
                </button>
              </div>
            </div>
            <div className="mt-4 flex flex-wrap gap-2">
              {activeNode.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-[#f6f4f0]/15 bg-[#171412] px-3 py-1 font-mono text-[11px] text-[#f6f4f0]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
