import { useEffect, useRef } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink } from 'lucide-react'
import {
  PORTFOLIO_PROFILE,
  PORTFOLIO_PROJECTS,
  getPortfolioProjectBySlug,
} from '../data/portfolio'
import {
  EASE_EDITORIAL,
  ScrollTrigger,
  SplitText,
  attach3DCardTilt,
  gsap,
  useGSAP,
} from '../lib/gsap'

const SCRAMBLE_CHARS = '0123456789ABCDEF/+·-'

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const project = slug ? getPortfolioProjectBySlug(slug) : undefined
  const pageRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!project) return
    document.title = `${project.title} | Portfolio ${PORTFOLIO_PROFILE.name}`
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute('content', project.summary)
    }
  }, [project])

  useGSAP(
    (context) => {
      const root = pageRef.current
      if (!project || !root) return

      const mm = gsap.matchMedia()

      mm.add(
        '(prefers-reduced-motion: no-preference)',
        () => {
          let alive = true
          const cleanups: Array<() => void> = []
          const scrambledSet = new WeakSet<Element>()

          const decodeScramble = (elements: Element[], stagger = 0.055) => {
            if (elements.length === 0) return
            context.add(() => {
              elements.forEach((el, idx) => {
                if (scrambledSet.has(el)) return
                scrambledSet.add(el)
                const htmlEl = el as HTMLElement
                const targetText = htmlEl.dataset.scramble ?? htmlEl.textContent ?? ''
                if (!targetText) return

                gsap.to(htmlEl, {
                  duration: 0.62,
                  delay: idx * stagger,
                  ease: 'none',
                  scrambleText: {
                    text: targetText,
                    chars: SCRAMBLE_CHARS,
                    speed: 0.55,
                    revealDelay: 0.08,
                    tweenLength: false,
                  },
                })
              })
            })
          }

          const attachSplitReveal = (
            heading: HTMLElement | null,
            options: { isHero?: boolean } = {},
          ) => {
            if (!heading) return
            let hasRevealed = false

            const split = SplitText.create(heading, {
              type: 'lines',
              mask: 'lines',
              autoSplit: true,
              onSplit(self) {
                gsap.set(self.masks, {
                  paddingTop: '0.26em',
                  paddingBottom: '0.2em',
                  marginTop: '-0.26em',
                  marginBottom: '-0.2em',
                })

                if (hasRevealed) {
                  gsap.set(self.masks, { overflow: 'visible' })
                  return
                }

                if (options.isHero) {
                  return gsap.from(self.lines, {
                    yPercent: 112,
                    opacity: 0,
                    duration: 0.86,
                    stagger: 0.09,
                    ease: EASE_EDITORIAL,
                    clearProps: 'transform,opacity',
                    onComplete: () => {
                      hasRevealed = true
                      gsap.set(self.masks, { overflow: 'visible' })
                    },
                  })
                }

                return gsap.from(self.lines, {
                  yPercent: 112,
                  opacity: 0,
                  duration: 0.76,
                  stagger: 0.08,
                  ease: EASE_EDITORIAL,
                  clearProps: 'transform,opacity',
                  scrollTrigger: {
                    trigger: heading,
                    start: 'top 92%',
                    once: true,
                    onEnter: () => {
                      hasRevealed = true
                    },
                  },
                  onComplete: () => {
                    hasRevealed = true
                    gsap.set(self.masks, { overflow: 'visible' })
                  },
                })
              },
            })

            cleanups.push(() => split.revert())
          }

          // 1. Header & Overview
          attachSplitReveal(root.querySelector<HTMLElement>('[data-split-title]'), {
            isHero: true,
          })

          gsap.from('[data-detail-hero]', {
            y: 18,
            opacity: 0,
            duration: 0.7,
            delay: 0.14,
            stagger: 0.075,
            ease: EASE_EDITORIAL,
            clearProps: 'transform,opacity',
          })

          gsap.from('[data-detail-hairline]', {
            scaleX: 0,
            transformOrigin: 'left center',
            duration: 0.85,
            delay: 0.24,
            ease: EASE_EDITORIAL,
            clearProps: 'transform',
          })

          const heroMetrics = Array.from(
            root.querySelectorAll<HTMLElement>('[data-detail-metric]'),
          )
          if (heroMetrics.length > 0) {
            gsap.from(heroMetrics, {
              y: 22,
              opacity: 0,
              duration: 0.72,
              delay: 0.28,
              stagger: 0.08,
              ease: EASE_EDITORIAL,
              clearProps: 'transform,opacity',
            })
            const metricScrambles = heroMetrics.flatMap((el) =>
              Array.from(el.querySelectorAll('[data-scramble]')),
            )
            decodeScramble(metricScrambles, 0.07)
          }

          // 2. Architecture Flow Blueprint
          attachSplitReveal(root.querySelector<HTMLElement>('#arch-heading'))

          const archCards = Array.from(
            root.querySelectorAll<HTMLElement>('[data-arch-card]'),
          )
          archCards.forEach((card) => {
            cleanups.push(attach3DCardTilt(card, { maxTilt: 4.5, perspective: 1200 }))
          })

          if (archCards.length > 0) {
            gsap.set(archCards, { opacity: 0, y: 30 })
            ScrollTrigger.batch(archCards, {
              interval: 0.1,
              batchMax: 4,
              start: 'top 90%',
              once: true,
              onEnter: (batch) => {
                context.add(() => {
                  gsap.to(batch, {
                    opacity: 1,
                    y: 0,
                    duration: 0.74,
                    stagger: 0.09,
                    ease: EASE_EDITORIAL,
                    overwrite: 'auto',
                    clearProps: 'opacity',
                  })
                })
                const stages = batch.flatMap((card) =>
                  Array.from(card.querySelectorAll('[data-scramble]')),
                )
                decodeScramble(stages, 0.06)
              },
            })
          }

          // 3. Features, Technical Deep-Dive & Sidebar Spec Frame
          attachSplitReveal(root.querySelector<HTMLElement>('[data-features-heading]'))

          const featureCards = Array.from(
            root.querySelectorAll<HTMLElement>('[data-feature-card]'),
          )
          if (featureCards.length > 0) {
            gsap.set(featureCards, { opacity: 0, y: 24 })
            ScrollTrigger.batch(featureCards, {
              interval: 0.1,
              batchMax: 4,
              start: 'top 92%',
              once: true,
              onEnter: (batch) => {
                context.add(() => {
                  gsap.to(batch, {
                    opacity: 1,
                    y: 0,
                    duration: 0.7,
                    stagger: 0.08,
                    ease: EASE_EDITORIAL,
                    overwrite: 'auto',
                    clearProps: 'transform,opacity',
                  })
                })
              },
            })
          }

          attachSplitReveal(root.querySelector<HTMLElement>('[data-tech-heading]'))

          const techGroups = Array.from(
            root.querySelectorAll<HTMLElement>('[data-tech-group]'),
          )
          if (techGroups.length > 0) {
            gsap.set(techGroups, { opacity: 0, y: 24 })
            ScrollTrigger.batch(techGroups, {
              interval: 0.1,
              batchMax: 3,
              start: 'top 92%',
              once: true,
              onEnter: (batch) => {
                context.add(() => {
                  gsap.to(batch, {
                    opacity: 1,
                    y: 0,
                    duration: 0.72,
                    stagger: 0.1,
                    ease: EASE_EDITORIAL,
                    overwrite: 'auto',
                    clearProps: 'transform,opacity',
                  })
                })
              },
            })
          }

          const specFrame = root.querySelector<HTMLElement>('[data-spec-frame]')
          if (specFrame) {
            gsap.from(specFrame, {
              opacity: 0,
              y: 28,
              duration: 0.78,
              ease: EASE_EDITORIAL,
              clearProps: 'transform,opacity',
              scrollTrigger: {
                trigger: specFrame,
                start: 'top 90%',
                once: true,
                onEnter: () => {
                  decodeScramble(
                    Array.from(specFrame.querySelectorAll('[data-scramble]')),
                    0.06,
                  )
                },
              },
            })
          }

          // 4. Prev / Next Navigation
          const navSection = root.querySelector<HTMLElement>('[data-detail-nav]')
          if (navSection) {
            const navTl = gsap.timeline({
              scrollTrigger: {
                trigger: navSection,
                start: 'top 95%',
                once: true,
              },
            })

            navTl
              .from('[data-nav-hairline]', {
                scaleX: 0,
                transformOrigin: 'left center',
                duration: 0.78,
                ease: EASE_EDITORIAL,
                clearProps: 'transform',
              })
              .from(
                '[data-nav-item]',
                {
                  opacity: 0,
                  y: 12,
                  duration: 0.58,
                  stagger: 0.07,
                  ease: EASE_EDITORIAL,
                  clearProps: 'transform,opacity',
                },
                '-=0.45',
              )
          }

          if (typeof document !== 'undefined' && document.fonts?.ready) {
            document.fonts.ready.then(() => {
              if (alive) {
                ScrollTrigger.refresh()
              }
            })
          }

          return () => {
            alive = false
            cleanups.forEach((cleanup) => cleanup())
          }
        },
        pageRef,
      )

      // Desktop subtle frame parallax on blueprint and technical spec frames
      mm.add(
        '(prefers-reduced-motion: no-preference) and (min-width: 1024px)',
        () => {
          const parallaxFrames = Array.from(
            root.querySelectorAll<HTMLElement>('[data-frame-parallax]'),
          )
          parallaxFrames.forEach((frame) => {
            const amp = Number(frame.dataset.frameParallax ?? 16)
            gsap.fromTo(
              frame,
              { y: amp },
              {
                y: -amp,
                ease: 'none',
                scrollTrigger: {
                  trigger: frame,
                  start: 'top bottom',
                  end: 'bottom top',
                  scrub: 0.85,
                },
              },
            )
          })
        },
        pageRef,
      )
    },
    { scope: pageRef, dependencies: [project?.slug], revertOnUpdate: true },
  )

  if (!project) {
    return <Navigate to="/portfolio" replace />
  }

  const currentIdx = PORTFOLIO_PROJECTS.findIndex((p) => p.slug === project.slug)
  const prevProject =
    currentIdx > 0 ? PORTFOLIO_PROJECTS[currentIdx - 1] : PORTFOLIO_PROJECTS[PORTFOLIO_PROJECTS.length - 1]
  const nextProject =
    currentIdx < PORTFOLIO_PROJECTS.length - 1 ? PORTFOLIO_PROJECTS[currentIdx + 1] : PORTFOLIO_PROJECTS[0]

  return (
    <div ref={pageRef} className="bg-[var(--bg-canvas)] text-[var(--ink-body)]">
      {/* Header & Overview */}
      <section className="hero-stage pt-28 pb-14 sm:pt-36 sm:pb-16">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <nav
            data-detail-hero
            aria-label="Breadcrumb"
            className="mb-6 flex flex-wrap items-center gap-2 text-scale-sm text-[var(--ink-muted)]"
          >
            <Link to="/" className="transition-colors duration-150 hover:text-[var(--ink-primary)]">
              Trang chủ
            </Link>
            <span>/</span>
            <Link to="/portfolio" className="transition-colors duration-150 hover:text-[var(--ink-primary)]">
              Portfolio
            </Link>
            <span>/</span>
            <span className="text-[var(--ink-primary)]">{project.shortTitle}</span>
          </nav>

          <h1
            data-split-title
            className="font-semibold tracking-[-0.03em] text-[var(--ink-primary)] max-w-[24ch]"
            style={{ fontSize: 'clamp(2.1rem, 4.5vw, 3.6rem)', lineHeight: 1.08 }}
          >
            {project.title}
          </h1>

          <p data-detail-hero className="mt-4 text-scale-sm text-[var(--accent-gold)]">
            {project.role} · {project.period}
          </p>

          <p data-detail-hero className="mt-5 text-scale-body text-[var(--ink-body)] max-w-[65ch]">
            {project.lead}
          </p>

          {(project.liveUrl || (project.repositories && project.repositories.length > 0)) && (
            <div
              data-detail-hero
              className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-scale-sm"
            >
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[var(--ink-primary)] px-6 py-3 font-semibold text-[#141414] transition-opacity duration-150 hover:opacity-88"
                >
                  <span>Truy cập {project.liveUrl.replace(/^https?:\/\//, '')}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              )}

              {project.repositories?.map((repo) => (
                <a
                  key={repo.url}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-[var(--ink-primary)] underline underline-offset-4 transition-opacity duration-150 hover:opacity-75"
                >
                  <span>{repo.label}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ))}
            </div>
          )}

          {/* 4-column tabular KPI metrics */}
          <div className="relative mt-12 grid grid-cols-1 gap-6 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            <div
              aria-hidden="true"
              data-detail-hairline
              className="absolute inset-x-0 top-0 h-px bg-[var(--line-subtle)]"
            />
            {project.metrics.map((metric) => (
              <div key={metric.label} data-detail-metric className="space-y-1.5">
                <p className="text-scale-sm text-[var(--ink-muted)]">{metric.label}</p>
                <p
                  data-scramble={metric.value}
                  className="text-scale-heading font-semibold tabular-nums text-[var(--ink-primary)]"
                >
                  {metric.value}
                </p>
                <p className="text-scale-sm text-[var(--ink-body)]">{metric.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture Flow Blueprint */}
      <section
        aria-labelledby="arch-heading"
        className="border-t border-[var(--line-subtle)]"
      >
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2
              id="arch-heading"
              className="text-scale-heading font-semibold text-[var(--ink-primary)]"
            >
              Kiến trúc hệ thống
            </h2>
            <p className="text-scale-sm text-[var(--ink-muted)]">{project.category}</p>
          </div>

          <div data-frame-parallax="14" className="perspective-stage mt-8">
            <ol className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
              {project.architecture.map((layer) => (
                <li
                  key={layer.stage}
                  data-arch-card
                  data-gsap="true"
                  className="card-3d-tilt flex flex-col justify-between bg-[var(--bg-surface)] border border-[var(--line-subtle)] p-5 transition-colors duration-200 hover:border-[var(--line-strong)] sm:p-6 space-y-4"
                >
                  <div className="space-y-2">
                    <p
                      data-scramble={layer.stage}
                      className="text-scale-sm tabular-nums text-[var(--accent-gold)]"
                    >
                      {layer.stage}
                    </p>
                    <h3 className="text-scale-body font-semibold text-[var(--ink-primary)]">
                      {layer.title}
                    </h3>
                    <p className="text-scale-sm text-[var(--ink-body)]">{layer.note}</p>
                  </div>

                  <ul className="border-t border-[var(--line-subtle)] pt-3.5 space-y-1.5 font-mono text-scale-sm text-[var(--ink-primary)]">
                    {layer.components.map((comp) => (
                      <li key={comp}>{comp}</li>
                    ))}
                  </ul>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* Features, Technical Deep-Dive, Testing & Integrations */}
      <section className="border-t border-[var(--line-subtle)]">
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-12">
              <div>
                <h2
                  data-features-heading
                  className="text-scale-heading font-semibold text-[var(--ink-primary)]"
                >
                  Tính năng chính
                </h2>
                <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2">
                  {project.keyFeatures.map((feat) => (
                    <div
                      key={feat.title}
                      data-feature-card
                      className="border-t border-[var(--line-subtle)] pt-4 space-y-2"
                    >
                      <h3 className="text-scale-body font-semibold text-[var(--ink-primary)]">
                        {feat.title}
                      </h3>
                      <p className="text-scale-body text-[var(--ink-body)]">
                        {feat.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h2
                  data-tech-heading
                  className="text-scale-heading font-semibold text-[var(--ink-primary)]"
                >
                  Điểm nhấn kỹ thuật
                </h2>
                <div className="mt-6 space-y-8">
                  {project.technicalDetails.map((detail) => (
                    <div key={detail.label} data-tech-group className="space-y-3">
                      <h3 className="text-scale-body font-semibold text-[var(--ink-primary)]">
                        {detail.label}
                      </h3>
                      <ul className="space-y-2 text-scale-body text-[var(--ink-body)] list-disc pl-5 max-w-[65ch]">
                        {detail.points.map((pt) => (
                          <li key={pt}>{pt}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <aside className="lg:col-span-4 space-y-8">
              <div data-frame-parallax="18">
                <div
                  data-spec-frame
                  className="bg-[var(--bg-surface)] border border-[var(--line-subtle)] p-6 space-y-6"
                >
                  <div>
                    <h2 className="text-scale-body font-semibold text-[var(--ink-primary)]">
                      Công nghệ sử dụng
                    </h2>
                    <p className="mt-3 text-scale-sm text-[var(--ink-body)] leading-relaxed">
                      {project.technologies.join(' · ')}
                    </p>
                  </div>

                  {project.testing && (
                    <div className="border-t border-[var(--line-subtle)] pt-5 space-y-2">
                      <h2 className="text-scale-body font-semibold text-[var(--ink-primary)]">
                        Kiểm thử
                      </h2>
                      <p
                        data-scramble={project.testing.coverage}
                        className="text-scale-sm text-[var(--accent-gold)]"
                      >
                        {project.testing.coverage}
                      </p>
                      <p className="text-scale-sm text-[var(--ink-body)]">
                        {project.testing.description}
                      </p>
                      <p className="text-scale-sm text-[var(--ink-muted)]">
                        {project.testing.tools.join(' · ')}
                      </p>
                    </div>
                  )}

                  {project.recognition && (
                    <div className="border-t border-[var(--line-subtle)] pt-5 space-y-1.5">
                      <h2 className="text-scale-body font-semibold text-[var(--ink-primary)]">
                        Giải thưởng
                      </h2>
                      <p className="text-scale-sm text-[var(--accent-gold)]">
                        {project.recognition.level}
                      </p>
                      <p className="text-scale-sm text-[var(--ink-body)]">
                        {project.recognition.title} ({project.recognition.organizer})
                      </p>
                    </div>
                  )}

                  <div className="border-t border-[var(--line-subtle)] pt-5 space-y-3">
                    <h2 className="text-scale-body font-semibold text-[var(--ink-primary)]">
                      Tích hợp
                    </h2>
                    <dl className="space-y-3 text-scale-sm">
                      {project.integrations.map((intg) => (
                        <div key={intg.name}>
                          <dt className="font-medium text-[var(--ink-primary)]">{intg.name}</dt>
                          <dd className="text-[var(--ink-muted)]">{intg.purpose}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Prev / Next Project Navigation */}
      <section data-detail-nav className="relative">
        <div
          aria-hidden="true"
          data-nav-hairline
          className="h-px w-full bg-[var(--line-subtle)]"
        />
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-6 px-5 py-10 sm:px-8 lg:px-12 text-scale-sm">
          <Link
            data-nav-item
            to={`/portfolio/${prevProject.slug}`}
            className="inline-flex items-center gap-2 text-[var(--ink-body)] transition-colors duration-150 hover:text-[var(--ink-primary)]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{prevProject.shortTitle}</span>
          </Link>

          <Link
            data-nav-item
            to="/portfolio"
            className="text-[var(--ink-muted)] transition-colors duration-150 hover:text-[var(--ink-primary)]"
          >
            Danh sách dự án
          </Link>

          <Link
            data-nav-item
            to={`/portfolio/${nextProject.slug}`}
            className="inline-flex items-center gap-2 text-[var(--ink-body)] transition-colors duration-150 hover:text-[var(--ink-primary)]"
          >
            <span>{nextProject.shortTitle}</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  )
}
