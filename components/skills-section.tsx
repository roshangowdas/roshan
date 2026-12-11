'use client'

import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { AvatarGroup, AvatarGroupTooltip } from '@/components/ui/avatar-group'

interface SkillBadge {
  code: string
  name: string
  detail: string
  accent?: boolean
}

interface SkillCategory {
  id: string
  label: string
  summary: string
  skills: SkillBadge[]
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    label: 'Programming Languages',
    summary: 'Core languages for full-stack web apps, algorithms, and systems coursework.',
    skills: [
      { code: 'JS', name: 'JavaScript', detail: 'ES6+ · Async & DOM', accent: true },
      { code: 'TS', name: 'TypeScript', detail: 'Strict types & React' },
      { code: 'JV', name: 'Java', detail: 'OOP & DSA' },
      { code: 'PY', name: 'Python', detail: 'Red Hat AD141 · Scripting' },
      { code: 'C', name: 'C / C++', detail: 'Systems & Problem Solving' },
      { code: 'SQL', name: 'SQL', detail: 'Relational Queries' },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend Engineering',
    summary: 'Responsive, accessible interfaces and component libraries.',
    skills: [
      { code: 'RC', name: 'React.js', detail: 'Hooks, Context & npm UI lib', accent: true },
      { code: 'NX', name: 'Next.js', detail: 'App Router & SSG' },
      { code: 'H5', name: 'HTML5', detail: 'Semantic Markup' },
      { code: 'C3', name: 'CSS3', detail: 'Grid, Flexbox & Motion' },
      { code: 'TW', name: 'Tailwind CSS', detail: 'v4 Design Tokens' },
      { code: 'UX', name: 'Responsive UI', detail: 'Mobile-First Layouts' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend & Auth',
    summary: 'RESTful APIs, real-time collaboration servers, and secure auth flows.',
    skills: [
      { code: 'ND', name: 'Node.js', detail: 'Runtime & Services', accent: true },
      { code: 'EX', name: 'Express.js', detail: 'REST API Routing' },
      { code: 'API', name: 'RESTful APIs', detail: '10+ Endpoints Designed' },
      { code: 'FB', name: 'Firebase Auth', detail: 'Token & Session Auth' },
      { code: 'HP', name: 'Hocuspocus', detail: 'Real-Time Sync' },
    ],
  },
  {
    id: 'databases',
    label: 'Databases & Storage',
    summary: 'Schema modeling, NoSQL collections, and Row Level Security.',
    skills: [
      { code: 'MG', name: 'MongoDB', detail: 'MERN Data Modeling', accent: true },
      { code: 'PG', name: 'PostgreSQL', detail: 'Relational Schemas' },
      { code: 'SB', name: 'Supabase', detail: 'Auth & Row Level Security' },
      { code: 'DB', name: 'DBMS', detail: 'Indexing & Normalization' },
    ],
  },
  {
    id: 'tools',
    label: 'Tools & AI Workflows',
    summary: 'Version control, package publishing, and AI-assisted engineering.',
    skills: [
      { code: 'GT', name: 'Git & GitHub', detail: 'Branching & Collaboration', accent: true },
      { code: 'NPM', name: 'npm', detail: 'Published React Library' },
      { code: 'VS', name: 'VS Code', detail: 'Primary IDE' },
      { code: 'AG', name: 'Antigravity', detail: 'Agentic Engineering' },
      { code: 'CC', name: 'Claude Code', detail: '+35% Dev Speed' },
    ],
  },
]

export function SkillsSection() {
  return (
    <div className="mx-auto w-[min(100%-32px,1440px)] py-20 text-[#171412] sm:w-[min(100%-48px,1440px)] sm:py-28 lg:w-[min(100%-80px,1440px)]">
      <div className="mb-12 flex flex-col gap-4">
        <p className="flex items-center gap-2 font-mono text-[11px] font-medium tracking-[0.2em] uppercase text-[#171412]">
          <span>Capabilities</span>
          <span aria-hidden="true" className="text-[#ff4829]">
            /
          </span>
          <span className="text-[#77716e]">Technical Stack</span>
        </p>
        <h2 className="font-display text-[clamp(2rem,4.2vw,3.75rem)] leading-[0.95] font-black tracking-[-0.03em] uppercase">
          Skills <span className="text-[#77716e]">&amp; Tools</span>
        </h2>
        <hr className="h-[2px] w-[52px] border-0 bg-[#ff4829]" />
        <p className="max-w-xl text-[15px] leading-relaxed text-[#77716e]">
          Hover or tap any badge to inspect the technologies behind my MERN, real-time, and open-source work.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {SKILL_CATEGORIES.map((category, idx) => (
          <article
            key={category.id}
            className="flex flex-col justify-between gap-6 rounded-[12px] border border-[#171412]/12 bg-[#fbf9f5] p-6 shadow-[0_18px_40px_-24px_rgba(23,20,18,0.28)]"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-lg font-black uppercase tracking-[-0.01em] text-[#171412]">
                  {category.label}
                </h3>
                <span className="font-mono text-[11px] font-medium text-[#ff4829]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
              </div>
              <p className="mt-2 text-[14px] leading-relaxed text-[#77716e]">{category.summary}</p>
            </div>

            <div className="pt-4">
              <AvatarGroup className="h-12 -space-x-2.5 sm:-space-x-3" tooltipProps={{ side: 'top', sideOffset: 14 }}>
                {category.skills.map((skill) => (
                  <Avatar
                    key={skill.name}
                    className="size-11 sm:size-12 border-2 border-[#fbf9f5] shadow-sm transition-shadow hover:ring-2 hover:ring-[#ff4829]"
                  >
                    <AvatarFallback
                      className={
                        skill.accent
                          ? 'bg-[#ff4829] font-mono text-[11px] font-semibold text-[#f6f4f0]'
                          : 'bg-[#171412] font-mono text-[11px] font-semibold text-[#f6f4f0]'
                      }
                    >
                      {skill.code}
                    </AvatarFallback>
                    <AvatarGroupTooltip>
                      <p className="font-semibold text-[#f6f4f0]">{skill.name}</p>
                      <p className="text-[10px] text-[#f6f4f0]/75">{skill.detail}</p>
                    </AvatarGroupTooltip>
                  </Avatar>
                ))}
              </AvatarGroup>

              <p className="mt-4 font-mono text-[11px] leading-relaxed text-[#77716e]">
                {category.skills.map((s) => s.name).join(' · ')}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}
