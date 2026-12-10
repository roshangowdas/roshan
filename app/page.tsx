import Elias from '@/components/ui/elias-author-hero'
import { Component as CardCarousel3D } from '@/components/ui/3d-card-carousel'
import FrostedFolderLookbook, { type FolderSheet } from '@/components/ui/frosted-folder-lookbook'
import HelixRibbonHero, { type HelixProject } from '@/components/ui/helix-ribbon-hero'
import { InkwellScrollComic } from '@/components/ui/inkwell-scroll-comic'
import { CertificatesGallery } from '@/components/certificates-gallery'

const EXPERIENCE_SHEETS: FolderSheet[] = [
  {
    image: '/certificates/cognifyz-internship.jpg',
    alt: 'Cognifyz Technologies Internship Completion Certificate',
    code: 'Dec 25 – Jan 26',
    title: 'Cognifyz Tech',
    detail: 'Frontend Intern · 5+ UIs · -20% layout bugs',
  },
  {
    image: 'https://kedhar-components.pages.dev/helix-ribbon-hero/client-06.webp',
    alt: 'ToriiMinds Full-Stack Engineering',
    code: '2026',
    title: 'ToriiMinds',
    detail: 'Full-Stack Trainee · 5 MERN apps · +35% speed',
  },
  {
    image: 'https://kedhar-components.pages.dev/helix-ribbon-hero/client-09.webp',
    alt: 'Nagarjuna College of Engineering and Technology',
    code: '2023 – 2027',
    title: 'NCET Bengaluru',
    detail: 'B.E. ISE · DSA, OOP, DBMS, ML, UX',
  },
  {
    image: 'https://kedhar-components.pages.dev/helix-ribbon-hero/client-04.webp',
    alt: 'Open-Source React Component Library on npm',
    code: '2026',
    title: 'React npm Lib',
    detail: 'Open-source component library published on npm',
  },
]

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

export default function Home() {
  return (
    <>
      <Elias
        brand={{ name: 'Roshan', href: '/' }}
        navLinks={{
          left: [
            { label: 'Home', href: '/', active: true },
            { label: 'Projects', href: '#projects' },
          ],
          right: [
            { label: 'Experience', href: '#experience' },
            { label: 'Certificates', href: '#certificates' },
          ],
        }}
        navCta={{ label: 'Contact', href: 'mailto:0243roshan@gmail.com' }}
        navStatus={{ label: 'Bengaluru, IN', detail: 'Open to Software Developer Roles' }}
        name={{ first: 'Roshan', last: 'Gowda' }}
        intro={{
          roles: ['Full-Stack Developer', 'B.E. ISE 2027'],
          headline: ['Building full-stack', 'web experiences.'],
          description:
            'Information Science & Engineering undergrad skilled in React.js, Node.js, Express.js, MongoDB, and PostgreSQL. Published an open-source React library on npm.',
        }}
        books={[
          {
            label: 'Experience · Dec 2025 – Jan 2026',
            title: 'Cognifyz Technologies',
            coverLines: ['Cognifyz', 'Frontend', 'Intern'],
            topics: ['HTML5 / CSS3', 'JavaScript'],
            art: 'sunrise',
            colors: { cover: '#171412', type: '#f6f4f0', spine: '#ff4829' },
            chapter: 'Internship',
            chapterTitle: 'Frontend Dev',
            text: 'Developed and deployed 5+ responsive web interfaces and reduced cross-browser layout inconsistencies by 20%.',
          },
          {
            label: 'Trainee · 2026',
            title: 'ToriiMinds',
            coverLines: ['ToriiMinds', 'Full-Stack', 'Trainee'],
            topics: ['MERN Stack', 'AI Workflows'],
            art: 'lamp',
            colors: { cover: '#233229', type: '#f6f4f0', spine: '#ff4829' },
            chapter: 'Engineering',
            chapterTitle: 'Full-Stack',
            text: 'Built 5 responsive full-stack web apps with React.js, Node.js, Express.js & MongoDB, boosting dev speed by 35%.',
          },
          {
            label: 'Education · Expected 2027',
            title: 'NCET Bengaluru',
            coverLines: ['B.E. Info', 'Science &', 'Engineering'],
            topics: ['DSA', 'DBMS', 'UX Design'],
            art: 'path',
            colors: { cover: '#2a2238', type: '#f6f4f0', spine: '#ff4829' },
            chapter: 'Nagarjuna College',
            chapterTitle: 'B.E. 2027',
            text: 'Coursework in Data Structures, OOP, DBMS, Computer Networks, Machine Learning, and UX Design.',
          },
        ]}
        bookCard={{
          href: '#projects',
          open: 'Open',
          close: 'Close and show next',
          folio: '01',
        }}
        letter={{
          eyebrow: 'Note from Bengaluru',
          greeting: 'Hello,',
          stamp: '2027\nGrad',
          postmark: 'Bengaluru',
          seal: 'RG',
          sealing: 'Ready for',
          messages: [
            'Full-stack developer skilled in React.js, Node.js, Express.js, MongoDB, and PostgreSQL.',
            'Published an open-source React component library on npm and shipped 10+ responsive web apps.',
          ],
          counter: 'Note',
        }}
      />

      <section id="about" aria-label="About Roshan Gowda S">
        <InkwellScrollComic
          scrollMode="window"
          height="100svh"
          name="Roshan Gowda S"
          captions={[
            'Chapter I. Every build starts in Bengaluru with a blank editor and a problem to solve.',
            'From HTML5, CSS3, and JavaScript to full-stack MERN and real-time apps.',
            'Then the architecture clicks—REST APIs, database schemas, and clean UI.',
            "I'm Roshan Gowda S. B.E. ISE (2027) building React, Node.js, and Supabase apps.",
          ]}
        />
      </section>

      <section id="projects" aria-label="Projects">
        <HelixRibbonHero
          greeting="Selected"
          name="Projects"
          portrait="/images/roshan-face.png"
          portraitAlt="Portrait of Roshan Gowda S"
          projects={HELIX_PROJECTS}
          showNav={false}
          count="( 06 projects )"
          bio="Full-stack MERN, real-time collaboration, and open-source React UI work by Roshan Gowda S."
          scrollHint="Scroll to spin"
          background="#f6f4f0"
          foreground="#171412"
          fontHref={null}
        />
      </section>

      <section id="experience" aria-label="Experience" className="grid grid-cols-1 bg-[#171412] lg:grid-cols-2">
        <div className="h-[75svh] border-b border-[#f6f4f0]/10 lg:h-[100svh] lg:border-r lg:border-b-0">
          <CardCarousel3D />
        </div>
        <div className="h-[85svh] lg:h-[100svh]">
          <FrostedFolderLookbook
            title="Experience"
            subtitle="Internship & Engineering"
            line="Bengaluru · 2025 – 2027"
            footer="Click folder to inspect"
            wordmark="Roshan"
            sheets={EXPERIENCE_SHEETS}
            openLabel="Open experience file"
            closeLabel="Close experience file"
            tint="#ff4829"
            paper="#fbf9f5"
            background="#171412"
            height="100%"
          />
        </div>
      </section>

      <section id="certificates" aria-label="Certificates" className="border-t border-[#171412]/10 bg-[#f6f4f0]">
        <CertificatesGallery />
      </section>

      <footer
        id="contact"
        className="w-full border-t border-[#171412]/10 bg-[#171412] py-12 text-[#f6f4f0]"
      >
        <div className="mx-auto flex w-[min(100%-32px,1440px)] flex-col items-start justify-between gap-6 sm:w-[min(100%-48px,1440px)] sm:flex-row sm:items-center lg:w-[min(100%-80px,1440px)]">
          <div>
            <p className="font-display text-2xl font-black tracking-[-0.02em] uppercase">Roshan Gowda S</p>
            <p className="mt-1 font-mono text-[12px] text-[#f6f4f0]/70">
              Bengaluru, Karnataka, India · +91 6366309511
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 font-mono text-[13px]">
            <a
              href="mailto:0243roshan@gmail.com"
              className="inline-flex min-h-11 items-center break-all text-[#f6f4f0] underline decoration-[#ff4829] underline-offset-4 transition-colors hover:text-[#ff4829]"
            >
              0243roshan@gmail.com
            </a>
            <a href="tel:+916366309511" className="inline-flex min-h-11 items-center text-[#f6f4f0]/80 transition-colors hover:text-[#ff4829]">
              +91 6366309511
            </a>
            <a href="#top" className="inline-flex min-h-11 items-center text-[#ff4829] uppercase tracking-[0.12em] hover:opacity-80">
              Top ↑
            </a>
          </div>
        </div>
      </footer>
    </>
  )
}
