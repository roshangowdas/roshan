import Elias from '@/components/ui/elias-author-hero'
import BusinessCard from '@/components/ui/holographic-business-card'
import FrostedFolderLookbook, { type FolderSheet } from '@/components/ui/frosted-folder-lookbook'
import { ProjectsHelixSection } from '@/components/projects-helix-section'
import { ContactSection } from '@/components/contact-section'
import { CornerSocialDock } from '@/components/corner-social-dock'
import { InkwellScrollComic } from '@/components/ui/inkwell-scroll-comic'
import { CertificatesGallery } from '@/components/certificates-gallery'
import { SkillsSection } from '@/components/skills-section'
import HalftoneWordmarkFooter from '@/components/ui/halftone-wordmark-footer'

const EXPERIENCE_SHEETS: FolderSheet[] = [
  {
    image: '/images/cognifyz-internship.jpg',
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
        navCta={{ label: 'Contact', href: '#contact' }}
        navStatus={{ label: 'Bengaluru, IN', detail: 'Open to Software Developer Roles' }}
        name={{ first: 'Roshan', last: 'Gowda' }}
        intro={{
          roles: ['Full-Stack Developer', 'B.E. ISE 2027'],
          headline: ['Building full-stack', 'web experiences.'],
          description:
            'Information Science & Engineering undergrad skilled in React.js, Node.js, Express.js, MongoDB, and PostgreSQL. Published an open-source React library on npm.',
        }}
        padSlot={<BusinessCard effect='shards' intensity={0.28} width='min(360px, 100%)' />}
      />

      <section id="about" aria-label="About Roshan Gowda S">
        <InkwellScrollComic
          scrollMode="window"
          height="100svh"
          name="Roshan Gowda"
          captions={[
            'Chapter I. Every build starts in Bengaluru with a blank editor and a problem to solve.',
            'From HTML5, CSS3, and JavaScript to full-stack MERN and real-time apps.',
            'Then the architecture clicks—REST APIs, database schemas, and clean UI.',
            "I'm Roshan Gowda S. B.E. ISE (2027) building React, Node.js, and Supabase apps.",
          ]}
        />
      </section>

      <section id="projects" aria-label="Projects">
        <ProjectsHelixSection />
      </section>

      <section id="experience" aria-label="Experience" className="bg-[#171412]">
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

      <section id="skills" aria-label="Technical Skills" className="border-t border-[#f6f4f0]/10 bg-[#171412]">
        <SkillsSection />
      </section>

      <section id="contact" aria-label="Contact" className="border-t border-[#171412]/10 bg-[#f6f4f0]">
        <ContactSection />
      </section>

      <HalftoneWordmarkFooter
        wordmark="roshan"
        label="Roshan Gowda S"
        meta="©2026 · Bengaluru, Karnataka, India"
        palette={{ background: '#171412', ink: '#f6f4f0', warm: '#ff4829' }}
        fontFamily="'Gang of Three', 'Inter', ui-sans-serif, sans-serif"
        monoFamily="'Gang of Three', 'IBM Plex Mono', ui-monospace, monospace"
        height="clamp(440px, 58vw, 520px)"
        columns={[
          {
            title: 'Sections',
            links: [
              { label: 'Home', href: '#top' },
              { label: 'About', href: '#about' },
              { label: 'Projects', href: '#projects' },
            ],
          },
          {
            title: 'Explore',
            links: [
              { label: 'Experience', href: '#experience' },
              { label: 'Certificates', href: '#certificates' },
              { label: 'Skills', href: '#skills' },
            ],
          },
          {
            title: 'Contact',
            links: [
              { label: '0243roshan@gmail.com', href: 'mailto:0243roshan@gmail.com' },
              { label: '+91 6366309511', href: 'tel:+916366309511' },
              { label: 'GitHub', href: 'https://github.com/roshangowdas' },
            ],
          },
        ]}
      />
      <CornerSocialDock />
    </>
  )
}
