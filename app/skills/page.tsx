import type { Metadata } from 'next'
import { SkillsSection } from '@/components/skills-section'
import { SiteNavbar } from '@/components/site-navbar'
import { SiteFooter } from '@/components/site-footer'
import { CornerSocialDock } from '@/components/corner-social-dock'

export const metadata: Metadata = {
  title: 'Skills — Roshan Gowda S',
  description: 'Technical skills, languages, frameworks, databases, and engineering tools of Roshan Gowda S.',
}

export default function SkillsPage() {
  return (
    <div className="flex min-h-svh flex-col bg-[#171412] text-[#f6f4f0]">
      <SiteNavbar dark />
      <main className="flex-1">
        <SkillsSection />
      </main>
      <SiteFooter />
      <CornerSocialDock />
    </div>
  )
}
