'use client'

import * as React from 'react'

export interface AsciiCursorProps {
  /** Glyphs used to draw the ASCII trail. */
  characters?: string
  /** Selection mode: 'random' picks any glyph, 'ramp' steps through characters as the cell fades. */
  glyphOrder?: 'random' | 'ramp'
  /** Grid cell size in CSS pixels. */
  size?: number
  /** Brush radius as a percentage of the container height. */
  spread?: number
  /** Trail lifetime in seconds. */
  persistence?: number
  /** Glyph text color. */
  color?: string
  /** Lit cell background color ('transparent' for glyphs only). */
  backgroundColor?: string
  /** Fraction of lit cells that display a glyph (0 to 1). */
  density?: number
  /** Flicker intensity for freshly lit cells (0 to 1). */
  scramble?: number
  /** Stray tile probability around stroke edges (0 to 1). */
  scatter?: number
  /** Gap between cells as a fraction of cell size (0 to 0.9). */
  gap?: number
  /** Fade both cell background and glyph at the end of lifecycle. */
  enableFade?: boolean
  /** Master canvas opacity (0 to 1). */
  opacity?: number
  /** Soft glow around active cells. */
  enableBloom?: boolean
  bloomStrength?: number
  className?: string
  style?: React.CSSProperties
}

interface CellState {
  bornAt: number
  lastScramble: number
  glyph: string
  hasGlyph: boolean
}

export function AsciiCursor({
  characters = '✶✷$☺✦☉∗ϟ▵.;.',
  glyphOrder = 'random',
  size = 40,
  spread = 20,
  persistence = 2,
  color = '#ff4829',
  backgroundColor = 'rgba(255, 72, 41, 0.12)',
  density = 0.7,
  scramble = 0.5,
  scatter = 0.5,
  gap = 0.08,
  enableFade = true,
  opacity = 1,
  enableBloom = false,
  bloomStrength = 2,
  className,
  style,
}: AsciiCursorProps) {
  const canvasRef = React.useRef<HTMLCanvasElement | null>(null)

  React.useEffect(() => {
    const canvas = canvasRef.current
    const parent = canvas?.parentElement
    if (!canvas || !parent) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const glyphs = Array.from(characters).length > 0 ? Array.from(characters) : ['*']
    const cells = new Map<string, CellState>()
    const ttlMs = Math.max(250, (persistence / 1.2) * 1000)

    let width = 0
    let height = 0
    let dpr = 1
    let rafId = 0
    let lastPos: { x: number; y: number } | null = null

    const resize = () => {
      const rect = parent.getBoundingClientRect()
      width = rect.width
      height = rect.height
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
    }

    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(parent)

    const pickGlyph = () => glyphs[Math.floor(Math.random() * glyphs.length)]

    const paintPoint = (px: number, py: number, now: number) => {
      const radiusPx = Math.max(size * 0.8, (spread / 100) * Math.max(height, 240))
      const minCol = Math.floor((px - radiusPx) / size)
      const maxCol = Math.floor((px + radiusPx) / size)
      const minRow = Math.floor((py - radiusPx) / size)
      const maxRow = Math.floor((py + radiusPx) / size)

      for (let row = minRow; row <= maxRow; row++) {
        for (let col = minCol; col <= maxCol; col++) {
          const cx = (col + 0.5) * size
          const cy = (row + 0.5) * size
          const dist = Math.hypot(cx - px, cy - py)
          if (dist > radiusPx) continue

          const norm = dist / radiusPx
          const edgeKeep = norm < 0.55 ? 1 : Math.max(0.08, scatter * (1 - (norm - 0.55) / 0.45))
          if (Math.random() > edgeKeep) continue

          const key = `${col}:${row}`
          const existing = cells.get(key)
          if (existing && now - existing.bornAt < 80) continue

          cells.set(key, {
            bornAt: now,
            lastScramble: now,
            glyph: pickGlyph(),
            hasGlyph: Math.random() <= density,
          })
        }
      }
    }

    const onPointerMove = (e: PointerEvent) => {
      const rect = parent.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      if (x < 0 || y < 0 || x > rect.width || y > rect.height) {
        lastPos = null
        return
      }

      const now = performance.now()
      if (lastPos) {
        const dx = x - lastPos.x
        const dy = y - lastPos.y
        const dist = Math.hypot(dx, dy)
        const steps = Math.min(18, Math.max(1, Math.ceil(dist / (size * 0.45))))
        for (let i = 1; i <= steps; i++) {
          const t = i / steps
          paintPoint(lastPos.x + dx * t, lastPos.y + dy * t, now)
        }
      } else {
        paintPoint(x, y, now)
      }
      lastPos = { x, y }
    }

    const onPointerLeave = () => {
      lastPos = null
    }

    parent.addEventListener('pointermove', onPointerMove, { passive: true })
    parent.addEventListener('pointerleave', onPointerLeave, { passive: true })

    const render = (now: number) => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, width, height)

      const cellPad = size * Math.min(0.9, Math.max(0, gap)) * 0.5
      const drawSize = Math.max(4, size - cellPad * 2)
      const fontSize = Math.max(10, Math.floor(drawSize * 0.58))

      ctx.font = `600 ${fontSize}px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`
      ctx.textAlign = 'center'
      ctx.textBaseline = 'middle'

      for (const [key, cell] of cells.entries()) {
        const age = now - cell.bornAt
        if (age >= ttlMs) {
          cells.delete(key)
          continue
        }

        const progress = age / ttlMs
        const alpha = enableFade ? Math.max(0, 1 - progress * progress) : 1

        if (scramble > 0 && progress < 0.45 && now - cell.lastScramble > 55) {
          if (Math.random() < scramble * 0.7) {
            cell.glyph = pickGlyph()
            cell.lastScramble = now
          }
        }

        const [colStr, rowStr] = key.split(':')
        const x = Number(colStr) * size + cellPad
        const y = Number(rowStr) * size + cellPad

        ctx.save()
        ctx.globalAlpha = alpha * opacity

        if (backgroundColor !== 'transparent') {
          ctx.fillStyle = backgroundColor
          ctx.fillRect(x, y, drawSize, drawSize)
        }

        if (cell.hasGlyph) {
          if (enableBloom) {
            ctx.shadowColor = color
            ctx.shadowBlur = 6 * bloomStrength
          }
          ctx.fillStyle = color
          const displayGlyph =
            glyphOrder === 'ramp'
              ? glyphs[Math.min(glyphs.length - 1, Math.floor(progress * glyphs.length))]
              : cell.glyph
          ctx.fillText(displayGlyph, x + drawSize / 2, y + drawSize / 2 + 0.5)
        }

        ctx.restore()
      }

      rafId = requestAnimationFrame(render)
    }

    rafId = requestAnimationFrame(render)

    return () => {
      cancelAnimationFrame(rafId)
      ro.disconnect()
      parent.removeEventListener('pointermove', onPointerMove)
      parent.removeEventListener('pointerleave', onPointerLeave)
    }
  }, [
    characters,
    glyphOrder,
    size,
    spread,
    persistence,
    color,
    backgroundColor,
    density,
    scramble,
    scatter,
    gap,
    enableFade,
    opacity,
    enableBloom,
    bloomStrength,
  ])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={className}
      style={{
        position: 'absolute',
        inset: 0,
        pointerEvents: 'none',
        zIndex: 0,
        ...style,
      }}
    />
  )
}
