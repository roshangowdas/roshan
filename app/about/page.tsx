import type { Metadata } from 'next'
import { InkwellScrollComic } from '@/components/ui/inkwell-scroll-comic'

export const metadata: Metadata = {
  title: 'About — Roshan Gowda',
  description: 'About Roshan Gowda — editorial story, craft, and work.',
}

export default function AboutPage() {
  return (
    <main className="min-h-svh bg-[#f6f4f0] text-[#171412]">
      <InkwellScrollComic
        height="100svh"
        name="Roshan Gowda S"
        homeLink={{ label: 'Home', href: '/' }}
        cta={{ label: 'Say hello', href: 'mailto:0243roshan@gmail.com' }}
        captions={[
          'Chapter I. Every build starts in Bengaluru with a blank editor and a problem to solve.',
          'From HTML5, CSS3, and JavaScript to full-stack MERN and real-time apps.',
          'Then the architecture clicks—REST APIs, database schemas, and clean UI.',
          "I'm Roshan Gowda S. B.E. ISE (2027) building React, Node.js, and Supabase apps.",
        ]}
        outro="The next chapter starts with a hello."
      />
    </main>
  )
}
