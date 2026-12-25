import { useMemo, useRef } from 'react'
import { ArrowUpRight, Film, Play } from 'lucide-react'
import type { Skill } from '../types/skill'
import { AGENT_META, SKILLS } from '../data/skills'
import { EASE_EDITORIAL, gsap, useGSAP } from '../lib/gsap'
import { formatBytes, formatDuration } from '../utils/format'
import { VideoStage } from './VideoStage'

interface FeaturedSpotlightProps {
  skill: Skill
  onOpenSkill: (skill: Skill) => void
}

export function FeaturedSpotlight({ skill, onOpenSkill }: FeaturedSpotlightProps) {
  const sectionRef = useRef<HTMLElement | null>(null)
  const spotlightBlockRef = useRef<HTMLDivElement | null>(null)
  const reelPinRef = useRef<HTMLDivElement | null>(null)
  const reelViewportRef = useRef<HTMLDivElement | null>(null)
  const reelTrackRef = useRef<HTMLDivElement | null>(null)
  const progressFillRef = useRef<HTMLDivElement | null>(null)
  const reelCounterRef = useRef<HTMLSpanElement | null>(null)

  const leadVideo = skill.videos[0]
  const agentNames = skill.compatibleAgents.map((id) => AGENT_META[id].label).join(', ')

  // Showcase the 9:16 vertical skill outputs in a uniform cinema poster rail
  const reelSkills = useMemo(() => {
    const vertical = SKILLS.filter((item) => item.videos[0]?.aspectRatio === '9:16')
    return vertical.length >= 4 ? vertical : SKILLS
  }, [])

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      // Featured Skill spotlight entrance (all viewports when reduced-motion is off)
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        if (!spotlightBlockRef.current) return

        gsap.from('.featured-reveal', {
          y: 28,
          autoAlpha: 0,
          duration: 0.78,
          stagger: 0.1,
          ease: EASE_EDITORIAL,
          clearProps: 'transform,opacity,visibility',
          scrollTrigger: {
            trigger: spotlightBlockRef.current,
            start: 'top 88%',
            once: true,
            fastScrollEnd: true,
          },
        })
      })

      // Desktop Horizontal Cinema Reel + Velocity 3D Skew & RotationY inertia
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const pinEl = reelPinRef.current
        const viewportEl = reelViewportRef.current
        const trackEl = reelTrackRef.current
        if (!pinEl || !viewportEl || !trackEl) return

        const cards = gsap.utils.toArray<HTMLElement>('.cinema-reel-card', trackEl)
        if (cards.length === 0) return

        const getTravel = () => Math.max(0, trackEl.scrollWidth - viewportEl.clientWidth)
        if (getTravel() <= 24) return

        // Switch viewport to overflow-hidden while GSAP scrubs horizontal translation
        gsap.set(viewportEl, { overflowX: 'hidden', scrollSnapType: 'none' })
        gsap.set(cards, { transformPerspective: 1100, transformOrigin: '50% 50%' })

        // Pre-allocated quickTo setters per card for zero-allocation 60fps velocity 3D tilt
        const cardSetters = cards.map((card) => ({
          skew: gsap.quickTo(card, 'skewX', {
            duration: 0.42,
            ease: EASE_EDITORIAL,
            overwrite: 'auto',
          }),
          rotY: gsap.quickTo(card, 'rotationY', {
            duration: 0.5,
            ease: EASE_EDITORIAL,
            overwrite: 'auto',
          }),
        }))

        const progressTo = progressFillRef.current
          ? gsap.quickTo(progressFillRef.current, 'scaleX', {
              duration: 0.24,
              ease: 'power2.out',
              overwrite: 'auto',
            })
          : null

        let resetTiltCall: gsap.core.Tween | null = null

        const applyVelocityTilt = (skewDeg: number, rotYDeg: number) => {
          for (let i = 0; i < cardSetters.length; i += 1) {
            cardSetters[i].skew(skewDeg)
            cardSetters[i].rotY(rotYDeg)
          }
        }

        const settleTilt = () => {
          resetTiltCall?.kill()
          resetTiltCall = null
          applyVelocityTilt(0, 0)
        }

        const horizontalTween = gsap.to(trackEl, {
          x: () => -getTravel(),
          ease: 'none',
          scrollTrigger: {
            trigger: pinEl,
            start: 'top top',
            end: () => `+=${Math.max(960, Math.round(getTravel() * 0.85))}`,
            pin: true,
            pinSpacing: true,
            scrub: 1,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              progressTo?.(self.progress)

              if (reelCounterRef.current) {
                const current = Math.min(
                  cards.length,
                  Math.max(1, Math.round(self.progress * (cards.length - 1)) + 1),
                )
                reelCounterRef.current.textContent = `${String(current).padStart(2, '0')} / ${String(
                  cards.length,
                ).padStart(2, '0')}`
              }

              const velocity = self.getVelocity()
              const normalized = gsap.utils.clamp(-1, 1, velocity / 2200)
              applyVelocityTilt(normalized * -6.5, normalized * 10)

              resetTiltCall?.kill()
              resetTiltCall = gsap.delayedCall(0.12, settleTilt)
            },
            onScrubComplete: settleTilt,
            onLeave: settleTilt,
            onLeaveBack: settleTilt,
          },
        })

        return () => {
          resetTiltCall?.kill()
          horizontalTween.kill()
          for (let i = 0; i < cardSetters.length; i += 1) {
            cardSetters[i].skew.tween.kill()
            cardSetters[i].rotY.tween.kill()
          }
          progressTo?.tween.kill()
          gsap.set(cards, { clearProps: 'transform,transformPerspective,transformOrigin' })
          gsap.set(trackEl, { clearProps: 'transform' })
          gsap.set(viewportEl, { clearProps: 'overflowX,scrollSnapType' })
          if (progressFillRef.current) {
            gsap.set(progressFillRef.current, { scaleX: 0 })
          }
        }
      })

      return () => mm.revert()
    },
    { scope: sectionRef, dependencies: [reelSkills.length] },
  )

  return (
    <section
      ref={sectionRef}
      aria-labelledby="featured-heading"
      className="border-t border-[var(--line-subtle)] overflow-x-clip"
    >
      {/* Part 1: Main Featured Skill Spotlight */}
      <div
        ref={spotlightBlockRef}
        className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12"
      >
        <div className="featured-reveal mb-10 flex flex-wrap items-baseline justify-between gap-4">
          <h2
            id="featured-heading"
            className="text-scale-heading font-semibold text-[var(--ink-primary)]"
          >
            Skill tiêu biểu
          </h2>
          <p className="text-scale-sm tabular-nums text-[var(--ink-muted)]">
            {skill.categoryLabel} · {skill.packageMeta.version} ·{' '}
            {formatBytes(skill.packageMeta.fileSizeBytes)}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 items-start">
          <div className="featured-reveal lg:col-span-7">
            <VideoStage video={leadVideo} mode="featured" />
            <p className="mt-3 text-scale-sm text-[var(--ink-muted)]">
              Đầu vào mẫu: {leadVideo.inputSummary}
            </p>
          </div>

          <div className="featured-reveal lg:col-span-5 flex flex-col justify-between gap-6">
            <div>
              <h3 className="text-scale-heading font-semibold text-[var(--ink-primary)]">
                {skill.title}
              </h3>
              <p className="mt-4 text-scale-body text-[var(--ink-body)] max-w-[60ch]">
                {skill.description}
              </p>
            </div>

            <div className="border-t border-[var(--line-subtle)] pt-5 space-y-2.5 text-scale-sm">
              <div className="flex justify-between gap-4">
                <span className="text-[var(--ink-muted)]">Tương thích</span>
                <span className="text-right text-[var(--ink-primary)]">{agentNames}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[var(--ink-muted)]">Chi phí vận hành</span>
                <span className="text-right text-[var(--ink-primary)]">{skill.costLabel}</span>
              </div>
              <div className="flex justify-between gap-4">
                <span className="text-[var(--ink-muted)]">Gói tải về</span>
                <span className="text-right tabular-nums text-[var(--ink-primary)]">
                  {skill.packageMeta.zipFilename} ({skill.packageMeta.fileCount} tệp)
                </span>
              </div>
            </div>

            <div className="border-l-2 border-[var(--line-strong)] pl-4">
              <p className="text-scale-sm text-[var(--ink-muted)]">Prompt tạo video mẫu</p>
              <p className="mt-1 text-scale-sm text-[var(--ink-body)]">
                “{leadVideo.promptUsed}”
              </p>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onOpenSkill(skill)}
                className="inline-flex items-center gap-2 bg-[var(--ink-primary)] px-6 py-3 text-scale-sm font-semibold text-[#141414] transition-opacity duration-150 hover:opacity-88 cursor-pointer"
              >
                Xem chi tiết & tải .zip
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Part 2: Horizontal Cinema Reel + Velocity 3D Skew Showcase */}
      <div
        ref={reelPinRef}
        aria-labelledby="cinema-reel-heading"
        className="border-t border-[var(--line-subtle)] bg-[var(--bg-inset)]/60 py-14 sm:py-16 lg:flex lg:min-h-[min(100vh,860px)] lg:flex-col lg:justify-center lg:pt-20 lg:pb-12 overflow-x-clip"
      >
        <div className="mx-auto w-full max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="inline-flex items-center gap-2 text-[0.75rem] font-medium uppercase tracking-[0.16em] text-[var(--accent-gold)]">
                <Film className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Cinema Reel · 9:16 Outputs</span>
              </p>
              <h3
                id="cinema-reel-heading"
                className="mt-2 text-scale-heading font-semibold text-[var(--ink-primary)]"
              >
                Dải phim kết quả thực tế từ {reelSkills.length} AI Skill dọc
              </h3>
            </div>

            <div className="flex items-center gap-4 text-scale-sm text-[var(--ink-muted)]">
              <span className="hidden motion-safe:lg:inline">
                Cuộn dọc để lướt · Bấm poster xem chi tiết
              </span>
              <span className="motion-safe:lg:hidden">
                Vuốt ngang · Bấm poster xem chi tiết
              </span>
              <span
                ref={reelCounterRef}
                className="hidden motion-safe:lg:inline-block min-w-[4.5rem] text-right tabular-nums text-[var(--ink-primary)]"
              >
                01 / {String(reelSkills.length).padStart(2, '0')}
              </span>
            </div>
          </div>

          {/* Desktop scroll progress hairline */}
          <div
            aria-hidden="true"
            className="mt-5 hidden motion-safe:lg:block h-px w-full bg-[var(--line-subtle)] overflow-hidden"
          >
            <div
              ref={progressFillRef}
              className="h-full w-full origin-left scale-x-0 bg-gradient-to-r from-[var(--accent-gold)] to-[var(--ink-primary)] will-change-transform"
            />
          </div>
        </div>

        {/* Reel viewport: touch-scrollable on mobile/reduced-motion, GSAP horizontal scrub on desktop */}
        <div
          ref={reelViewportRef}
          className="perspective-stage tablist-scroller mt-7 sm:mt-8 w-full overflow-x-auto snap-x snap-mandatory lg:snap-none"
        >
          <div
            ref={reelTrackRef}
            className="flex w-max items-stretch gap-5 px-5 pb-2 sm:gap-6 sm:px-8 lg:gap-7 lg:px-12 will-change-transform"
          >
            {reelSkills.map((item, idx) => {
              const video = item.videos[0]
              const indexLabel = String(idx + 1).padStart(2, '0')
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onOpenSkill(item)}
                  aria-label={`Xem chi tiết ${item.title} (${item.categoryLabel})`}
                  className="cinema-reel-card group relative flex w-[204px] sm:w-[224px] lg:w-[234px] shrink-0 snap-start flex-col text-left bg-[var(--bg-surface)] border border-[var(--line-subtle)] transition-colors duration-200 hover:border-[var(--line-strong)] focus-visible:border-[var(--ink-primary)] cursor-pointer will-change-transform"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  {/* 9:16 Vertical Poster Frame */}
                  <div className="relative aspect-[9/16] w-full overflow-hidden bg-[var(--bg-inset)]">
                    <img
                      src={video.posterUrl}
                      alt={item.title}
                      loading={idx < 5 ? 'eager' : 'lazy'}
                      decoding="async"
                      draggable={false}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                    />

                    {/* Subtle studio vignette */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141414]/90 via-transparent to-[#141414]/45"
                    />

                    {/* Top index & duration bar */}
                    <div className="absolute inset-x-3 top-3 flex items-center justify-between gap-2 text-[0.75rem] tabular-nums">
                      <span className="border border-[var(--accent-gold)]/45 bg-[#141414]/80 px-2 py-0.5 font-medium text-[var(--accent-gold)]">
                        {indexLabel}
                      </span>
                      <span className="border border-[var(--line-subtle)] bg-[#141414]/80 px-2 py-0.5 text-[var(--ink-primary)]/90">
                        {video.aspectRatio} · {formatDuration(video.durationSec)}
                      </span>
                    </div>

                    {/* Bottom play hint */}
                    <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-1.5 text-[0.75rem] font-medium text-[var(--ink-primary)]/90 opacity-85 transition-opacity duration-200 group-hover:opacity-100">
                        <span className="inline-flex h-6 w-6 items-center justify-center border border-[var(--line-strong)] bg-[#141414]/85 text-[var(--ink-primary)] transition-colors duration-200 group-hover:border-[var(--accent-gold)] group-hover:text-[var(--accent-gold)]">
                          <Play className="h-3 w-3 translate-x-[0.5px]" aria-hidden="true" />
                        </span>
                        <span>Xem demo</span>
                      </span>
                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-4 w-4 text-[var(--ink-muted)] transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[var(--accent-gold)]"
                      />
                    </div>
                  </div>

                  {/* Editorial Card Footer */}
                  <div className="flex flex-1 flex-col justify-between gap-1.5 border-t border-[var(--line-subtle)] p-3.5 sm:p-4">
                    <p className="text-[0.72rem] uppercase tracking-[0.08em] text-[var(--ink-muted)]">
                      {item.categoryLabel}
                    </p>
                    <h4 className="truncate text-[0.9375rem] font-semibold leading-snug text-[var(--ink-primary)] transition-colors duration-150 group-hover:text-[var(--accent-gold)]">
                      {item.title}
                    </h4>
                    <p className="text-[0.78rem] tabular-nums text-[var(--ink-muted)]">
                      {item.packageMeta.version} · {formatBytes(item.packageMeta.fileSizeBytes)} ·{' '}
                      {item.packageMeta.fileCount} tệp
                    </p>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
