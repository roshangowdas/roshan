'use client';

import React, { useState, useEffect, useRef } from 'react';

export interface BankCardDetails {
  number: string;
  name: string;
  cvv: string;
  role?: string;
  video?: string;
}

export interface BankCardCarouselProps {
  cards?: BankCardDetails[];
  className?: string;
}

const DEFAULT_CARD_VIDEOS = [
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260506_030111_a9e15665-d379-4a7f-8116-695bbe452ad1.mp4',
  'https://cdn.21st.dev/assets/mirror/41/411414503858dc4e6cdc16c745bf97fc2f193682974a8bd60129e588a3c3cf71.mp4',
  'https://cdn.21st.dev/assets/mirror/b3/b3b33a6e27dfcc09904dd89bce008009318faaca678acfef7a1edb8a4f2441d5.mp4',
  'https://cdn.21st.dev/assets/mirror/e8/e826a0ded2ebaca867be8ab7d16f4a72c4b1591e0e92a076562fb8c0da76408b.mp4',
  'https://cdn.21st.dev/assets/mirror/51/51caf262b7f176c29946a01b94f7c03ac6bd50969743730f413f9a14fe4c8e93.mp4',
];

const DEFAULT_CARD_DETAILS: BankCardDetails[] = [
  { number: 'DEC 2025 — JAN 2026', name: 'COGNIFYZ TECHNOLOGIES', cvv: '5+ UI', role: 'Frontend Development Intern', video: DEFAULT_CARD_VIDEOS[0] },
  { number: '2026 — PRESENT', name: 'TORIIMINDS', cvv: '+35%', role: 'Full-Stack & AI Trainee', video: DEFAULT_CARD_VIDEOS[1] },
  { number: '2023 — 2027', name: 'NCET BENGALURU', cvv: 'B.E.', role: 'Information Science & Eng.', video: DEFAULT_CARD_VIDEOS[2] },
  { number: '2026 — OPEN SOURCE', name: 'REACT NPM LIBRARY', cvv: 'NPM', role: 'Published Component Package', video: DEFAULT_CARD_VIDEOS[3] },
  { number: '2025 — 2026', name: 'MERN & REAL-TIME', cvv: '10+', role: 'CollabSpace · Resource App', video: DEFAULT_CARD_VIDEOS[4] },
];

export function Component({
  cards = DEFAULT_CARD_DETAILS,
  className = '',
}: BankCardCarouselProps) {
  const cardCount = cards.length;
  const containerRef = useRef<HTMLDivElement | null>(null);
  const cardsRefs = useRef<(HTMLDivElement | null)[]>([]);
  const frameId = useRef<number>(0);

  const progress = useRef<number>(0);
  const targetProgress = useRef<number>(0);
  const lastScrollTime = useRef<number>(0);
  const touchStartY = useRef<number | null>(null);
  const isTouching = useRef<boolean>(false);

  const mouse = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });

  const [metrics, setMetrics] = useState({
    cardW: 336,
    cardH: 211,
  });

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const handleMouseMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const rx = (e.clientX - (rect.left + rect.width / 2)) / (rect.width / 2);
      const ry = (e.clientY - (rect.top + rect.height / 2)) / (rect.height / 2);
      mouse.current.targetX = Math.max(-1, Math.min(1, rx));
      mouse.current.targetY = Math.max(-1, Math.min(1, ry));
    };

    const handleMouseLeave = () => {
      mouse.current.targetX = 0;
      mouse.current.targetY = 0;
    };

    const handleWheel = (e: WheelEvent) => {
      if (window.innerWidth < 1024) return;
      e.preventDefault();
      let delta = e.deltaY;
      if (e.deltaMode === 1) delta *= 32;
      else if (e.deltaMode === 2) delta *= window.innerHeight;
      if (Math.abs(delta) < 0.01 && Math.abs(e.deltaX) > 0.01) {
        delta = e.deltaX;
      }
      targetProgress.current -= delta * 0.0018;
      lastScrollTime.current = performance.now();
    };

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        isTouching.current = true;
        touchStartY.current = e.touches[0].clientY;
        lastScrollTime.current = performance.now();
      }
    };

    const handleTouchMove = (e: TouchEvent) => {
      if (touchStartY.current === null || e.touches.length === 0) return;
      e.preventDefault();
      const currentY = e.touches[0].clientY;
      const dy = currentY - touchStartY.current;
      touchStartY.current = currentY;
      targetProgress.current += dy * 0.0045;
      lastScrollTime.current = performance.now();
    };

    const handleTouchEnd = () => {
      isTouching.current = false;
      touchStartY.current = null;
      lastScrollTime.current = performance.now();
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault();
        targetProgress.current -= 1;
        lastScrollTime.current = performance.now();
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        targetProgress.current += 1;
        lastScrollTime.current = performance.now();
      }
    };

    container.addEventListener('mousemove', handleMouseMove);
    container.addEventListener('mouseleave', handleMouseLeave);
    container.addEventListener('wheel', handleWheel, { passive: false });
    container.addEventListener('touchstart', handleTouchStart, { passive: true });
    container.addEventListener('touchmove', handleTouchMove, { passive: false });
    container.addEventListener('touchend', handleTouchEnd);
    container.addEventListener('touchcancel', handleTouchEnd);
    container.addEventListener('keydown', handleKeyDown);

    return () => {
      container.removeEventListener('mousemove', handleMouseMove);
      container.removeEventListener('mouseleave', handleMouseLeave);
      container.removeEventListener('wheel', handleWheel);
      container.removeEventListener('touchstart', handleTouchStart);
      container.removeEventListener('touchmove', handleTouchMove);
      container.removeEventListener('touchend', handleTouchEnd);
      container.removeEventListener('touchcancel', handleTouchEnd);
      container.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      const w = containerRef.current?.clientWidth || window.innerWidth;
      const h = containerRef.current?.clientHeight || window.innerHeight;

      let cardW = w < 500 ? Math.round(w * 0.78) : Math.round(w * 0.28 + 120);
      const heightFactor = Math.min(1.0, Math.max(0.68, h / 850));
      cardW = Math.round(cardW * heightFactor);
      cardW = Math.min(340, Math.max(230, cardW));
      const cardH = Math.round(cardW / 1.5925);

      setMetrics({ cardW, cardH });
    };

    handleResize();
    const ro = new ResizeObserver(handleResize);
    if (containerRef.current) ro.observe(containerRef.current);
    window.addEventListener('resize', handleResize);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  useEffect(() => {
    const renderLoop = () => {
      const now = performance.now();
      if (!isTouching.current && now - lastScrollTime.current > 180) {
        const nearestCard = Math.round(targetProgress.current);
        targetProgress.current += (nearestCard - targetProgress.current) * 0.08;
      }

      progress.current += (targetProgress.current - progress.current) * 0.1;
      mouse.current.x += (mouse.current.targetX - mouse.current.x) * 0.08;
      mouse.current.y += (mouse.current.targetY - mouse.current.y) * 0.08;

      const cardEls = cardsRefs.current;
      const h = containerRef.current?.clientHeight || window.innerHeight;
      const { cardH } = metrics;
      const virtualActiveIndex = progress.current;

      for (let i = 0; i < cardCount; i++) {
        const card = cardEls[i];
        if (!card) continue;

        let offset = i - virtualActiveIndex;
        const halfCount = cardCount / 2;
        while (offset > halfCount) offset -= cardCount;
        while (offset < -halfCount) offset += cardCount;

        const absOffset = Math.abs(offset);
        const sign = Math.sign(offset);

        if (absOffset > 3.0) {
          card.style.visibility = 'hidden';
          continue;
        } else {
          card.style.visibility = 'visible';
        }

        const gap = 36;
        const peekAmount = -55;
        const D = 1350;

        let y = 0;
        let z = 0;
        let rot = 0;

        if (absOffset <= 1) {
          const t = absOffset;
          const easedT = t * t * (3 - 2 * t);
          const targetY = cardH + gap;
          y = -sign * (easedT * targetY);
          z = 400 + easedT * (220 - 400);
          rot = easedT * 132;
        } else if (absOffset <= 2) {
          const t = absOffset - 1;
          const easedT = t * t * (3 - 2 * t);
          const yStart = cardH + gap;
          const zStart = 220;
          const rotStart = 132;
          const zEnd = -60;
          const rotEnd = 175;
          const sEnd = D / (D - zEnd);
          const yEnd = (h / 2 - peekAmount) / sEnd - cardH / 2;
          const currentY = yStart + easedT * (yEnd - yStart);
          y = -sign * currentY;
          z = zStart + easedT * (zEnd - zStart);
          rot = rotStart + easedT * (rotEnd - rotStart);
        } else {
          const t = Math.min(absOffset - 2, 1);
          const easedT = t * t * (3 - 2 * t);
          const zStart = -60;
          const rotStart = 175;
          const zEnd3 = -250;
          const rotEnd3 = 195;
          const sEnd2 = D / (D - zStart);
          const yEnd2 = (h / 2 - peekAmount) / sEnd2 - cardH / 2;
          const sEnd3 = D / (D - zEnd3);
          const yEnd3 = (h / 2 + 100) / sEnd3 + cardH / 2;
          const currentY = yEnd2 + easedT * (yEnd3 - yEnd2);
          y = -sign * currentY;
          z = zStart + easedT * (zEnd3 - zStart);
          rot = rotStart + easedT * (rotEnd3 - rotStart);
        }

        const localCardRotation = -sign * rot;
        const centerFactor = Math.max(0, 1 - absOffset);
        const maxTiltY = 15;
        const maxTiltX = 12;

        const activeTiltX = -mouse.current.y * maxTiltX * centerFactor;
        const activeTiltY = mouse.current.x * maxTiltY * centerFactor;

        const totalRotX = localCardRotation + activeTiltX;
        const totalRotY = activeTiltY;

        card.style.zIndex = Math.round(z).toString();
        card.style.opacity = '1';
        card.style.transform = `translateY(${y.toFixed(2)}px) translateZ(${z.toFixed(2)}px) rotateX(${totalRotX.toFixed(2)}deg) rotateY(${totalRotY.toFixed(2)}deg) rotateZ(-3deg)`;
      }
    };

    const tick = () => {
      renderLoop();
      frameId.current = requestAnimationFrame(tick);
    };

    frameId.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId.current);
  }, [metrics, cardCount]);

  const thicknessLayers = [-1.47, -0.73, 0, 0.73, 1.47];

  return (
    <div
      ref={containerRef}
      tabIndex={0}
      aria-label="Experience 3D card carousel"
      className={`relative w-full h-full bg-[#171412] text-[#f6f4f0] flex items-center justify-center overflow-hidden select-none outline-none ${className}`}
    >
      <div
        className="relative w-full h-full flex items-center justify-center pointer-events-none"
        style={{ perspective: '1350px' }}
      >
        <div
          className="absolute"
          style={{
            width: `${metrics.cardW}px`,
            height: `${metrics.cardH}px`,
            transformStyle: 'preserve-3d',
          }}
        >
          {cards.map((details, i) => (
            <div
              key={i}
              ref={(el) => {
                cardsRefs.current[i] = el;
              }}
              className="absolute inset-0"
              style={{
                width: `${metrics.cardW}px`,
                height: `${metrics.cardH}px`,
                transformStyle: 'preserve-3d',
                backfaceVisibility: 'visible',
              }}
            >
              {thicknessLayers.map((zOffset, layerIdx) => {
                const isFrontFace = layerIdx === thicknessLayers.length - 1;
                const isBackFace = layerIdx === 0;
                const videoSrc = details.video ?? DEFAULT_CARD_VIDEOS[i % DEFAULT_CARD_VIDEOS.length];

                if (!isFrontFace && !isBackFace) {
                  return (
                    <div
                      key={layerIdx}
                      className="absolute inset-0 rounded-[16px] border border-[#77716e] pointer-events-none overflow-hidden"
                      style={{
                        backgroundColor: '#77716e',
                        transform: `translateZ(${zOffset}px)`,
                      }}
                    />
                  );
                }

                if (isFrontFace) {
                  return (
                    <div
                      key={layerIdx}
                      className="absolute inset-0 rounded-[16px] border border-[#f6f4f0]/15 pointer-events-none overflow-hidden"
                      style={{
                        backgroundColor: '#171412',
                        transform: `translateZ(${zOffset}px)`,
                        backfaceVisibility: 'hidden',
                        boxShadow: 'inset 0 1px 1px rgba(246,244,240,0.15)',
                      }}
                    >
                      <video
                        src={videoSrc}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="absolute inset-0 w-full h-full object-cover rounded-[16px]"
                      />

                      <div className="absolute inset-0 p-5 sm:p-6 text-[#f6f4f0] h-full w-full font-sans z-10 bg-[#171412]/35 flex flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <svg
                            className="w-6 h-6 sm:w-[29px] sm:h-[29px]"
                            viewBox="0 0 60 60"
                            fill="none"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <path
                              fillRule="evenodd"
                              clipRule="evenodd"
                              d="M20 8H40V14C40.0016 14.5299 40.2128 15.0377 40.5875 15.4125C40.9623 15.7872 41.4701 15.9984 42 16H59V24H42C41.4701 24.0016 40.9623 24.2128 40.5875 24.5875C40.2128 24.9623 40.0016 25.4701 40 26V52H20V8ZM18 8H8.00039C4.47435 8 1.56576 10.6083 1.08 14H18V8ZM1 16V24V26V34V36V44H18V36H1V34H18V26H1V24H18V16H1ZM1.08 46C1.56576 49.3917 4.47435 52 8.00039 52H18V46H1.08ZM42 14V8H52.0004C55.5264 8 58.4342 10.6084 58.92 14H42ZM59 26H42V34H59V26ZM59 36H42V44H59V36ZM52.0004 52H42V46H58.92C58.4342 49.3916 55.5264 52 52.0004 52Z"
                              fill={`url(#paint0_linear_chip_${i})`}
                            />
                            <defs>
                              <linearGradient
                                id={`paint0_linear_chip_${i}`}
                                x1="30"
                                y1="8"
                                x2="30"
                                y2="52"
                                gradientUnits="userSpaceOnUse"
                              >
                                <stop stopColor="#f6f4f0" />
                                <stop offset="1" stopColor="#a8a09a" />
                              </linearGradient>
                            </defs>
                          </svg>

                          <span className="font-mono text-[10px] tracking-[0.18em] uppercase text-[#ff4829] bg-[#171412]/70 px-2.5 py-1 rounded-full border border-[#ff4829]/40">
                            {details.cvv}
                          </span>
                        </div>

                        <div className="space-y-1">
                          <p className="font-mono text-[11px] tracking-[0.16em] text-[#f6f4f0]/75 uppercase">
                            {details.number}
                          </p>
                          <p className="font-display text-lg sm:text-xl font-black tracking-[-0.02em] uppercase text-[#f6f4f0]">
                            {details.name}
                          </p>
                          {details.role && (
                            <p className="text-xs text-[#f6f4f0]/80">{details.role}</p>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                }

                return (
                  <div
                    key={layerIdx}
                    className="absolute inset-0 rounded-[16px] border border-[#f6f4f0]/15 pointer-events-none overflow-hidden bg-[#171412] flex flex-col justify-between p-5 sm:p-6"
                    style={{
                      transform: `translateZ(${zOffset}px) rotateY(180deg)`,
                      backfaceVisibility: 'hidden',
                    }}
                  >
                    <div className="h-8 w-full bg-[#ff4829]/90 -mx-6 mt-2" />
                    <div className="flex items-center justify-between font-mono text-[11px] text-[#f6f4f0]/70 uppercase tracking-[0.14em]">
                      <span>Roshan Gowda S</span>
                      <span>{details.cvv}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3">
        <button
          type="button"
          onClick={() => {
            targetProgress.current += 1;
            lastScrollTime.current = performance.now();
          }}
          aria-label="Previous experience card"
          className="inline-flex min-h-11 items-center rounded-full border border-[#f6f4f0]/20 bg-[#171412]/80 px-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#f6f4f0] transition-colors hover:border-[#ff4829] hover:text-[#ff4829] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff4829]"
        >
          Prev
        </button>
        <span className="hidden font-mono text-[10px] uppercase tracking-[0.22em] text-[#f6f4f0]/60 sm:inline">
          Scroll or tap
        </span>
        <button
          type="button"
          onClick={() => {
            targetProgress.current -= 1;
            lastScrollTime.current = performance.now();
          }}
          aria-label="Next experience card"
          className="inline-flex min-h-11 items-center rounded-full border border-[#f6f4f0]/20 bg-[#171412]/80 px-4 font-mono text-[10px] uppercase tracking-[0.18em] text-[#f6f4f0] transition-colors hover:border-[#ff4829] hover:text-[#ff4829] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#ff4829]"
        >
          Next
        </button>
      </div>
    </div>
  );
}

export default Component;
