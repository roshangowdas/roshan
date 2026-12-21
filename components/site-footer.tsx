'use client'

import HalftoneWordmarkFooter from '@/components/ui/halftone-wordmark-footer'

export function SiteFooter() {
  return (
    <HalftoneWordmarkFooter
      wordmark="roshan"
      label="Roshan Gowda S"
      meta="©2026 · Bengaluru, Karnataka, India"
      palette={{ background: '#171412', ink: '#f6f4f0', warm: '#ff4829' }}
      fontFamily="'Gang of Three', 'Inter', ui-sans-serif, sans-serif"
      monoFamily="'Gang of Three', 'IBM Plex Mono', ui-monospace, monospace"
      height="clamp(360px, 58vw, 520px)"
      columns={[
        {
          title: 'Sections',
          links: [
            { label: 'Home', href: '/' },
            { label: 'About', href: '/about' },
            { label: 'Projects', href: '/#projects' },
          ],
        },
        {
          title: 'Explore',
          links: [
            { label: 'Experience', href: '/#experience' },
            { label: 'Certificates', href: '/certificates' },
            { label: 'Skills', href: '/skills' },
            {
              label: 'Download Resume',
              href: '/Roshan_Gowda_S_Resume.pdf',
              download: 'Roshan_Gowda_S_Resume.pdf',
            },
          ],
        },
        {
          title: 'Contact',
          links: [
            { label: '0243roshan@gmail.com', href: 'mailto:0243roshan@gmail.com' },
            { label: '+91 6366309511', href: 'tel:+916366309511' },
            { label: 'GitHub', href: 'https://github.com/roshangowdas' },
            { label: 'LinkedIn', href: 'https://www.linkedin.com/in/roshan-gowda-s-378343283/' },
          ],
        },
      ]}
    />
  )
}
