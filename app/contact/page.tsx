import type { Metadata } from 'next'
import { ContactSection } from '@/components/contact-section'
import { SiteNavbar } from '@/components/site-navbar'
import { SiteFooter } from '@/components/site-footer'
import { CornerSocialDock } from '@/components/corner-social-dock'

export const metadata: Metadata = {
  title: 'Contact — Roshan Gowda S',
  description: 'Get in touch with Roshan Gowda S for internships, graduate associate roles, and web project collaborations.',
}

export default function ContactPage() {
  return (
    <div className="flex min-h-svh flex-col bg-[#f6f4f0] text-[#171412]">
      <SiteNavbar />
      <main className="flex-1">
        <ContactSection />
      </main>
      <SiteFooter />
      <CornerSocialDock />
    </div>
  )
}
