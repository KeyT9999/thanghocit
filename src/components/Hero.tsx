import { useEffect, useRef, useState } from 'react'
import { EASE_EDITORIAL, gsap, useGSAP } from '../lib/gsap'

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
        className={isSolid ? undefined : 'hero-outline-text'}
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
        className={isSolid ? undefined : 'hero-outline-acute'}
      />
    </svg>
  )
}

export function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null)
  const haloScrollRef = useRef<HTMLDivElement | null>(null)
  const haloEnterRef = useRef<HTMLDivElement | null>(null)
  const solidScrollRef = useRef<HTMLDivElement | null>(null)
  const solidPointerRef = useRef<HTMLDivElement | null>(null)
  const solidEnterRef = useRef<HTMLDivElement | null>(null)
  const portraitScrollRef = useRef<HTMLDivElement | null>(null)
  const portraitPointerRef = useRef<HTMLDivElement | null>(null)
  const portraitEnterRef = useRef<HTMLDivElement | null>(null)
  const outlineScrollRef = useRef<HTMLDivElement | null>(null)
  const outlinePointerRef = useRef<HTMLDivElement | null>(null)
  const outlineEnterRef = useRef<HTMLDivElement | null>(null)
  const metaEnterRef = useRef<HTMLDivElement | null>(null)

  const [acuteAnchor, setAcuteAnchor] = useState({ x: 510, y: 92 })

  useGSAP(
    () => {
      const section = sectionRef.current
      if (!section) return

      const mm = gsap.matchMedia()

      // 1. Editorial entrance choreography (all viewports when reduced motion is not requested)
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const haloEnter = haloEnterRef.current
        const solidEnter = solidEnterRef.current
        const outlineEnter = outlineEnterRef.current
        const portraitEnter = portraitEnterRef.current
        const metaEnter = metaEnterRef.current
        const outlineText = section.querySelector<SVGTextElement>('.hero-outline-text')
        const outlineAcute = section.querySelector<SVGPathElement>('.hero-outline-acute')

        const introTl = gsap.timeline({
          defaults: { ease: EASE_EDITORIAL },
        })

        if (haloEnter) {
          introTl.fromTo(
            haloEnter,
            { scale: 0.82, autoAlpha: 0 },
            { scale: 1, autoAlpha: 1, duration: 1.05, ease: 'power2.out' },
            0.08,
          )
        }

        if (solidEnter && outlineEnter) {
          introTl.fromTo(
            [solidEnter, outlineEnter],
            {
              y: 34,
              scale: 0.975,
              autoAlpha: 0,
              clipPath: 'inset(0% 0% 100% 0%)',
            },
            {
              y: 0,
              scale: 1,
              autoAlpha: 1,
              clipPath: 'inset(-24% -6% -12% -6%)',
              duration: 0.85,
              clearProps: 'clipPath',
            },
            0,
          )
        }

        if (portraitEnter) {
          introTl.fromTo(
            portraitEnter,
            { y: 46, scale: 1.03, autoAlpha: 0 },
            { y: 0, scale: 1, autoAlpha: 1, duration: 0.96 },
            0.14,
          )
        }

        if (outlineText) {
          introTl.fromTo(
            outlineText,
            { strokeDasharray: 2200, strokeDashoffset: 2200 },
            {
              strokeDashoffset: 0,
              duration: 1.15,
              ease: 'power2.out',
              clearProps: 'strokeDasharray,strokeDashoffset',
            },
            0.32,
          )
        }

        if (outlineAcute) {
          introTl.fromTo(
            outlineAcute,
            { drawSVG: '0% 0%' },
            {
              drawSVG: '0% 100%',
              duration: 0.72,
              ease: 'power2.out',
              clearProps: 'strokeDasharray,strokeDashoffset',
            },
            0.62,
          )
        }

        if (metaEnter) {
          introTl.fromTo(
            metaEnter,
            { y: 14, autoAlpha: 0 },
            { y: 0, autoAlpha: 1, duration: 0.65, ease: 'power2.out' },
            0.55,
          )
        }
      })

      // 2. Pointer 2.5D/3D depth parallax & subtle perspective tilt (fine pointer, non-reduced-motion)
      mm.add('(prefers-reduced-motion: no-preference) and (pointer: fine)', () => {
        const solidPointer = solidPointerRef.current
        const outlinePointer = outlinePointerRef.current
        const portraitPointer = portraitPointerRef.current
        if (!solidPointer || !outlinePointer || !portraitPointer) return

        gsap.set([solidPointer, outlinePointer, portraitPointer], {
          transformPerspective: 1400,
          transformOrigin: '50% 50%',
        })

        const quickOpts = {
          duration: 0.7,
          ease: EASE_EDITORIAL,
          overwrite: 'auto' as const,
        }

        const solidXTo = gsap.quickTo(solidPointer, 'x', quickOpts)
        const solidYTo = gsap.quickTo(solidPointer, 'y', quickOpts)
        const solidRotXTo = gsap.quickTo(solidPointer, 'rotationX', quickOpts)
        const solidRotYTo = gsap.quickTo(solidPointer, 'rotationY', quickOpts)

        const outlineXTo = gsap.quickTo(outlinePointer, 'x', quickOpts)
        const outlineYTo = gsap.quickTo(outlinePointer, 'y', quickOpts)
        const outlineRotXTo = gsap.quickTo(outlinePointer, 'rotationX', quickOpts)
        const outlineRotYTo = gsap.quickTo(outlinePointer, 'rotationY', quickOpts)

        const portraitXTo = gsap.quickTo(portraitPointer, 'x', quickOpts)
        const portraitYTo = gsap.quickTo(portraitPointer, 'y', quickOpts)
        const portraitRotXTo = gsap.quickTo(portraitPointer, 'rotationX', quickOpts)
        const portraitRotYTo = gsap.quickTo(portraitPointer, 'rotationY', quickOpts)

        const onPointerMove = (e: PointerEvent) => {
          if (e.pointerType && e.pointerType !== 'mouse' && e.pointerType !== 'pen') {
            return
          }
          const rect = section.getBoundingClientRect()
          if (rect.width === 0 || rect.height === 0) return

          const nx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width - 0.5) * 2))
          const ny = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height - 0.5) * 2))

          // Wordmark plane shifts opposite to portrait with subtle 3D editorial tilt
          const wx = nx * -14
          const wy = ny * -8
          const wRotX = ny * 2.4
          const wRotY = nx * -3.2

          solidXTo(wx)
          solidYTo(wy)
          solidRotXTo(wRotX)
          solidRotYTo(wRotY)

          outlineXTo(wx)
          outlineYTo(wy)
          outlineRotXTo(wRotX)
          outlineRotYTo(wRotY)

          // Portrait plane counters wordmark motion for 3D depth separation
          portraitXTo(nx * 18)
          portraitYTo(ny * 8)
          portraitRotXTo(ny * -2.2)
          portraitRotYTo(nx * 3.8)
        }

        const onPointerLeave = () => {
          solidXTo(0)
          solidYTo(0)
          solidRotXTo(0)
          solidRotYTo(0)

          outlineXTo(0)
          outlineYTo(0)
          outlineRotXTo(0)
          outlineRotYTo(0)

          portraitXTo(0)
          portraitYTo(0)
          portraitRotXTo(0)
          portraitRotYTo(0)
        }

        section.addEventListener('pointermove', onPointerMove, { passive: true })
        section.addEventListener('pointerleave', onPointerLeave, { passive: true })
        section.addEventListener('pointercancel', onPointerLeave, { passive: true })

        return () => {
          section.removeEventListener('pointermove', onPointerMove)
          section.removeEventListener('pointerleave', onPointerLeave)
          section.removeEventListener('pointercancel', onPointerLeave)
        }
      })

      // 3. Scroll-Driven 3D Camera Push-In (desktop >= 1024px, non-reduced-motion only)
      mm.add('(prefers-reduced-motion: no-preference) and (min-width: 1024px)', () => {
        const solidScroll = solidScrollRef.current
        const portraitScroll = portraitScrollRef.current
        const outlineScroll = outlineScrollRef.current
        const haloScroll = haloScrollRef.current
        if (!solidScroll || !portraitScroll || !outlineScroll || !haloScroll) return

        gsap.set([solidScroll, outlineScroll], { transformOrigin: '50% 50%' })
        gsap.set(portraitScroll, { transformOrigin: '50% 78%' })
        gsap.set(haloScroll, { opacity: 0.65, scale: 1 })

        const pushTl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: '+=85%',
            pin: true,
            pinSpacing: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        })

        // Layer 1: Solid wordmark recedes deeper into the studio backdrop
        pushTl.to(
          solidScroll,
          {
            scale: 0.86,
            y: -40,
            opacity: 0.25,
            duration: 1,
          },
          0,
        )

        // Layer 2: Studio portrait subtly pushes forward
        pushTl.to(
          portraitScroll,
          {
            scale: 1.08,
            y: 18,
            duration: 1,
          },
          0,
        )

        // Layer 3: Hollow outline expands forward past the camera lens
        pushTl.to(
          outlineScroll,
          {
            scale: 1.55,
            autoAlpha: 0,
            duration: 0.92,
            ease: 'power1.in',
          },
          0,
        )

        // Ambient studio halo intensifies softly at mid push-in then fades as stage releases
        pushTl
          .to(
            haloScroll,
            {
              scale: 1.24,
              opacity: 1,
              duration: 0.45,
              ease: 'power1.out',
            },
            0,
          )
          .to(
            haloScroll,
            {
              scale: 1.38,
              opacity: 0,
              duration: 0.55,
              ease: 'power1.in',
            },
            0.45,
          )
      })

      return () => {
        mm.revert()
      }
    },
    { scope: sectionRef },
  )

  return (
    <section
      ref={sectionRef}
      id="top"
      className="hero-stage relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden"
    >
      <h1 className="sr-only">
        THẮNG IT · Kho AI Skill làm video tự động miễn phí cho Antigravity, Claude Code, Cursor và Codex
      </h1>

      {/* 3D Perspective Stage holding all depth layers */}
      <div className="perspective-stage pointer-events-none absolute inset-0">
        {/* Ambient studio halo behind portrait */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[48%] z-0 -translate-x-1/2 -translate-y-1/2"
        >
          <div ref={haloScrollRef} className="opacity-[0.65] will-change-transform">
            <div
              ref={haloEnterRef}
              className="h-[56svh] w-[56svh] max-h-[540px] max-w-[540px] rounded-full bg-[radial-gradient(circle,rgba(234,224,204,0.14)_0%,rgba(212,163,89,0.05)_36%,rgba(234,224,204,0)_70%)]"
            />
          </div>
        </div>

        {/* Layer 1: Solid cream monumental THẮNG IT behind portrait */}
        <div
          className="pointer-events-none absolute inset-x-0 top-[60%] sm:top-[49%] z-10 flex -translate-y-1/2 justify-center px-3 sm:px-8"
          aria-hidden="true"
        >
          <div ref={solidScrollRef} className="w-[95vw] max-w-[1320px] will-change-transform">
            <div ref={solidPointerRef} className="will-change-transform">
              <div ref={solidEnterRef}>
                <SkillWordmarkSvg
                  variant="solid"
                  acuteAnchor={acuteAnchor}
                  onMeasureAnchor={setAcuteAnchor}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Layer 2: Center transparent studio cutout portrait anchored to bottom */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 flex justify-center">
          <div ref={portraitScrollRef} className="flex justify-center will-change-transform">
            <div ref={portraitPointerRef} className="flex justify-center will-change-transform">
              <div ref={portraitEnterRef} className="flex justify-center">
                <img
                  src="/images/thang-portrait.png"
                  alt="Chân dung ThangHocIT"
                  width={1281}
                  height={1404}
                  fetchPriority="high"
                  decoding="async"
                  className="h-[62svh] sm:h-[80svh] lg:h-[88svh] max-h-[840px] w-auto max-w-none sm:max-w-[94vw] object-contain object-bottom drop-shadow-[0_24px_48px_rgba(0,0,0,0.65)]"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Layer 3: Identical hollow stroke THẮNG IT slicing cleanly across portrait */}
        <div
          className="pointer-events-none absolute inset-x-0 top-[60%] sm:top-[49%] z-30 flex -translate-y-1/2 justify-center px-3 sm:px-8"
          aria-hidden="true"
        >
          <div ref={outlineScrollRef} className="w-[95vw] max-w-[1320px] will-change-transform">
            <div ref={outlinePointerRef} className="will-change-transform">
              <div ref={outlineEnterRef}>
                <SkillWordmarkSvg variant="outline" acuteAnchor={acuteAnchor} />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Subtle bottom vignette so torso integrates cleanly and bottom corner typography has WCAG AAA contrast */}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-28 bg-gradient-to-t from-[#141414] via-[#141414]/65 to-transparent"
        aria-hidden="true"
      />

      {/* Editorial 4-corner bottom horizon bar matching reference layout */}
      <div
        ref={metaEnterRef}
        className="relative z-40 mx-auto flex w-full max-w-[1400px] flex-wrap items-end justify-between gap-x-6 gap-y-2 px-5 pb-7 pt-4 sm:px-8 sm:pb-9 lg:px-12"
      >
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
