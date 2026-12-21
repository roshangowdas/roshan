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
  { src: '/images/collabspace.jpg', title: 'CollabSpace' },
  { src: '/images/foodsense.jpg', title: 'FoodSense' },
  { src: '/images/community-resource-sharing.jpg', title: 'Community Resource Sharing' },
  { src: '/images/react-library.jpg', title: 'React UI Library (npm)' },
  { src: '/images/plant-monitoring.jpg', title: 'Plant Monitoring' },
  { src: '/images/ai-petcare.jpg', title: 'AI-PetCare' },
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
      { src: '/images/collabspace.jpg', alt: 'CollabSpace workspace overview' },
    ],
  },
  {
    title: 'FoodSense',
    subtitle: 'Smart Cafeteria & Food Waste Platform · Web App',
    synopsis:
      'Built an end-to-end smart cafeteria solution for predicting portions, tracking consumption trends, reducing food waste, and improving water efficiency.',
    stats: [
      { value: 'Smart', label: 'Portions' },
      { value: '82%', label: 'Waste Cut' },
      { value: 'Live', label: 'Analytics' },
      { value: '2026', label: 'Shipped', restOnly: true },
    ],
    scenes: [
      { src: '/images/foodsense.jpg', alt: 'FoodSense smart cafeteria dashboard' },
    ],
  },
  {
    title: 'Community Resource Sharing',
    subtitle: 'Web Platform · Next.js + Supabase + PostgreSQL',
    synopsis:
      'Built a neighborhood resource-sharing platform featuring PostgreSQL Row-Level Security (RLS), role-based access control, and real-time availability tracking via Supabase.',
    stats: [
      { value: 'Next.js', label: 'Frontend' },
      { value: 'Postgres', label: 'RLS Auth' },
      { value: 'Supabase', label: 'Backend' },
      { value: '2026', label: 'Shipped', restOnly: true },
    ],
    scenes: [
      { src: '/images/community-resource-sharing.jpg', alt: 'Community Resource Sharing platform preview' },
    ],
  },
  {
    title: 'React UI Library (npm)',
    subtitle: 'Open-Source Package · @roshan__gowda/react-status-kit',
    synopsis:
      'Published an accessible, tree-shakable React component library (@roshan__gowda/react-status-kit) to npm with TypeScript definitions, keyboard navigation, and zero-runtime styling tokens.',
    stats: [
      { value: 'npm', label: 'Published' },
      { value: 'TS', label: 'Typed' },
      { value: 'A11y', label: 'Compliant' },
      { value: '2026', label: 'Active', restOnly: true },
    ],
    scenes: [
      { src: '/images/react-library.jpg', alt: '@roshan__gowda/react-status-kit npm package preview' },
    ],
  },
  {
    title: 'Plant Monitoring',
    subtitle: 'Smart Plant Care · IoT Sensors + Live Dashboard',
    synopsis:
      'Built a real-time plant monitoring dashboard tracking soil moisture, temperature, and light levels with plant health trends and automated status alerts.',
    stats: [
      { value: 'Live', label: 'Sensors' },
      { value: '68%', label: 'Moisture' },
      { value: 'Health', label: 'Analytics' },
      { value: '2026', label: 'Shipped', restOnly: true },
    ],
    scenes: [
      { src: '/images/plant-monitoring.jpg', alt: 'Plant Monitoring dashboard preview' },
    ],
  },
  {
    title: 'AI-PetCare',
    subtitle: 'Intelligent Pet Health Assistant · React + AI',
    synopsis:
      'Designed and implemented an AI-powered pet care companion for symptom triage, pet profiles, care tracking, and personalized vet guidance.',
    stats: [
      { value: 'React', label: 'UI Layer' },
      { value: 'AI', label: 'Triage' },
      { value: '99%', label: 'Responsive' },
      { value: '2025', label: 'Shipped', restOnly: true },
    ],
    scenes: [
      { src: '/images/ai-petcare.jpg', alt: 'AI-PetCare companion preview' },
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
        height="clamp(540px, 82svh, 100svh)"
        greeting="Selected"
        name="Projects"
        portrait="/images/roshan-projects.png"
        portraitAlt="Portrait of Roshan Gowda S"
        projects={HELIX_PROJECTS}
        showNav={false}
        count="( 06 projects )"
        bio="MERN, real-time collaboration, and open-source React UI work by Roshan Gowda S."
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
            className="relative flex max-h-[92svh] w-full max-w-[440px] flex-col items-center overflow-y-auto"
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
              width="min(420px, 100%)"
              height="min(480px, 76svh)"
              fontHref={null}
            />
          </div>
        </div>
      )}
    </>
  )
}
