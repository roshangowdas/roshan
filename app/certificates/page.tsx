import type { Metadata } from 'next'
import { CertificatesGallery } from '@/components/certificates-gallery'
import { SiteNavbar } from '@/components/site-navbar'
import { SiteFooter } from '@/components/site-footer'
import { CornerSocialDock } from '@/components/corner-social-dock'

export const metadata: Metadata = {
  title: 'Certificates — Roshan Gowda S',
  description: 'Verified certifications and internship credentials of Roshan Gowda S.',
}

export default function CertificatesPage() {
  return (
    <div className="flex min-h-svh flex-col bg-[#f6f4f0] text-[#171412]">
      <SiteNavbar />
      <main className="flex-1">
        <CertificatesGallery />
      </main>
      <SiteFooter />
      <CornerSocialDock />
    </div>
  )
}
