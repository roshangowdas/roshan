'use client'

import * as React from 'react'

export interface GyroscopeCursorProps {
  /** Fill color of the arrow and click ripple. */
  color?: string
  /** Sticker outline color around the arrow for contrast on light and dark backgrounds. */
  outlineColor?: string
  /** Arrow size in CSS pixels. */
  size?: number
  /** Turning responsiveness (0.05 to 0.5). */
  turnSpeed?: number
  /** Velocity stretch multiplier (0 to 0.6). */
  stretch?: number
  /** Rest angle in degrees when pointer is stationary. */
  restAngle?: number
}

function shortestAngleDiff(fromDeg: number, toDeg: number) {
  let diff = ((toDeg - fromDeg + 180) % 360) - 180
  if (diff < -180) diff += 360
  return diff
}

export function GyroscopeCursor({
  color = '#ff4829',
  outlineColor = '#fbf9f5',
  size = 28,
  turnSpeed = 0.22,
  stretch = 0.24,
  restAngle = -35,
}: GyroscopeCursorProps) {
  const wrapRef = React.useRef<HTMLDivElement | null>(null)
  const arrowRef = React.useRef<SVGSVGElement | null>(null)
  const rippleRef = React.useRef<HTMLDivElement | null>(null)

  React.useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!finePointer || reduced) return

    let targetX = -200
    let targetY = -200
    let curX = -200
    let curY = -200
    let lastX = -200
    let lastY = -200
    let angle = restAngle
    let targetAngle = restAngle
    let speed = 0
    let visible = false
    let rafId = 0

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' && e.pointerType !== 'pen') return
      targetX = e.clientX
      targetY = e.clientY

      if (!visible) {
        curX = targetX
        curY = targetY
        lastX = targetX
        lastY = targetY
        visible = true
      }

      const dx = targetX - lastX
      const dy = targetY - lastY
      const dist = Math.hypot(dx, dy)
      if (dist > 1.5) {
        // SVG arrow points up (-90deg in standard screen coords), so +90 aligns tip with velocity
        targetAngle = (Math.atan2(dy, dx) * 180) / Math.PI + 90
        speed = Math.min(1, dist / 28)
      }
      lastX = targetX
      lastY = targetY
    }

    const onLeave = () => {
      visible = false
      if (wrapRef.current) wrapRef.current.style.opacity = '0'
    }

    const onDown = () => {
      const ripple = rippleRef.current
      if (!ripple) return
      ripple.animate(
        [
          { transform: 'translate(-50%, -50%) scale(0.35)', opacity: 0.75 },
          { transform: 'translate(-50%, -50%) scale(1.75)', opacity: 0 },
        ],
        { duration: 380, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' }
      )
    }

    const tick = () => {
      curX += (targetX - curX) * 0.42
      curY += (targetY - curY) * 0.42
      speed *= 0.88

      const diff = shortestAngleDiff(angle, targetAngle)
      angle += diff * turnSpeed

      const wrap = wrapRef.current
      const arrow = arrowRef.current
      if (wrap && arrow) {
        wrap.style.opacity = visible ? '1' : '0'
        wrap.style.transform = `translate3d(${curX.toFixed(1)}px, ${curY.toFixed(1)}px, 0)`
        const sy = 1 + speed * stretch
        const sx = 1 / Math.sqrt(sy)
        arrow.style.transform = `translate(-50%, -50%) rotate(${angle.toFixed(2)}deg) scale(${sx.toFixed(3)}, ${sy.toFixed(3)})`
      }

      rafId = requestAnimationFrame(tick)
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    rafId = requestAnimationFrame(tick)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [turnSpeed, stretch, restAngle])

  return (
    <div
      ref={wrapRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[9999] opacity-0 transition-opacity duration-150"
      style={{ willChange: 'transform' }}
    >
      <div
        ref={rippleRef}
        className="absolute left-0 top-0 rounded-full border-2 opacity-0"
        style={{
          width: size * 1.4,
          height: size * 1.4,
          borderColor: color,
        }}
      />
      <svg
        ref={arrowRef}
        width={size}
        height={size}
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        style={{ filter: 'drop-shadow(0 4px 10px rgba(23, 20, 18, 0.28))' }}
      >
        <path
          d="M16 3L27 27L16 21.5L5 27L16 3Z"
          fill={color}
          stroke={outlineColor}
          strokeWidth="2.4"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}
