import * as React from "react";
import {
  Atom,
  Braces,
  Cpu,
  Database,
  GitBranch,
  Server,
} from "lucide-react";

// One artboard: the STACK chip in the middle is the power source. It charges,
// then releases along six wires to the tech & tool tiles on either side.

const CARD = { x: 244, y: 142.863, w: 71, h: 89 };

const WIRES = [
  "M218.45 188.152C99.7015 184.865 148.857 28.6056 62.8275 28.6235",
  "M218.45 188.152L63.0636 187.944",
  "M218.815 188.162C99.5278 191.12 146.998 347.25 60.8801 347.232",
  "M340.55 188.152C459.299 184.865 410.143 28.6056 496.173 28.6235",
  "M340.55 188.152L495.936 187.944",
  "M340.185 188.162C459.472 191.12 412.002 347.25 498.12 347.232",
];

export interface SkillNode {
  x: number;
  y: number;
  side: "left" | "right";
  title: string;
  line1: string;
  line2: string;
  summary: string;
  skills: string[];
  relatedLabel: string;
  relatedHref: string;
  Icon: React.ComponentType<React.SVGProps<SVGSVGElement>>;
}

export const SKILL_NODES: SkillNode[] = [
  {
    x: 0,
    y: 0.378,
    side: "left",
    title: "LANGUAGES",
    line1: "JS · TS · JAVA · PYTHON",
    line2: "C / C++ · SQL",
    summary: "Core languages for web applications, algorithms, OOP, and database querying.",
    skills: ["JavaScript (ES6+)", "TypeScript", "Java", "Python", "C / C++", "SQL"],
    relatedLabel: "View Certificates",
    relatedHref: "/certificates",
    Icon: Braces,
  },
  {
    x: 0,
    y: 159.682,
    side: "left",
    title: "FRONTEND",
    line1: "REACT.JS · NEXT.JS · HTML5",
    line2: "CSS3 · TAILWIND · RESPONSIVE UI",
    summary: "Responsive, accessible interfaces and published open-source React components.",
    skills: ["React.js", "Next.js", "HTML5", "CSS3", "Tailwind CSS", "Responsive UI"],
    relatedLabel: "Inspect Projects",
    relatedHref: "/#projects",
    Icon: Atom,
  },
  {
    x: 0,
    y: 318.987,
    side: "left",
    title: "BACKEND & AUTH",
    line1: "NODE.JS · EXPRESS.JS · REST APIS",
    line2: "FIREBASE AUTH · SOCKET.IO · HOCUSPOCUS",
    summary: "RESTful APIs, real-time collaboration servers, and secure authentication flows.",
    skills: ["Node.js", "Express.js", "RESTful APIs", "Firebase Auth", "Socket.io", "Hocuspocus"],
    relatedLabel: "See CollabSpace",
    relatedHref: "/#projects",
    Icon: Server,
  },
  {
    x: 502,
    y: 0,
    side: "right",
    title: "DATABASES",
    line1: "MONGODB · POSTGRESQL",
    line2: "SUPABASE · DBMS · RLS",
    summary: "NoSQL modeling, relational schemas, indexing, and Row-Level Security policies.",
    skills: ["MongoDB", "PostgreSQL", "Supabase", "DBMS", "Row-Level Security"],
    relatedLabel: "See ShareCycle",
    relatedHref: "/#projects",
    Icon: Database,
  },
  {
    x: 503,
    y: 160,
    side: "right",
    title: "TOOLS & PACKAGES",
    line1: "GIT · GITHUB · NPM · VS CODE",
    line2: "OPEN-SOURCE REACT UI LIB",
    summary: "Version control, package publishing (@roshan__gowda/react-status-kit), and CLI workflows.",
    skills: ["Git", "GitHub", "npm", "VS Code", "@roshan__gowda/react-status-kit"],
    relatedLabel: "Explore Work",
    relatedHref: "/#projects",
    Icon: GitBranch,
  },
  {
    x: 503,
    y: 319,
    side: "right",
    title: "AI & CS CORE",
    line1: "ANTIGRAVITY · CLAUDE CODE",
    line2: "DSA · OOP · UI/UX DESIGN",
    summary: "Agentic engineering workflows paired with strong DSA, OOP, and UI/UX foundations.",
    skills: ["Antigravity", "Claude Code", "DSA", "OOP", "UI/UX Design"],
    relatedLabel: "AI Certificates",
    relatedHref: "/certificates",
    Icon: Cpu,
  },
];

const MOTION = `
  .d2i-art {
    --d2i-tile-shade: #A1A1AA;
    --d2i-b1: #65C1EA;
    --d2i-b2: #69CF72;
    --d2i-b3: #F8C143;
    --d2i-b4: #FF87BB;
    --d2i-b5: #B1A7FE;
  }
  .d2i-b1 { stop-color: var(--d2i-b1); }
  .d2i-b2 { stop-color: var(--d2i-b2); }
  .d2i-b3 { stop-color: var(--d2i-b3); }
  .d2i-b4 { stop-color: var(--d2i-b4); }
  .d2i-b5 { stop-color: var(--d2i-b5); }
  .d2i-tile { fill: var(--d2i-tile, #FAFAFA); }
  .d2i-tile-edge { stroke: var(--d2i-tile-edge, #D4D4D8); }
  .d2i-icon-stroke { stroke: var(--d2i-icon, #A1A1AA); }
  .d2i-label-title { fill: var(--d2i-label-title, #18181B); font-family: inherit; font-size: 11px; font-weight: 800; letter-spacing: 0.08em; }
  .d2i-label-sub { fill: var(--d2i-label-sub, #71717A); font-family: inherit; font-size: 8.8px; font-weight: 500; letter-spacing: 0.08em; }
  .d2i-wire-end { stop-color: var(--d2i-wire, #D4D4D8); stop-opacity: 0.45; }
  .d2i-wire-mid { stop-color: var(--d2i-wire-mid, #C4C4CC); }
  .dark .d2i-glow { filter: url(#d2i-glow); }
  .dark .d2i-art {
    --d2i-tile: #18181B;
    --d2i-tile-edge: #27272A;
    --d2i-tile-shade: #0A0A0A;
    --d2i-b1: #56DAFF;
    --d2i-b2: #A8FF80;
    --d2i-b3: #FFF4A3;
    --d2i-b4: #FF9CC8;
    --d2i-b5: #C28AFF;
    --d2i-icon: #E4E4E7;
    --d2i-label-title: #F6F4F0;
    --d2i-label-sub: #A1A1AA;
    --d2i-wire: #3F3F46;
    --d2i-wire-mid: #52525B;
  }
  .d2i-out { stroke-dasharray: 0.22 1.3; stroke-dashoffset: 0.22; opacity: 0; animation: d2i-out 3.2s infinite; }
  .d2i-charge { opacity: 0; animation: d2i-charge 3.2s infinite; }
  .d2i-hit { opacity: 0; animation: d2i-hit 3.2s infinite; }
  [data-i="1"] { animation-delay: 0.06s; }
  [data-i="2"] { animation-delay: 0.12s; }
  @keyframes d2i-charge {
    0% { opacity: 0; animation-timing-function: cubic-bezier(0.55, 0, 0.45, 1); }
    26% { opacity: 1; animation-timing-function: cubic-bezier(0.23, 1, 0.32, 1); }
    44%, 100% { opacity: 0; }
  }
  @keyframes d2i-out {
    0%, 26% { stroke-dashoffset: 0.22; opacity: 0; }
    26.5% { stroke-dashoffset: 0.22; opacity: 1; animation-timing-function: cubic-bezier(0.23, 1, 0.32, 1); }
    62% { stroke-dashoffset: -1; opacity: 1; }
    63%, 100% { stroke-dashoffset: -1; opacity: 0; }
  }
  @keyframes d2i-hit {
    0%, 56% { opacity: 0; }
    62% { opacity: 1; animation-timing-function: cubic-bezier(0.23, 1, 0.32, 1); }
    84%, 100% { opacity: 0; }
  }
  .d2i-art[data-paused] * { animation-play-state: paused; }
  @media (prefers-reduced-motion: reduce) {
    .d2i-out, .d2i-charge, .d2i-hit { animation: none; opacity: 0; }
  }
`;

const PowerChip = ({
  paused,
  activeIndex = null,
  onSelectNode,
  ...props
}: React.SVGProps<SVGSVGElement> & {
  paused?: boolean;
  activeIndex?: number | null;
  onSelectNode?: (index: number) => void;
}) => (
  <svg
    width={1019}
    height={375}
    viewBox="-230 0 1019 375"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
    className={["d2i-art", props.className].filter(Boolean).join(" ")}
    data-paused={paused || undefined}
  >
    <style>{MOTION}</style>

    {/* Wires at rest */}
    <g stroke="url(#d2i-wire)" strokeLinecap="round">
      {WIRES.map((d) => (
        <path key={d} d={d} />
      ))}
    </g>

    {/* Power pulses, one per wire, leaving the chip */}
    <g
      stroke="url(#d2i-brand)"
      strokeWidth={2}
      strokeLinecap="round"
      className="d2i-glow"
    >
      {WIRES.map((d, i) => (
        <path key={d} d={d} pathLength={1} className="d2i-out" data-i={i % 3} />
      ))}
    </g>

    {/* Center STACK chip */}
    <g filter="url(#d2i-card-shadow)">
      <g clipPath="url(#d2i-card-clip)">
        <rect
          x={CARD.x}
          y={CARD.y}
          width={CARD.w}
          height={CARD.h}
          fill="url(#d2i-card-base)"
        />
        <rect
          x={CARD.x}
          y={CARD.y}
          width={CARD.w}
          height={CARD.h}
          fill="url(#d2i-card-left)"
        />
        <rect
          x={CARD.x}
          y={CARD.y}
          width={CARD.w}
          height={CARD.h}
          fill="url(#d2i-card-right)"
        />
        <circle
          cx={275}
          cy={154.863}
          r={24}
          fill="#DFF6FF"
          style={{ mixBlendMode: "plus-lighter" }}
          opacity={0.5}
          mask="url(#d2i-dots)"
          filter="url(#d2i-soft)"
        />
        <g className="d2i-charge">
          <circle cx={279.5} cy={187.363} r={34} fill="url(#d2i-core)" />
        </g>

        <text
          x={279.5}
          y={184}
          textAnchor="middle"
          fill="#F4FFFF"
          fontSize="13"
          fontWeight="800"
          letterSpacing="0.08em"
        >
          STACK
        </text>
        <text
          x={279.5}
          y={202}
          textAnchor="middle"
          fill="#BDF7FF"
          fontSize="7.5"
          fontWeight="600"
          letterSpacing="0.14em"
        >
          WEB STACK
        </text>
        <text
          x={279.5}
          y={218}
          textAnchor="middle"
          fill="#ECECEC"
          fontSize="7"
          fontWeight="500"
          letterSpacing="0.12em"
          opacity={0.85}
        >
          MERN · NEXT
        </text>
      </g>
      <rect
        x={CARD.x + 0.5}
        y={CARD.y + 0.5}
        width={CARD.w - 1}
        height={CARD.h - 1}
        rx={5.5}
        stroke="#27272A"
      />
      <rect
        className="d2i-charge d2i-glow"
        x={CARD.x + 0.5}
        y={CARD.y + 0.5}
        width={CARD.w - 1}
        height={CARD.h - 1}
        rx={5.5}
        stroke="url(#d2i-brand)"
        strokeWidth={1.5}
      />
    </g>

    {/* Tech & Tool Tiles */}
    {SKILL_NODES.map((t, i) => {
      const { Icon } = t;
      const isLeft = t.side === "left";
      const labelX = isLeft ? t.x - 14 : t.x + 70;
      const anchor = isLeft ? "end" : "start";
      const isActive = activeIndex === i;
      const interactive = typeof onSelectNode === "function";
      return (
        <g
          key={t.title}
          role={interactive ? "button" : undefined}
          tabIndex={interactive ? 0 : undefined}
          aria-pressed={interactive ? isActive : undefined}
          aria-label={interactive ? `Inspect ${t.title} skills` : undefined}
          onClick={interactive ? () => onSelectNode(i) : undefined}
          onKeyDown={
            interactive
              ? (e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    onSelectNode(i);
                  }
                }
              : undefined
          }
          style={interactive ? { cursor: "pointer" } : undefined}
        >
          <g filter="url(#d2i-tile-inset)">
            <rect
              x={t.x}
              y={t.y}
              width={56}
              height={56}
              rx={16}
              className="d2i-tile"
            />
            <rect
              x={t.x + 0.5}
              y={t.y + 0.5}
              width={55}
              height={55}
              rx={15.5}
              className="d2i-tile-edge"
              style={isActive ? { stroke: "#ff4829", strokeWidth: 1.5 } : undefined}
            />
            <Icon
              x={t.x + 15}
              y={t.y + 15}
              width={26}
              height={26}
              strokeWidth={1.8}
              className="d2i-icon-stroke"
              style={isActive ? { stroke: "#ff4829" } : undefined}
            />
          </g>
          <rect
            className="d2i-hit d2i-glow"
            data-i={i % 3}
            x={t.x + 0.5}
            y={t.y + 0.5}
            width={55}
            height={55}
            rx={15.5}
            stroke="url(#d2i-brand)"
            strokeWidth={1.5}
          />
          <text
            x={labelX}
            y={t.y + 17}
            textAnchor={anchor}
            className="d2i-label-title"
            style={isActive ? { fill: "#ff4829" } : undefined}
          >
            {t.title}
          </text>
          <text
            x={labelX}
            y={t.y + 32}
            textAnchor={anchor}
            className="d2i-label-sub"
          >
            {t.line1}
          </text>
          <text
            x={labelX}
            y={t.y + 45}
            textAnchor={anchor}
            className="d2i-label-sub"
          >
            {t.line2}
          </text>
        </g>
      );
    })}

    <defs>
      <linearGradient
        id="d2i-brand"
        x1={60}
        y1={0}
        x2={500}
        y2={375}
        gradientUnits="userSpaceOnUse"
      >
        <stop className="d2i-b1" />
        <stop offset={0.22} className="d2i-b2" />
        <stop offset={0.42} className="d2i-b3" />
        <stop offset={0.62} className="d2i-b4" />
        <stop offset={0.82} className="d2i-b5" />
        <stop offset={1} className="d2i-b1" />
      </linearGradient>
      <linearGradient
        id="d2i-wire"
        x1={60}
        y1={0}
        x2={499}
        y2={0}
        gradientUnits="userSpaceOnUse"
      >
        <stop className="d2i-wire-end" />
        <stop offset={0.5} className="d2i-wire-mid" />
        <stop offset={1} className="d2i-wire-end" />
      </linearGradient>
      <radialGradient
        id="d2i-card-base"
        cx={0}
        cy={0}
        r={1}
        gradientUnits="userSpaceOnUse"
        gradientTransform="translate(280.366 132.48) rotate(90) scale(84.55 58.1266)"
      >
        <stop stopColor="#15D8FF" />
        <stop offset={1} stopColor="#080E49" />
      </radialGradient>
      <radialGradient
        id="d2i-card-left"
        cx={0}
        cy={0}
        r={1}
        gradientUnits="userSpaceOnUse"
        gradientTransform="translate(246.5 187.863) scale(68.5 54.6461)"
      >
        <stop stopColor="#78F8FF" />
        <stop offset={1} stopOpacity={0} />
      </radialGradient>
      <radialGradient
        id="d2i-card-right"
        cx={0}
        cy={0}
        r={1}
        gradientUnits="userSpaceOnUse"
        gradientTransform="translate(315 187.863) rotate(-180) scale(71 56.6405)"
      >
        <stop stopColor="#61FFD5" />
        <stop offset={1} stopOpacity={0} />
      </radialGradient>
      <radialGradient
        id="d2i-core"
        cx={0}
        cy={0}
        r={1}
        gradientUnits="userSpaceOnUse"
        gradientTransform="translate(279.5 187.363) scale(34)"
      >
        <stop stopColor="#F4FFFF" stopOpacity={0.85} />
        <stop offset={0.45} stopColor="#78F8FF" stopOpacity={0.45} />
        <stop offset={1} stopColor="#78F8FF" stopOpacity={0} />
      </radialGradient>
      <clipPath id="d2i-card-clip">
        <rect x={CARD.x} y={CARD.y} width={CARD.w} height={CARD.h} rx={6} />
      </clipPath>
      <pattern id="d2i-dot" width={3} height={3} patternUnits="userSpaceOnUse">
        <rect width={1.5} height={1.5} fill="#FAFAFA" />
      </pattern>
      <mask
        id="d2i-dots"
        maskUnits="userSpaceOnUse"
        x={CARD.x}
        y={CARD.y}
        width={CARD.w}
        height={40}
      >
        <rect
          x={CARD.x}
          y={CARD.y}
          width={CARD.w}
          height={40}
          fill="url(#d2i-dot)"
        />
      </mask>
      <filter id="d2i-soft" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation={6} />
      </filter>
      <filter id="d2i-glow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation={2.5} result="blur" />
        <feMerge>
          <feMergeNode in="blur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <filter
        id="d2i-card-shadow"
        x="-10%"
        y="-10%"
        width="120%"
        height="120%"
        colorInterpolationFilters="sRGB"
      >
        <feMorphology radius={1} operator="dilate" in="SourceAlpha" />
        <feOffset dx={-1} />
        <feGaussianBlur stdDeviation={1.5} />
        <feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.4 0" />
        <feMerge>
          <feMergeNode />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
      <InsetShadow
        id="d2i-tile-inset"
        dx={-0.75}
        dy={0.5}
        blur={1.5}
        alpha={0.35}
        color="var(--d2i-tile-shade)"
      />
    </defs>
  </svg>
);

function InsetShadow({
  id,
  dx,
  dy,
  blur,
  alpha,
  color = "#0A0A0A",
}: {
  id: string;
  dx: number;
  dy: number;
  blur: number;
  alpha: number;
  color?: string;
}) {
  return (
    <filter
      id={id}
      x="-10%"
      y="-10%"
      width="120%"
      height="120%"
      colorInterpolationFilters="sRGB"
    >
      <feOffset in="SourceAlpha" dx={dx} dy={dy} />
      <feGaussianBlur stdDeviation={blur} />
      <feComposite
        in2="SourceAlpha"
        operator="arithmetic"
        k2={-1}
        k3={1}
        result="edge"
      />
      <feFlood style={{ floodColor: color, floodOpacity: alpha }} />
      <feComposite in2="edge" operator="in" />
      <feBlend in2="SourceGraphic" />
    </filter>
  );
}

export default PowerChip;
