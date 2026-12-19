"use client"

import * as React from "react"

/* Frosted Folder Lookbook: a translucent plastic document folder on a dark table. It turns
   toward the pointer, a sheen crosses the plastic and the clips catch the light. Hovering
   lifts the prints inside. Opening it pulls the binder clip off, swings the cover round its
   spine until it lands, and slides the prints out over the table; closing puts it all back. */

export type FolderSheet = {
  /** Portrait photo, about 3:4. */
  image: string
  alt?: string
  /** Small caps label, e.g. "Look 01". */
  code?: string
  title: string
  detail?: string
}

export type FrostedFolderLookbookProps = {
  /** Cover title, set in spaced capitals. */
  title?: string
  subtitle?: string
  /** Third cover line, e.g. a place and a year. */
  line?: string
  /** Small line at the bottom-left of the cover. */
  footer?: string
  /** Liquid chrome wordmark at the bottom-right of the cover. Keep it short. */
  wordmark?: string
  /** The sheets inside; the first four are used. */
  sheets?: FolderSheet[]
  openLabel?: string
  closeLabel?: string
  /** Plastic colour. */
  tint?: string
  /** Sheet paper colour. */
  paper?: string
  /** Stage colour. */
  background?: string
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  height?: string
  className?: string
}

const SITE = "https://kedhar-components.pages.dev/frosted-folder-lookbook/"

const DEFAULT_SHEETS: FolderSheet[] = [
  { image: SITE + "look-1.webp", alt: "Model in an oversized slate shell jacket", code: "Look 01", title: "Shell Jacket", detail: "Slate ripstop" },
  { image: SITE + "look-2.webp", alt: "Model seated in a pale blue knit and wide trousers", code: "Look 02", title: "Ice Knit", detail: "Brushed merino" },
  { image: SITE + "look-3.webp", alt: "Black cargo trousers with straps, mid stride", code: "Look 03", title: "Strap Cargo", detail: "Matte nylon" },
  { image: SITE + "look-4.webp", alt: "Model in a long translucent teal raincoat", code: "Look 04", title: "Rain Coat", detail: "Frosted teal" },
]

// #region geometry
const ASPECT = 0.75
const SPINE = 0.07
const HINT_H = 26
const PRINT_RATIO = 1.36
const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v)

const PAPER = [
  { dx: 0.05, dy: -0.04, w: 0.9, h: 0.955, r: -1.6 },
  { dx: 0.062, dy: 0.004, w: 0.94, h: 0.93, r: 1.1 },
  { dx: 0.055, dy: 0.036, w: 0.86, h: 0.96, r: -0.5 },
]
const STACK = [
  { dx: -0.02, r: -2.2 },
  { dx: 0.025, r: 1.4 },
  { dx: -0.01, r: -0.8 },
  { dx: 0.015, r: 0.6 },
]
const SPREAD_R = [-3, 1.6, -1.4, 2.8]

function layoutFor(W: number, H: number, n: number) {
  const compact = W < 700
  const g = compact ? 16 : W < 1100 ? 40 : 56
  const vp = compact ? 18 : 28
  const cy = (H - vp - HINT_H) / 2
  const areaH = cy * 2 - vp * 2
  const fh = Math.max(
    120,
    Math.round(
      compact
        ? Math.min(areaH * 0.64, H * 0.5, (W - g * 2) * 0.66 / ASPECT)
        : Math.min(areaH * 0.62, H * 0.5, (W - g * 2) / 2.05 / ASPECT),
    ),
  )
  const fw = Math.round(fh * ASPECT)
  const bcW = fw * (compact ? 0.24 : 0.27)
  const closed = {
    x: W / 2 - fw / 2,
    y: cy - fh / 2,
  }
  const cols = compact ? 2 : Math.max(1, n)
  const rows = Math.ceil(Math.max(1, n) / cols)
  const gap = Math.max(12, Math.round(fw * 0.06))
  const turn = Math.sin(((compact ? 1.5 : 3) * Math.PI) / 180) * (PRINT_RATIO / 2)
  const pw = Math.floor(
    Math.min(
      (W - g * 2 - gap * (cols - 1)) / (cols + turn * 2),
      fw * 0.66,
      compact ? (fh * 1.1 - gap * (rows - 1)) / rows / PRINT_RATIO : fw,
    ),
  )
  const ph = Math.round(pw * PRINT_RATIO)
  const cards = []
  for (let i = 0; i < n; i++) {
    const c = i % cols
    const r = Math.floor(i / cols)
    const inRow = Math.min(cols, n - r * cols)
    cards.push({
      x: W / 2 + (c - (inRow - 1) / 2) * (pw + gap),
      y: cy + (r - (rows - 1) / 2) * (ph + gap),
      r: compact ? SPREAD_R[i % 4] * 0.5 : SPREAD_R[i % 4],
    })
  }
  const jaw = { x: closed.x + fw - (bcW * 8) / 120, y: closed.y + fh * 0.415 }
  const hintTop = H - vp - HINT_H
  const rest = compact
    ? { x: Math.min(W - bcW - g * 0.5, W / 2 + fw * 0.3), y: closed.y + fh + (hintTop - closed.y - fh) * 0.52, r: -16 }
    : { x: Math.min(W - bcW - g * 0.5, jaw.x + fw * 0.43 + bcW * 0.92), y: closed.y + fh * 0.97, r: 18 }
  const via = compact
    ? { x: jaw.x + bcW * 0.55, y: jaw.y + (rest.y - jaw.y) * 0.35 }
    : { x: jaw.x + (rest.x - jaw.x) * 0.85, y: jaw.y }
  return { W, H, compact, g, vp, cy, fw, fh, closed, pw, ph, gap, cards, n, bcW, jaw, rest, via }
}

type Layout = ReturnType<typeof layoutFor>
type Motion = { cover: number; vc: number; clip: number; vk: number; prints: number[]; vp: number[] }

function restState(n: number, open: boolean): Motion {
  const v = open ? 1 : 0
  return { cover: v, vc: 0, clip: v, vk: 0, prints: Array.from({ length: n }, () => v), vp: Array.from({ length: n }, () => 0) }
}

function step(S: Motion, open: boolean, ms: number) {
  const n = S.prints.length
  let left = Math.min(ms, 100) / 1000
  while (left > 1e-6) {
    const dt = Math.min(left, 0.008)
    left -= dt
    const clipTo = open || S.cover > 0.02 ? 1 : 0
    S.vk += ((clipTo - S.clip) * 110 - S.vk * 19) * dt
    S.clip += S.vk * dt
    let home = true
    for (let i = 0; i < n; i++) if (S.prints[i] > 0.06) home = false
    const coverTo = open ? (S.clip > 0.4 || S.cover > 0.001 ? 1.07 : -0.07) : home ? -0.07 : 1.07
    S.vc += ((coverTo - S.cover) * 22 - S.vc * 5.4) * dt
    S.cover += S.vc * dt
    if (S.cover > 1) {
      S.cover = 1
      S.vc = S.vc > 0.3 ? -S.vc * 0.3 : 0
    } else if (S.cover < 0) {
      S.cover = 0
      S.vc = S.vc < -0.3 ? -S.vc * 0.24 : 0
    }
    for (let i = 0; i < n; i++) {
      const p = S.prints[i]
      const to = open
        ? (S.cover > 0.56 && (i === n - 1 || S.prints[i + 1] > 0.2)) || p > 0.02
          ? 1
          : 0
        : i === 0 || S.prints[i - 1] < 0.8 || p < 0.98
          ? 0
          : 1
      S.vp[i] += ((to - p) * 90 - S.vp[i] * 15.5) * dt
      S.prints[i] = p + S.vp[i] * dt
    }
  }
  const goal = open ? 1 : 0
  let still = Math.abs(S.clip - goal) < 0.002 && Math.abs(S.vk) < 0.02 && S.cover === goal && S.vc === 0
  for (let i = 0; i < n; i++) if (Math.abs(S.prints[i] - goal) > 0.002 || Math.abs(S.vp[i]) > 0.02) still = false
  if (still) {
    S.clip = goal
    S.vk = 0
    for (let i = 0; i < n; i++) {
      S.prints[i] = goal
      S.vp[i] = 0
    }
  }
  return still
}

function pose(L: Layout, S: Motion, lift: number) {
  const angle = clamp01(S.cover) * 180
  const cos = Math.cos((angle * Math.PI) / 180)
  const leftEdge = L.compact ? 0 : Math.min(0, SPINE * L.fw + (1 - SPINE) * L.fw * cos)
  const openT = clamp01(S.cover)
  const closedBx = L.compact ? L.W / 2 - L.fw / 2 : L.closed.x
  const openBx = Math.max(L.g * 0.5 - leftEdge, Math.min(L.W - L.fw - L.g * 0.5, L.W / 2 - (leftEdge + L.fw) / 2))
  const bx = closedBx + (openBx - closedBx) * openT
  const by = L.closed.y
  const prints = []
  for (let i = 0; i < L.n; i++) {
    const k = STACK[i % 4]
    const p = S.prints[i]
    const pc = clamp01(p)
    const hx = bx + L.fw * (0.535 + k.dx)
    const hy = by + L.fh * (0.04 + i * 0.012) + L.ph / 2 - lift * (1 - clamp01(S.cover * 6)) * (0.06 + 0.012 * i) * L.fh
    const c = L.cards[i]
    const swing = Math.max(-5, Math.min(5, S.vp[i] * 1.5)) * (c.x < hx ? 1 : -1)
    prints.push({
      x: hx + (c.x - hx) * p,
      y: hy + (c.y - hy) * p,
      r: k.r + (c.r - k.r) * p + swing * Math.sin(pc * Math.PI),
      p,
    })
  }
  const u = Math.max(0, Math.min(1.02, S.clip))
  const jx = (1 - u) * (1 - u) * L.jaw.x + 2 * (1 - u) * u * L.via.x + u * u * L.rest.x
  const jy = (1 - u) * (1 - u) * L.jaw.y + 2 * (1 - u) * u * L.via.y + u * u * L.rest.y
  return {
    bx,
    by,
    angle,
    front: angle < 90,
    flash: Math.sin((angle * Math.PI) / 180) * 0.2,
    clip: { x: jx, y: jy, r: L.rest.r * u },
    prints,
  }
}
// #endregion

const NOISE =
  "url(\"data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='2' stitchTiles='stitch'/><feColorMatrix values='0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .55 0'/></filter><rect width='160' height='160' filter='url(%23n)'/></svg>\")"

const CSS =
  ".ffl-root{position:relative;overflow:hidden;width:100%;background:var(--ffl-bg);color:#f6f4f0;font-family:'Gang of Three','Figtree',ui-sans-serif,system-ui,sans-serif;-webkit-font-smoothing:antialiased;isolation:isolate}" +
  ".ffl-root img{max-width:none}" +
  ".ffl-glow{position:absolute;inset:0;pointer-events:none;background:radial-gradient(52% 46% at 50% 47%,color-mix(in srgb,var(--ffl-tint) 16%,transparent),transparent 72%)}" +
  ".ffl-rig{position:absolute;inset:0;perspective:1900px}" +
  ".ffl-shell{position:absolute;left:0;top:0;perspective:2600px;cursor:pointer;-webkit-tap-highlight-color:transparent}" +
  ".ffl-back{position:absolute;inset:0;z-index:1;border-radius:3px 11px 11px 3px;background:linear-gradient(180deg,color-mix(in srgb,var(--ffl-tint) 42%,#171412),#1e1916 34%,#14110f 70%,color-mix(in srgb,var(--ffl-tint) 48%,#171412));box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ffl-tint) 46%,transparent),0 40px 80px -30px rgba(0,0,0,.85)}" +
  ".ffl-tab{position:absolute;z-index:1;left:100%;top:52%;width:3.6%;height:25%;margin-left:-1px;border-radius:0 7px 7px 0;background:linear-gradient(180deg,color-mix(in srgb,var(--ffl-tint) 62%,#171412),color-mix(in srgb,var(--ffl-tint) 36%,#171412));box-shadow:inset -1px 0 0 color-mix(in srgb,var(--ffl-tint) 70%,#fff)}" +
  ".ffl-paper{position:absolute;z-index:1;border-radius:2px;background:linear-gradient(180deg,#f6f4f0,#efe9df);box-shadow:0 0 0 1px rgba(23,20,18,.12),0 6px 16px -8px rgba(0,0,0,.5)}" +
  ".ffl-ruled:after{content:'';position:absolute;inset:9% 11% 12%;background:repeating-linear-gradient(180deg,transparent 0 3.2%,rgba(23,20,18,.1) 3.2% 3.5%)}" +
  ".ffl-sheet{position:absolute;left:0;top:0;z-index:2}" +
  ".ffl-in{position:absolute;inset:0;display:flex;flex-direction:column;padding:var(--ffl-m);background:var(--ffl-paper);border-radius:4px;box-shadow:0 0 0 1px rgba(23,20,18,.14),0 10px 24px -10px rgba(0,0,0,.62);transition:transform .38s cubic-bezier(.2,.8,.2,1),box-shadow .38s}" +
  ".ffl-photo{position:relative;flex:1 1 0;min-height:0;overflow:hidden;border-radius:2px;background:#171412}" +
  ".ffl-photo img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block}" +
  ".ffl-cap{flex:none;display:grid;grid-template-columns:1fr auto;column-gap:8px;row-gap:3px;align-items:baseline;padding-top:var(--ffl-m);color:#171412;font-size:var(--ffl-c);line-height:1.25}" +
  ".ffl-name{font-weight:600;letter-spacing:.03em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
  ".ffl-code{font-family:'Gang of Three','IBM Plex Mono',ui-monospace,monospace;font-size:.76em;letter-spacing:.12em;text-transform:uppercase;color:#ff4829;white-space:nowrap}" +
  ".ffl-det{grid-column:1 / -1;font-size:.84em;color:#77716e;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}" +
  ".ffl-open .ffl-sheet:hover .ffl-in{transform:translateY(-8px);box-shadow:0 0 0 1px rgba(23,20,18,.14),0 26px 44px -14px rgba(0,0,0,.7)}" +
  ".ffl-cover{position:absolute;z-index:3;top:0;bottom:0;right:0;border-radius:2px 11px 11px 2px;" +
  "background:linear-gradient(90deg,color-mix(in srgb,var(--ffl-tint) 28%,transparent),transparent 9%,transparent 93%,color-mix(in srgb,var(--ffl-tint) 24%,transparent))," +
  "linear-gradient(180deg,color-mix(in srgb,var(--ffl-tint) 42%,rgba(23,20,18,.55)),rgba(23,20,18,.9) 18%,rgba(16,13,11,.96) 56%,rgba(23,20,18,.92) 80%,color-mix(in srgb,var(--ffl-tint) 50%,rgba(23,20,18,.7)));" +
  "-webkit-backdrop-filter:blur(7px) saturate(1.15);backdrop-filter:blur(7px) saturate(1.15);box-shadow:inset 0 0 0 1px color-mix(in srgb,var(--ffl-tint) 60%,transparent),inset 0 0 46px color-mix(in srgb,var(--ffl-tint) 18%,transparent)}" +
  ".ffl-cover:before{content:'';position:absolute;inset:0;border-radius:inherit;background-image:" +
  "NOISE_URL" +
  ";opacity:.11;mix-blend-mode:overlay;pointer-events:none}" +
  ".ffl-sheen{position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:linear-gradient(100deg,transparent 22%,rgba(255,244,240,var(--ffl-fl)) 50%,transparent 78%),radial-gradient(60% 46% at var(--ffl-lx) var(--ffl-ly),rgba(255,244,240,.22),rgba(255,244,240,.05) 46%,transparent 70%)}" +
  ".ffl-face{position:absolute;inset:0}" +
  ".ffl-head{position:absolute;left:12%;right:8%;top:28%;display:grid;row-gap:.75em;text-transform:uppercase;font-family:'Gang of Three','IBM Plex Mono',ui-monospace,monospace;font-size:var(--ffl-s);letter-spacing:.15em;line-height:1.35;color:rgba(246,244,240,.84)}" +
  ".ffl-title{margin:0 0 .25em;font-family:'Gang of Three','Inter',ui-sans-serif,system-ui,sans-serif;font-size:var(--ffl-t);font-weight:900;letter-spacing:.12em;line-height:1.1;color:#f6f4f0}" +
  ".ffl-head p{margin:0}" +
  ".ffl-foot{position:absolute;left:10.5%;right:7%;bottom:4.5%;display:flex;align-items:center;justify-content:space-between;gap:8px}" +
  ".ffl-foot p{margin:0;flex:1 1 auto;min-width:0;white-space:nowrap;text-transform:uppercase;font-family:'Gang of Three','IBM Plex Mono',ui-monospace,monospace;font-size:calc(var(--ffl-s) * 0.9);letter-spacing:.08em;line-height:1.2;color:rgba(246,244,240,.78)}" +
  ".ffl-mark{flex:0 0 auto;width:24%;max-width:72px;min-width:0;height:auto;display:block;overflow:visible}" +
  ".ffl-spine{position:absolute;z-index:4;left:0;top:0;bottom:0;border-radius:3px 0 0 3px;pointer-events:none;background:linear-gradient(90deg,rgba(246,244,240,.92),rgba(255,190,175,.62) 30%,rgba(246,244,240,.74) 34%,rgba(255,130,105,.5) 63%,rgba(246,244,240,.6) 67%,rgba(255,72,41,.36));box-shadow:inset 1px 0 0 rgba(255,255,255,.8),-10px 0 26px -12px rgba(255,72,41,.35)}" +
  ".ffl-pclip{position:absolute;left:5.6%;overflow:visible;pointer-events:none;filter:drop-shadow(0 2px 2px rgba(0,0,0,.45))}" +
  ".ffl-bclip{position:absolute;z-index:9;left:0;top:0;overflow:visible;pointer-events:none;filter:drop-shadow(0 6px 8px rgba(0,0,0,.5))}" +
  ".ffl-hint{position:absolute;left:0;right:0;margin:0 auto;width:max-content;min-height:44px;display:flex;align-items:center;gap:.9em;padding:0 16px;border:0;background:none;cursor:pointer;color:rgba(246,244,240,.7);font-family:'Gang of Three','IBM Plex Mono',ui-monospace,monospace;font-size:10px;line-height:1;letter-spacing:.28em;text-transform:uppercase;border-radius:999px;transition:color .25s}" +
  ".ffl-hint:hover{color:#f6f4f0}" +
  ".ffl-hint:focus-visible{outline:1px solid color-mix(in srgb,var(--ffl-tint) 80%,#fff);outline-offset:2px}" +
  ".ffl-hint i{display:block;width:6px;height:6px;border-radius:50%;background:var(--ffl-tint);box-shadow:0 0 10px var(--ffl-tint)}" +
  "@media (prefers-reduced-motion:reduce){.ffl-in,.ffl-hint{transition:none}.ffl-open .ffl-sheet:hover .ffl-in{transform:none}}"

const STYLE = CSS.replace("NOISE_URL", NOISE)

export function FrostedFolderLookbook({
  title = "File 01",
  subtitle = "Capsule wardrobe lookbook",
  line = "Studio archive · 2027",
  footer = "Handle with care",
  wordmark = "Folio",
  sheets = DEFAULT_SHEETS,
  openLabel = "Open file",
  closeLabel = "Close file",
  tint = "#ff4829",
  paper = "#fbf9f5",
  background = "#171412",
  defaultOpen = false,
  onOpenChange,
  height = "100svh",
  className,
}: FrostedFolderLookbookProps) {
  const list = React.useMemo(() => sheets.slice(0, 4), [sheets])
  const n = list.length
  const uid = React.useId().replace(/[^a-zA-Z0-9]/g, "")
  const [open, setOpen] = React.useState(defaultOpen)
  const [L, setL] = React.useState(null as Layout | null)

  const rootRef = React.useRef(null as HTMLDivElement | null)
  const shellRef = React.useRef(null as HTMLDivElement | null)
  const coverRef = React.useRef(null as HTMLDivElement | null)
  const faceRef = React.useRef(null as HTMLDivElement | null)
  const bclipRef = React.useRef(null as SVGSVGElement | null)
  const sheetRefs = React.useRef([] as (HTMLDivElement | null)[])
  const lightRef = React.useRef(null as SVGFEDistantLightElement | null)
  const m = React.useRef({
    L: null as Layout | null,
    S: restState(n, defaultOpen),
    open: defaultOpen,
    raf: 0,
    last: 0,
    reduced: false,
    mx: 0,
    my: 0,
    tx: 0,
    ty: 0,
    vx: 0,
    vy: 0,
    hover: 0,
    lift: 0,
    vl: 0,
  })

  const paint = React.useCallback(() => {
    const s = m.current
    const lay = s.L
    const shell = shellRef.current
    const cover = coverRef.current
    if (!lay || !shell || !cover) return
    const P = pose(lay, s.S, s.lift)
    const amp = 10 - 7.5 * (P.angle / 180)
    shell.style.transformOrigin = (lay.W / 2 - P.bx).toFixed(1) + "px " + (lay.cy - P.by).toFixed(1) + "px"
    shell.style.transform =
      "translate3d(" +
      P.bx.toFixed(2) +
      "px," +
      P.by.toFixed(2) +
      "px,0) rotateX(" +
      (-s.ty * amp).toFixed(3) +
      "deg) rotateY(" +
      (s.tx * amp).toFixed(3) +
      "deg)"
    shell.style.setProperty("--ffl-lx", (50 + s.tx * 40).toFixed(1) + "%")
    shell.style.setProperty("--ffl-ly", (38 + s.ty * 34).toFixed(1) + "%")
    shell.style.setProperty("--ffl-fl", P.flash.toFixed(3))
    cover.style.transform = "rotateY(" + (-P.angle).toFixed(2) + "deg)"
    if (faceRef.current) faceRef.current.style.opacity = P.front ? "1" : "0"
    for (let i = 0; i < P.prints.length; i++) {
      const el = sheetRefs.current[i]
      if (!el) continue
      const q = P.prints[i]
      const deep = (1 - Math.max(0, Math.min(1, q.p))) * lay.fw * 0.007 * (1 + i * 0.2)
      el.style.transform =
        "translate3d(" +
        (q.x - lay.pw / 2 - P.bx - s.tx * deep).toFixed(2) +
        "px," +
        (q.y - lay.ph / 2 - P.by - s.ty * deep).toFixed(2) +
        "px,0) rotate(" +
        q.r.toFixed(3) +
        "deg)"
      el.style.zIndex = P.front ? "2" : "6"
    }
    const bc = bclipRef.current
    if (bc) {
      bc.style.transform =
        "translate3d(" +
        (P.clip.x - P.bx).toFixed(2) +
        "px," +
        (P.clip.y - P.by).toFixed(2) +
        "px,0) rotate(" +
        P.clip.r.toFixed(2) +
        "deg)"
    }
    if (lightRef.current) {
      lightRef.current.setAttribute("azimuth", String(Math.round(45 + s.tx * 40)))
      lightRef.current.setAttribute("elevation", String(Math.round(52 - s.ty * 20)))
    }
  }, [])

  const kick = React.useCallback(() => {
    const s = m.current
    if (s.raf) return
    s.last = 0
    const tick = (now: number) => {
      const dtMs = s.last ? Math.min(now - s.last, 100) : 16
      s.last = now
      const dt = dtMs / 1000
      let still = true
      if (s.reduced) {
        s.S = restState(n, s.open)
        s.tx = 0
        s.ty = 0
        s.lift = s.hover
      } else {
        still = step(s.S, s.open, dtMs)
        s.vx += ((s.mx - s.tx) * 90 - s.vx * 18) * dt
        s.tx += s.vx * dt
        s.vy += ((s.my - s.ty) * 90 - s.vy * 18) * dt
        s.ty += s.vy * dt
        s.vl += ((s.hover - s.lift) * 110 - s.vl * 18) * dt
        s.lift += s.vl * dt
        if (
          Math.abs(s.mx - s.tx) > 0.002 ||
          Math.abs(s.my - s.ty) > 0.002 ||
          Math.abs(s.hover - s.lift) > 0.002 ||
          Math.abs(s.vx) > 0.01 ||
          Math.abs(s.vy) > 0.01 ||
          Math.abs(s.vl) > 0.01
        ) {
          still = false
        }
      }
      paint()
      s.raf = still ? 0 : requestAnimationFrame(tick)
    }
    s.raf = requestAnimationFrame(tick)
  }, [n, paint])

  const toggle = React.useCallback(() => {
    setOpen((prev) => {
      const next = !prev
      m.current.open = next
      if (onOpenChange) onOpenChange(next)
      kick()
      return next
    })
  }, [kick, onOpenChange])

  React.useEffect(() => {
    const root = rootRef.current
    if (!root) return
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)")
    const onMq = () => {
      m.current.reduced = mq.matches
    }
    onMq()
    mq.addEventListener("change", onMq)

    const measure = () => {
      const lay = layoutFor(root.clientWidth, root.clientHeight, n)
      m.current.L = lay
      setL(lay)
      requestAnimationFrame(paint)
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(root)

    const motionState = m.current
    return () => {
      ro.disconnect()
      mq.removeEventListener("change", onMq)
      if (motionState.raf) cancelAnimationFrame(motionState.raf)
      motionState.raf = 0
    }
  }, [n, paint])

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const root = rootRef.current
    if (!root || e.pointerType === "touch") return
    const r = root.getBoundingClientRect()
    m.current.mx = clamp01((e.clientX - r.left) / r.width) * 2 - 1
    m.current.my = clamp01((e.clientY - r.top) / r.height) * 2 - 1
    kick()
  }

  const handlePointerLeave = () => {
    m.current.mx = 0
    m.current.my = 0
    m.current.hover = 0
    kick()
  }

  return (
    <div
      ref={rootRef}
      className={"ffl-root" + (open ? " ffl-open" : "") + (className ? " " + className : "")}
      style={{
        height,
        ["--ffl-bg" as string]: background,
        ["--ffl-tint" as string]: tint,
        ["--ffl-paper" as string]: paper,
        ["--ffl-m" as string]: L ? Math.max(8, Math.round(L.pw * 0.055)) + "px" : "10px",
        ["--ffl-c" as string]: L ? Math.max(11, Math.round(L.pw * 0.062)) + "px" : "12px",
        ["--ffl-t" as string]: L ? Math.max(14, Math.round(L.fw * 0.068)) + "px" : "18px",
        ["--ffl-s" as string]: L ? Math.max(8, Math.round(L.fw * 0.024)) + "px" : "10px",
      }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <style>{STYLE}</style>
      <div className="ffl-glow" />

      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <defs>
          <linearGradient id={`${uid}-metal`} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f6f4f0" />
            <stop offset="45%" stopColor="#c9c2bb" />
            <stop offset="100%" stopColor="#8a827b" />
          </linearGradient>
          <filter id={`${uid}-chrome`}>
            <feGaussianBlur in="SourceAlpha" stdDeviation="1.4" result="blur" />
            <feSpecularLighting in="blur" surfaceScale="3" specularConstant="0.9" specularExponent="18" lightingColor="#fff5f2" result="spec">
              <feDistantLight ref={lightRef} azimuth="45" elevation="52" />
            </feSpecularLighting>
            <feComposite in="spec" in2="SourceAlpha" operator="in" result="lit" />
            <feComposite in="SourceGraphic" in2="lit" operator="arithmetic" k1="0" k2="1" k3="0.65" k4="0" />
          </filter>
        </defs>
      </svg>

      {L && (
        <div className="ffl-rig">
          <div
            ref={shellRef}
            className="ffl-shell"
            style={{ width: L.fw, height: L.fh }}
            role="button"
            tabIndex={0}
            aria-expanded={open}
            aria-label={`${title} — ${open ? closeLabel : openLabel}`}
            onClick={toggle}
            onPointerEnter={() => {
              m.current.hover = 1
              kick()
            }}
            onPointerLeave={() => {
              m.current.hover = 0
              kick()
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault()
                toggle()
              }
            }}
          >
            <div className="ffl-back" />
            <div className="ffl-tab" />

            {PAPER.map((p, i) => (
              <div
                key={i}
                className={"ffl-paper" + (i === 1 ? " ffl-ruled" : "")}
                style={{
                  left: (p.dx * 100).toFixed(2) + "%",
                  top: ((1 - p.h) * 50 + p.dy * 100).toFixed(2) + "%",
                  width: (p.w * 100).toFixed(2) + "%",
                  height: (p.h * 100).toFixed(2) + "%",
                  transform: `rotate(${p.r}deg)`,
                }}
              />
            ))}

            {list.map((sheet, i) => (
              <div
                key={sheet.title + i}
                ref={(el) => {
                  sheetRefs.current[i] = el
                }}
                className="ffl-sheet"
                style={{ width: L.pw, height: L.ph }}
                onClick={(e) => {
                  if (open) e.stopPropagation()
                }}
              >
                <div className="ffl-in">
                  <div className="ffl-photo">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={sheet.image} alt={sheet.alt ?? sheet.title} draggable={false} />
                  </div>
                  <div className="ffl-cap">
                    <span className="ffl-name">{sheet.title}</span>
                    {sheet.code && <span className="ffl-code">{sheet.code}</span>}
                    {sheet.detail && <span className="ffl-det">{sheet.detail}</span>}
                  </div>
                </div>
              </div>
            ))}

            <div
              ref={coverRef}
              className="ffl-cover"
              style={{
                left: (SPINE * 100).toFixed(2) + "%",
                transformOrigin: "0% 50%",
                transformStyle: "preserve-3d",
              }}
            >
              <div className="ffl-sheen" />
              <div ref={faceRef} className="ffl-face">
                <div className="ffl-head">
                  <h3 className="ffl-title">{title}</h3>
                  {subtitle && <p>{subtitle}</p>}
                  {line && <p>{line}</p>}
                </div>
                <div className="ffl-foot">
                  {footer && <p>{footer}</p>}
                  <svg className="ffl-mark" viewBox="0 0 180 44" aria-hidden="true">
                    <text
                      x="180"
                      y="33"
                      textAnchor="end"
                      fill={`url(#${uid}-metal)`}
                      filter={`url(#${uid}-chrome)`}
                      fontFamily="'Gang of Three', 'Inter', ui-sans-serif, sans-serif"
                      fontWeight="900"
                      fontSize="30"
                      letterSpacing="-1"
                    >
                      {wordmark}
                    </text>
                  </svg>
                </div>
              </div>
            </div>

            <div className="ffl-spine" style={{ width: (SPINE * 100).toFixed(2) + "%" }} />

            <svg
              className="ffl-pclip"
              style={{ top: "14%", width: Math.round(L.fw * 0.08), height: Math.round(L.fw * 0.16) }}
              viewBox="0 0 28 56"
              aria-hidden="true"
            >
              <path
                d="M14 4c-5 0-9 4-9 9v29c0 6 5 10 10 10s10-4 10-10V16c0-4-3-7-7-7s-7 3-7 7v22c0 2.5 2 4.5 4.5 4.5S20 40.5 20 38V17"
                fill="none"
                stroke={`url(#${uid}-metal)`}
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>

            <svg
              ref={bclipRef}
              className="ffl-bclip"
              style={{ width: Math.round(L.bcW), height: Math.round(L.bcW * 0.56) }}
              viewBox="0 0 120 68"
              aria-hidden="true"
            >
              <rect x="6" y="16" width="54" height="36" rx="4" fill="#171412" stroke={`url(#${uid}-metal)`} strokeWidth="2" />
              <path
                d="M60 22h42c7 0 12 5 12 12s-5 12-12 12H60"
                fill="none"
                stroke={`url(#${uid}-metal)`}
                strokeWidth="3.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <button
            type="button"
            className="ffl-hint"
            style={{ bottom: L.vp }}
            onClick={toggle}
          >
            <i aria-hidden="true" />
            <span>{open ? closeLabel : openLabel}</span>
          </button>
        </div>
      )}
    </div>
  )
}

export default FrostedFolderLookbook
