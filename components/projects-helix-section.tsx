'use client'

import * as React from 'react'
import { XIcon } from 'lucide-react'
import HelixRibbonHero, { type HelixProject } from '@/components/ui/helix-ribbon-hero'
import ReadingMorphCard, { type ReadingScene, type ReadingStat } from '@/components/ui/reading-morph-card'

interface ProjectDetail {
  title: string
  subtitle: string
  synopsis: string
  stats: ReadingStat[]
  scenes: ReadingScene[]
}

const HELIX_PROJECTS: HelixProject[] = [
  { src: 'https://kedhar-components.pages.dev/helix-ribbon-hero/client-01.webp', title: 'CollabSpace' },
  { src: 'https://kedhar-components.pages.dev/helix-ribbon-hero/client-02.webp', title: 'Community Resource Sharing' },
  { src: 'https://kedhar-components.pages.dev/helix-ribbon-hero/client-03.webp', title: 'AI-PetCare' },
  { src: 'https://kedhar-components.pages.dev/helix-ribbon-hero/client-04.webp', title: 'React UI Library (npm)' },
  { src: 'https://kedhar-components.pages.dev/helix-ribbon-hero/client-05.webp', title: 'Cognifyz Web Suite' },
  { src: 'https://kedhar-components.pages.dev/helix-ribbon-hero/client-06.webp', title: 'ToriiMinds MERN Apps' },
  { src: 'https://kedhar-components.pages.dev/helix-ribbon-hero/client-07.webp', title: 'Sprint Kanban & Chat' },
  { src: 'https://kedhar-components.pages.dev/helix-ribbon-hero/client-08.webp', title: '10 RESTful APIs' },
  { src: 'https://kedhar-components.pages.dev/helix-ribbon-hero/client-09.webp', title: 'PostgreSQL RLS' },
  { src: 'https://kedhar-components.pages.dev/helix-ribbon-hero/client-10.webp', title: 'Pet Health UI' },
  { src: 'https://kedhar-components.pages.dev/helix-ribbon-hero/client-11.webp', title: 'npm Open Source' },
  { src: 'https://kedhar-components.pages.dev/helix-ribbon-hero/client-12.webp', title: 'AI-Assisted Dev' },
]

const PROJECT_DETAILS: ProjectDetail[] = [
  {
    title: 'CollabSpace',
    subtitle: 'Real-Time Team Collaboration · MERN + Socket.io',
    synopsis:
      'Engineered a real-time team collaboration workspace with sprint Kanban boards, live presence, and instant messaging backed by MongoDB, Express.js, React, Node.js, and Socket.io.',
    stats: [
      { value: 'MERN', label: 'Stack' },
      { value: 'Socket.io', label: 'Realtime' },
      { value: 'Live', label: 'Kanban' },
      { value: '2026', label: 'Shipped', restOnly: true },
    ],
    scenes: [
      { src: 'https://kedhar-components.pages.dev/helix-ribbon-hero/client-01.webp', alt: 'CollabSpace workspace overview' },
      { src: 'https://kedhar-components.pages.dev/helix-ribbon-hero/client-07.webp', alt: 'Sprint Kanban board and live team chat' },
      { src: 'https://kedhar-components.pages.dev/helix-ribbon-hero/client-08.webp', alt: 'RESTful API and Socket.io event architecture' },
    ],
  },
  {
    title: 'Community Resource Sharing',
    subtitle: 'Full-Stack Platform · Next.js + Supabase + PostgreSQL',
    synopsis:
      'Built a neighborhood resource-sharing platform featuring PostgreSQL Row-Level Security (RLS), role-based access control, and real-time availability tracking via Supabase.',
    stats: [
      { value: 'Next.js', label: 'Frontend' },
      { value: 'Postgres', label: 'RLS Auth' },
      { value: 'Supabase', label: 'Backend' },
      { value: '2026', label: 'Shipped', restOnly: true },
    ],
    scenes: [
      { src: 'https://kedhar-components.pages.dev/helix-ribbon-hero/client-02.webp', alt: 'Community Resource Sharing platform preview' },
      { src: 'https://kedhar-components.pages.dev/helix-ribbon-hero/client-09.webp', alt: 'PostgreSQL Row-Level Security policies' },
    ],
  },
  {
    title: 'AI-PetCare',
    subtitle: 'Intelligent Pet Health Assistant · React + AI',
    synopsis:
      'Designed and implemented an AI-powered pet care companion for symptom triage, vaccination reminders, and personalized wellness schedules with a clean mobile-first UI.',
    stats: [
      { value: 'React', label: 'UI Layer' },
      { value: 'AI', label: 'Triage' },
      { value: '99%', label: 'Responsive' },
      { value: '2025', label: 'Shipped', restOnly: true },
    ],
    scenes: [
      { src: 'https://kedhar-components.pages.dev/helix-ribbon-hero/client-03.webp', alt: 'AI-PetCare dashboard preview' },
      { src: 'https://kedhar-components.pages.dev/helix-ribbon-hero/client-10.webp', alt: 'Pet health schedule and wellness UI' },
    ],
  },
  {
    title: 'React UI Library (npm)',
    subtitle: 'Open-Source Package · TypeScript + Tailwind CSS',
    synopsis:
      'Published an accessible, tree-shakable React component library to npm with TypeScript definitions, keyboard navigation, and zero-runtime styling tokens.',
    stats: [
      { value: 'npm', label: 'Published' },
      { value: 'TS', label: 'Typed' },
      { value: 'A11y', label: 'Compliant' },
      { value: '2026', label: 'Active', restOnly: true },
    ],
    scenes: [
      { src: 'https://kedhar-components.pages.dev/helix-ribbon-hero/client-04.webp', alt: 'React UI Library showcase' },
      { src: 'https://kedhar-components.pages.dev/helix-ribbon-hero/client-11.webp', alt: 'npm open-source package documentation' },
    ],
  },
  {
    title: 'Cognifyz Web Suite',
    subtitle: 'Frontend Engineering Internship · Dec 2025 – Jan 2026',
    synopsis:
      'Delivered 5+ responsive web interfaces during my Frontend Development Internship at Cognifyz Technologies, reducing layout bugs by 20% through systematic CSS grid & flex refactors.',
    stats: [
      { value: '5+ UIs', label: 'Delivered' },
      { value: '-20%', label: 'Layout Bugs' },
      { value: 'Intern', label: 'Role' },
      { value: '2026', label: 'Completed', restOnly: true },
    ],
    scenes: [
      { src: 'https://kedhar-components.pages.dev/helix-ribbon-hero/client-05.webp', alt: 'Cognifyz Web Suite interface' },
      { src: '/certificates/cognifyz-internship.jpg', alt: 'Cognifyz Technologies Internship Certificate' },
    ],
  },
  {
    title: 'ToriiMinds MERN Apps',
    subtitle: 'Full-Stack Engineering Trainee · 2026',
    synopsis:
      'Architected 5 production-grade MERN applications and 10+ RESTful APIs at ToriiMinds, improving query and render performance by 35% through indexing and state optimization.',
    stats: [
      { value: '5 Apps', label: 'MERN' },
      { value: '+35%', label: 'Speedup' },
      { value: '10+ APIs', label: 'REST' },
      { value: '2026', label: 'Trainee', restOnly: true },
    ],
    scenes: [
      { src: 'https://kedhar-components.pages.dev/helix-ribbon-hero/client-06.webp', alt: 'ToriiMinds MERN applications showcase' },
      { src: 'https://kedhar-components.pages.dev/helix-ribbon-hero/client-12.webp', alt: 'AI-assisted full-stack development workflow' },
    ],
  },
]

export function ProjectsHelixSection() {
  const [selectedIndex, setSelectedIndex] = React.useState<number | null>(null)
  const [isMorphed, setIsMorphed] = React.useState(false)

  const openProject = React.useCallback((index: number) => {
    setIsMorphed(false)
    setSelectedIndex(index)
  }, [])

  const closeProject = React.useCallback(() => {
    setIsMorphed(false)
    setSelectedIndex(null)
  }, [])

  React.useEffect(() => {
    if (selectedIndex === null) return
    let raf2 = 0
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        setIsMorphed(true)
      })
    })
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeProject()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      cancelAnimationFrame(raf1)
      cancelAnimationFrame(raf2)
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [selectedIndex, closeProject])

  const selectedProject = selectedIndex !== null ? PROJECT_DETAILS[selectedIndex] : null

  return (
    <>
      <HelixRibbonHero
        greeting="Selected"
        name="Projects"
        portrait="/images/roshan-face.png"
        portraitAlt="Portrait of Roshan Gowda S"
        projects={HELIX_PROJECTS}
        showNav={false}
        count="( 06 projects )"
        bio="Full-stack MERN, real-time collaboration, and open-source React UI work by Roshan Gowda S."
        scrollHint="Scroll to spin · Click any project"
        background="#f6f4f0"
        foreground="#171412"
        fontHref={null}
        onProjectClick={(_, index) => openProject(index)}
      />

      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#171412]/70 p-4 backdrop-blur-sm"
          onClick={closeProject}
        >
          <div
            className="relative flex w-full max-w-[440px] flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Close project preview"
              onClick={closeProject}
              className="mb-3 ml-auto flex size-10 items-center justify-center rounded-full border border-[#171412]/15 bg-[#fbf9f5] text-[#171412] shadow-md transition-colors hover:border-[#ff4829] hover:text-[#ff4829] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff4829]"
            >
              <XIcon className="size-4" aria-hidden="true" />
            </button>

            <ReadingMorphCard
              key={selectedIndex}
              open={isMorphed}
              title={selectedProject.title}
              author={selectedProject.subtitle}
              synopsis={selectedProject.synopsis}
              stats={selectedProject.stats}
              scenes={selectedProject.scenes}
              resumeLabel="Close Preview"
              onResume={closeProject}
              width="420px"
              height="480px"
              fontHref={null}
            />
          </div>
        </div>
      )}
    </>
  )
}
