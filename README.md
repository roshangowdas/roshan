<div align="center">

<img src="./public/readme-banner.svg" alt="Roshan Gowda S — 3D Editorial Developer Portfolio Banner" width="100%" />

<br />
<br />

# ROSHAN GOWDA S — PORTFOLIO

**Full-Stack Developer &amp; Information Science and Engineering Undergraduate (2027)**  
*Bengaluru, Karnataka, India · Built with Next.js 16, React 19, TypeScript, Tailwind CSS v4, Motion, GSAP &amp; WebGL2*

<p>
  <a href="https://nextjs.org/"><img src="https://img.shields.io/badge/Next.js-16.5.1-171412?style=for-the-badge&logo=nextdotjs&logoColor=f6f4f0" alt="Next.js" /></a>
  <a href="https://react.dev/"><img src="https://img.shields.io/badge/React-19.3.1-171412?style=for-the-badge&logo=react&logoColor=ff4829" alt="React" /></a>
  <a href="https://www.typescriptlang.org/"><img src="https://img.shields.io/badge/TypeScript-5-171412?style=for-the-badge&logo=typescript&logoColor=f6f4f0" alt="TypeScript" /></a>
  <a href="https://tailwindcss.com/"><img src="https://img.shields.io/badge/Tailwind_CSS-v4-171412?style=for-the-badge&logo=tailwindcss&logoColor=ff4829" alt="Tailwind CSS" /></a>
  <a href="https://motion.dev/"><img src="https://img.shields.io/badge/Motion-12-171412?style=for-the-badge&logo=framer&logoColor=f6f4f0" alt="Motion" /></a>
  <a href="https://gsap.com/"><img src="https://img.shields.io/badge/GSAP-Flip-171412?style=for-the-badge&logo=greensock&logoColor=ff4829" alt="GSAP" /></a>
</p>

</div>

---

## Editorial Design System

Every section shares a unified print-and-ink visual language across `320px` mobile screens up to `2560px` 4K displays:

| Token | Hex | Role |
| :--- | :--- | :--- |
| **Warm Paper** | `#f6f4f0` | Primary page canvas &amp; light typography on dark surfaces |
| **Deep Ink** | `#171412` | Primary text, ink splash, dark stage &amp; footer |
| **Editorial Accent** | `#ff4829` | Primary accent, active indicators, 3D book spine &amp; progress rings |
| **Sheet Cream** | `#fbf9f5` | Letter pad, paper sheets &amp; modal surfaces |
| **Secondary Paper** | `#efe9df` | Recessed containers &amp; card placeholders |
| **Muted Slate** | `#77716e` | Supporting captions, metadata &amp; secondary labels |

- **Typography:** `Inter` (`900` uppercase display), `Figtree` (`300–600` body), and `IBM Plex Mono` (`400–500` eyebrows, dates, and typewriter notes).

---

## Interactive 3D &amp; Motion Sections

<table>
  <thead>
    <tr>
      <th>Section</th>
      <th>Component</th>
      <th>3D / Motion Mechanics</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>01 · Hero</strong></td>
      <td><a href="./components/ui/elias-author-hero.tsx"><code>elias-author-hero.tsx</code></a></td>
      <td>Ink-splash radial reveal, cursor-driven duotone spotlight, 3D tiltable hardcover book carousel, self-typing letter pad, and responsive mobile drawer.</td>
    </tr>
    <tr>
      <td><strong>02 · About</strong></td>
      <td><a href="./components/ui/inkwell-scroll-comic.tsx"><code>inkwell-scroll-comic.tsx</code></a></td>
      <td>Window-scroll-driven 2-panel comic stage with smooth camera zoom/pan, portrait inset expansion, and typewriter captions.</td>
    </tr>
    <tr>
      <td><strong>03 · Projects</strong></td>
      <td><a href="./components/ui/helix-ribbon-hero.tsx"><code>helix-ribbon-hero.tsx</code></a></td>
      <td>3D perspective helical ribbon of project screenshots (<em>CollabSpace</em>, <em>Community Resource Sharing</em>, <em>AI-PetCare</em>, <em>React UI Library</em>, <em>Cognifyz</em>, <em>ToriiMinds</em>) settling into a responsive closing grid.</td>
    </tr>
    <tr>
      <td><strong>04 · Experience</strong></td>
      <td><a href="./components/ui/3d-card-carousel.tsx"><code>3d-card-carousel.tsx</code></a><br/><a href="./components/ui/frosted-folder-lookbook.tsx"><code>frosted-folder-lookbook.tsx</code></a></td>
      <td>Split-screen dark stage: interactive 3D layered card carousel on the left paired with a physics-spring frosted document folder lookbook on the right.</td>
    </tr>
    <tr>
      <td><strong>05 · Certificates</strong></td>
      <td><a href="./components/ui/arc-gallery.tsx"><code>arc-gallery.tsx</code></a><br/><a href="./components/certificates-gallery.tsx"><code>certificates-gallery.tsx</code></a></td>
      <td>Infinite WebGL2 curved carousel with chromatic split at speed, parallax framing, 12 verified certificates, and click-to-inspect lightbox modal.</td>
    </tr>
  </tbody>
</table>

---

## Routes &amp; Project Structure

```text
roshan_portfolio/
├── app/
│   ├── about/page.tsx                # Standalone About scroll comic (/about)
│   ├── certificates/page.tsx         # Standalone WebGL2 Certificates gallery (/certificates)
│   ├── globals.css                   # Tailwind CSS v4 theme tokens & smooth scroll
│   ├── layout.tsx                    # Global Inter, Figtree & IBM Plex Mono font loading
│   └── page.tsx                      # Main portfolio (Hero → About → Projects → Experience → Certificates → Footer)
├── components/
│   ├── certificates-gallery.tsx      # 12 verified certificates + lightbox modal
│   └── ui/
│       ├── 3d-card-carousel.tsx      # 3D thickness-layered experience cards
│       ├── arc-gallery.tsx           # WebGL2 curved infinite gallery
│       ├── button.tsx                # shadcn/ui button primitive
│       ├── elias-author-hero.tsx     # Editorial hero, 3D book, letter & mobile drawer
│       ├── flip-gallery.tsx          # GSAP Flip gallery component
│       ├── frosted-folder-lookbook.tsx # Spring-physics frosted folder lookbook
│       ├── helix-ribbon-hero.tsx     # 3D helical project ribbon
│       ├── inkwell-scroll-comic.tsx  # Scroll-driven editorial comic
│       └── reading-morph-card.tsx    # Critically damped spring morph card
└── public/
    ├── certificates/                 # 12 verified certificate images
    ├── images/roshan-face.png        # Portrait asset
    └── readme-banner.svg             # 3D isometric README banner
```

---

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

3. **Verify TypeScript, ESLint, and production build:**
   ```bash
   npx tsc --noEmit
   npm run lint
   npm run build
   ```

---

<div align="center">

**Roshan Gowda S** · Bengaluru, Karnataka, India  
[0243roshan@gmail.com](mailto:0243roshan@gmail.com)

</div>
