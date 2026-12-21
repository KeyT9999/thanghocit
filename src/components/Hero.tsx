import { useEffect, useRef, useState } from 'react'

interface SkillWordmarkProps {
  variant: 'solid' | 'outline'
  acuteAnchor: { x: number; y: number }
  onMeasureAnchor?: (anchor: { x: number; y: number }) => void
}

function SkillWordmarkSvg({
  variant,
  acuteAnchor,
  onMeasureAnchor,
}: SkillWordmarkProps) {
  const isSolid = variant === 'solid'
  const textRef = useRef<SVGTextElement | null>(null)

  useEffect(() => {
    if (!onMeasureAnchor) return
    let cancelled = false

    const measure = () => {
      const el = textRef.current
      if (!el || cancelled) return
      try {
        // Index 2 is 'Ă' in "THĂNG IT"
        const box = el.getExtentOfChar(2)
        if (box && box.width > 0) {
          onMeasureAnchor({
            x: box.x + box.width * 0.56,
            y: box.y + 4,
          })
        }
      } catch {
        // Keep calibrated default anchor if browser skips glyph bbox
      }
    }

    measure()
    document.fonts?.ready.then(measure)
    return () => {
      cancelled = true
    }
  }, [onMeasureAnchor])

  // Steep Vietnamese acute accent (dấu sắc ~60°) anchored above the breve of Ă
  const ax = acuteAnchor.x
  const ay = acuteAnchor.y
  const acutePath = `M ${ax - 22} ${ay - 8} L ${ax + 4} ${ay - 8} L ${ax + 44} ${ay - 74} L ${ax + 6} ${ay - 74} Z`

  return (
    <svg
      viewBox="0 0 1360 490"
      preserveAspectRatio="xMidYMid meet"
      className="w-full h-auto overflow-visible select-none"
      aria-hidden={!isSolid}
      role={isSolid ? 'img' : undefined}
      aria-label={isSolid ? 'THẮNG IT' : undefined}
    >
      <text
        ref={textRef}
        x="680"
        y="435"
        textAnchor="middle"
        fontFamily="var(--font-display)"
        fontSize="370"
        letterSpacing="4"
        fill={isSolid ? '#EAE0CC' : 'none'}
        stroke={isSolid ? 'none' : '#EAE0CC'}
        strokeWidth={isSolid ? undefined : '1.65'}
        vectorEffect={isSolid ? undefined : 'non-scaling-stroke'}
        className={isSolid ? undefined : 'hero-stroke-draw'}
      >
        THĂNG IT
      </text>
      <path
        d={acutePath}
        fill={isSolid ? '#EAE0CC' : 'none'}
        stroke={isSolid ? 'none' : '#EAE0CC'}
        strokeWidth={isSolid ? undefined : '1.65'}
        vectorEffect={isSolid ? undefined : 'non-scaling-stroke'}
        strokeLinejoin="miter"
        className={isSolid ? undefined : 'hero-stroke-draw'}
      />
    </svg>
  )
}

export function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const [acuteAnchor, setAcuteAnchor] = useState({ x: 510, y: 92 })

  // Smooth damped 2.5D pointer parallax between the wordmark plane and portrait plane (desktop pointer only)
  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!window.matchMedia('(pointer: fine)').matches) return

    let targetX = 0
    let targetY = 0
    let currentX = 0
    let currentY = 0
    let rafId = 0

    const animate = () => {
      currentX += (targetX - currentX) * 0.085
      currentY += (targetY - currentY) * 0.085

      // Wordmark moves subtly opposite to portrait to create genuine 2.5D depth separation
      section.style.setProperty('--px-text-x', `${(currentX * -14).toFixed(2)}px`)
      section.style.setProperty('--px-text-y', `${(currentY * -8).toFixed(2)}px`)
      section.style.setProperty('--px-img-x', `${(currentX * 18).toFixed(2)}px`)
      section.style.setProperty('--px-img-y', `${(currentY * 8).toFixed(2)}px`)

      if (Math.abs(targetX - currentX) > 0.002 || Math.abs(targetY - currentY) > 0.002) {
        rafId = window.requestAnimationFrame(animate)
      } else {
        rafId = 0
      }
    }

    const startLoop = () => {
      if (!rafId) rafId = window.requestAnimationFrame(animate)
    }

    const onPointerMove = (e: PointerEvent) => {
      const rect = section.getBoundingClientRect()
      if (rect.width === 0 || rect.height === 0) return
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2
      targetX = Math.max(-1, Math.min(1, nx))
      targetY = Math.max(-1, Math.min(1, ny))
      startLoop()
    }

    const onPointerLeave = () => {
      targetX = 0
      targetY = 0
      startLoop()
    }

    section.addEventListener('pointermove', onPointerMove, { passive: true })
    section.addEventListener('pointerleave', onPointerLeave)

    return () => {
      section.removeEventListener('pointermove', onPointerMove)
      section.removeEventListener('pointerleave', onPointerLeave)
      if (rafId) window.cancelAnimationFrame(rafId)
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      id="top"
      className="hero-stage hero-parallax-root relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden"
    >
      <h1 className="sr-only">
        THẮNG IT · Kho AI Skill làm video tự động miễn phí cho Antigravity, Claude Code, Cursor và Codex
      </h1>

      {/* Ambient studio halo behind portrait on entrance */}
      <div
        aria-hidden="true"
        className="hero-enter-glow pointer-events-none absolute left-1/2 top-[48%] z-0 h-[56svh] w-[56svh] max-h-[540px] max-w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(234,224,204,0.09)_0%,rgba(234,224,204,0)_68%)]"
      />

      {/* Layer 1: Solid cream monumental THẮNG IT behind portrait */}
      <div
        className="hero-parallax-wordmark pointer-events-none absolute inset-x-0 top-[60%] sm:top-[49%] z-10 flex -translate-y-1/2 justify-center px-3 sm:px-8"
        aria-hidden="true"
      >
        <div className="hero-depth-wordmark w-[95vw] max-w-[1320px]">
          <div className="hero-enter-solid">
            <SkillWordmarkSvg
              variant="solid"
              acuteAnchor={acuteAnchor}
              onMeasureAnchor={setAcuteAnchor}
            />
          </div>
        </div>
      </div>

      {/* Layer 2: Center transparent studio cutout portrait anchored to bottom */}
      <div className="hero-parallax-portrait pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-center">
        <div className="hero-depth-portrait flex justify-center">
          <img
            src="/images/thang-portrait.png"
            alt="Chân dung ThangHocIT"
            width={1281}
            height={1404}
            fetchPriority="high"
            decoding="async"
            className="hero-enter-portrait h-[62svh] sm:h-[80svh] lg:h-[88svh] max-h-[840px] w-auto max-w-none sm:max-w-[94vw] object-contain object-bottom drop-shadow-[0_24px_48px_rgba(0,0,0,0.65)]"
          />
        </div>
      </div>

      {/* Layer 3: Identical hollow stroke THẮNG IT slicing cleanly across portrait */}
      <div
        className="hero-parallax-wordmark pointer-events-none absolute inset-x-0 top-[60%] sm:top-[49%] z-30 flex -translate-y-1/2 justify-center px-3 sm:px-8"
        aria-hidden="true"
      >
        <div className="hero-depth-wordmark w-[95vw] max-w-[1320px]">
          <div className="hero-enter-outline">
            <SkillWordmarkSvg variant="outline" acuteAnchor={acuteAnchor} />
          </div>
        </div>
      </div>

      {/* Subtle bottom vignette so torso integrates cleanly and bottom corner typography has WCAG AAA contrast */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-28 bg-gradient-to-t from-[#141414] via-[#141414]/65 to-transparent"
        aria-hidden="true"
      />

      {/* Editorial 4-corner bottom horizon bar matching reference layout */}
      <div className="hero-enter-meta relative z-40 mx-auto flex w-full max-w-[1400px] flex-wrap items-end justify-between gap-x-6 gap-y-2 px-5 pb-7 pt-4 sm:px-8 sm:pb-9 lg:px-12">
        <p className="text-scale-sm font-medium text-[var(--ink-primary)]">
          Thắng Học IT
        </p>

        <p className="order-3 w-full text-scale-sm text-[var(--ink-muted)] sm:order-2 sm:w-auto sm:text-center">
          Kho AI Skill đóng gói ZIP kèm video kết quả thực tế.
        </p>

        <a
          href="https://www.tiktok.com/@thang.hocit"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Mở kênh TikTok @thang.hocit"
          className="order-2 inline-flex items-center gap-2 text-scale-sm text-[var(--ink-primary)] transition-opacity duration-150 hover:opacity-75 sm:order-3"
        >
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="currentColor"
            aria-hidden="true"
            className="shrink-0"
          >
            <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.87a8.16 8.16 0 0 0 4.76 1.52v-3.4a4.85 4.85 0 0 1-1-.3z" />
          </svg>
          <span>@thang.hocit</span>
        </a>
      </div>
    </section>
  )
}
