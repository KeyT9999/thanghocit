import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowUpRight, Check, Copy, ExternalLink, Mail } from 'lucide-react'
import {
  CAPABILITY_GROUPS,
  PORTFOLIO_AWARDS,
  PORTFOLIO_CERTIFICATIONS,
  PORTFOLIO_EDUCATION,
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
  prefersReducedMotion,
  useGSAP,
} from '../lib/gsap'

const SCRAMBLE_CHARS = '0123456789ABCDEF/+·-'

export function PortfolioPage() {
  const [activeCapId, setActiveCapId] = useState(CAPABILITY_GROUPS[0].id)
  const [copiedEmail, setCopiedEmail] = useState(false)
  const pageRef = useRef<HTMLDivElement>(null)
  const capabilitiesPanelRef = useRef<HTMLDivElement>(null)
  const hasSwitchedTabRef = useRef(false)

  useEffect(() => {
    document.title = `Portfolio · ${PORTFOLIO_PROFILE.name} | ${PORTFOLIO_PROFILE.role}`
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute('content', PORTFOLIO_PROFILE.shortIntro)
    }
  }, [])

  useGSAP(
    (context) => {
      const root = pageRef.current
      if (!root) return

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
                  duration: 0.65,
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
                    yPercent: 115,
                    opacity: 0,
                    duration: 0.88,
                    stagger: 0.1,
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
                  duration: 0.78,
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

          // 1. Editorial Hero Opening
          attachSplitReveal(root.querySelector<HTMLElement>('[data-split-hero]'), {
            isHero: true,
          })

          gsap.from('[data-hero-reveal]', {
            y: 20,
            opacity: 0,
            duration: 0.72,
            delay: 0.16,
            stagger: 0.08,
            ease: EASE_EDITORIAL,
            clearProps: 'transform,opacity',
          })

          gsap.from('[data-hero-portrait]', {
            y: 28,
            opacity: 0,
            scale: 0.98,
            duration: 0.88,
            delay: 0.12,
            ease: EASE_EDITORIAL,
            clearProps: 'transform,opacity',
          })

          gsap.from('[data-hero-hairline]', {
            scaleX: 0,
            transformOrigin: 'left center',
            duration: 0.85,
            delay: 0.26,
            ease: EASE_EDITORIAL,
            clearProps: 'transform',
          })

          gsap.from('[data-hero-bio]', {
            y: 18,
            opacity: 0,
            duration: 0.72,
            delay: 0.32,
            stagger: 0.1,
            ease: EASE_EDITORIAL,
            clearProps: 'transform,opacity',
          })

          // 2. Selected Projects Section (top-to-bottom ScrollTrigger creation order)
          attachSplitReveal(root.querySelector<HTMLElement>('#projects-heading'))

          const projectsCountEl = root.querySelector<HTMLElement>('[data-projects-count]')
          if (projectsCountEl) {
            ScrollTrigger.create({
              trigger: projectsCountEl,
              start: 'top 92%',
              once: true,
              onEnter: () => decodeScramble([projectsCountEl], 0),
            })
          }

          const projectCards = Array.from(
            root.querySelectorAll<HTMLElement>('.project-showcase-card'),
          )
          projectCards.forEach((card) => {
            cleanups.push(attach3DCardTilt(card, { maxTilt: 3, perspective: 1500 }))
          })

          if (projectCards.length > 0) {
            gsap.set(projectCards, { opacity: 0, y: 32 })
            ScrollTrigger.batch(projectCards, {
              interval: 0.1,
              batchMax: 3,
              start: 'top 90%',
              once: true,
              onEnter: (batch) => {
                context.add(() => {
                  gsap.to(batch, {
                    opacity: 1,
                    y: 0,
                    duration: 0.78,
                    stagger: 0.1,
                    ease: EASE_EDITORIAL,
                    overwrite: 'auto',
                    clearProps: 'opacity',
                  })
                })
                const scrambles = batch.flatMap((card) =>
                  Array.from(card.querySelectorAll('[data-scramble]')),
                )
                decodeScramble(scrambles, 0.055)
              },
            })
          }

          // 3. Technical Capabilities Section
          attachSplitReveal(root.querySelector<HTMLElement>('#capabilities-heading'))

          const capReveals = Array.from(
            root.querySelectorAll<HTMLElement>('[data-capabilities-reveal]'),
          )
          if (capReveals.length > 0) {
            gsap.set(capReveals, { opacity: 0, y: 20 })
            ScrollTrigger.batch(capReveals, {
              interval: 0.1,
              batchMax: 6,
              start: 'top 92%',
              once: true,
              onEnter: (batch) => {
                context.add(() => {
                  gsap.to(batch, {
                    opacity: 1,
                    y: 0,
                    duration: 0.68,
                    stagger: 0.06,
                    ease: EASE_EDITORIAL,
                    overwrite: 'auto',
                    clearProps: 'transform,opacity',
                  })
                })
              },
            })
          }

          // 4. Education, Awards & Certifications Section
          attachSplitReveal(root.querySelector<HTMLElement>('#background-heading'))

          const bgCards = Array.from(
            root.querySelectorAll<HTMLElement>('[data-background-card]'),
          )
          if (bgCards.length > 0) {
            gsap.set(bgCards, { opacity: 0, y: 26 })
            ScrollTrigger.batch(bgCards, {
              interval: 0.1,
              batchMax: 4,
              start: 'top 92%',
              once: true,
              onEnter: (batch) => {
                context.add(() => {
                  gsap.to(batch, {
                    opacity: 1,
                    y: 0,
                    duration: 0.72,
                    stagger: 0.09,
                    ease: EASE_EDITORIAL,
                    overwrite: 'auto',
                    clearProps: 'transform,opacity',
                  })
                })
                const scrambles = batch.flatMap((el) =>
                  Array.from(el.querySelectorAll('[data-scramble]')),
                )
                decodeScramble(scrambles, 0.07)
              },
            })
          }

          // 5. Direct Contact Section
          attachSplitReveal(root.querySelector<HTMLElement>('#contact-heading'))

          const contactItems = Array.from(
            root.querySelectorAll<HTMLElement>('[data-contact-reveal]'),
          )
          if (contactItems.length > 0) {
            gsap.set(contactItems, { opacity: 0, y: 22 })
            ScrollTrigger.batch(contactItems, {
              interval: 0.1,
              batchMax: 4,
              start: 'top 94%',
              once: true,
              onEnter: (batch) => {
                context.add(() => {
                  gsap.to(batch, {
                    opacity: 1,
                    y: 0,
                    duration: 0.7,
                    stagger: 0.09,
                    ease: EASE_EDITORIAL,
                    overwrite: 'auto',
                    clearProps: 'transform,opacity',
                  })
                })
              },
            })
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

      mm.add(
        '(prefers-reduced-motion: no-preference) and (min-width: 1024px)',
        () => {
          const portraitParallax = root.querySelector<HTMLElement>(
            '[data-hero-portrait-parallax]',
          )
          const heroStage = root.querySelector<HTMLElement>('.hero-stage')
          if (portraitParallax && heroStage) {
            gsap.to(portraitParallax, {
              y: -24,
              ease: 'none',
              scrollTrigger: {
                trigger: heroStage,
                start: 'top top',
                end: 'bottom top',
                scrub: 0.8,
              },
            })
          }
        },
        pageRef,
      )
    },
    { scope: pageRef },
  )

  useGSAP(
    () => {
      if (!hasSwitchedTabRef.current || prefersReducedMotion()) return
      const panel = capabilitiesPanelRef.current
      if (!panel) return

      const heading = panel.querySelector('[data-cap-panel-title]')
      const items = panel.querySelectorAll('[data-cap-item]')

      if (heading) {
        gsap.fromTo(
          heading,
          { opacity: 0, y: 10 },
          {
            opacity: 1,
            y: 0,
            duration: 0.36,
            ease: EASE_EDITORIAL,
            overwrite: 'auto',
            clearProps: 'transform,opacity',
          },
        )
      }

      if (items.length > 0) {
        gsap.fromTo(
          items,
          { opacity: 0, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.44,
            stagger: 0.055,
            ease: EASE_EDITORIAL,
            overwrite: 'auto',
            clearProps: 'transform,opacity',
          },
        )
      }

      const rafId = window.requestAnimationFrame(() => {
        ScrollTrigger.refresh()
      })
      return () => window.cancelAnimationFrame(rafId)
    },
    { scope: capabilitiesPanelRef, dependencies: [activeCapId], revertOnUpdate: true },
  )

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PORTFOLIO_PROFILE.email).then(() => {
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 1800)
    })
  }

  const selectCapabilityGroup = (nextId: string, focusTab = false) => {
    if (nextId !== activeCapId) {
      hasSwitchedTabRef.current = true
      setActiveCapId(nextId)
    }
    if (focusTab) {
      window.requestAnimationFrame(() => {
        document.getElementById(`cap-tab-${nextId}`)?.focus()
      })
    }
  }

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      selectCapabilityGroup(
        CAPABILITY_GROUPS[(idx + 1) % CAPABILITY_GROUPS.length].id,
        true,
      )
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      selectCapabilityGroup(
        CAPABILITY_GROUPS[(idx - 1 + CAPABILITY_GROUPS.length) % CAPABILITY_GROUPS.length].id,
        true,
      )
    } else if (e.key === 'Home') {
      e.preventDefault()
      selectCapabilityGroup(CAPABILITY_GROUPS[0].id, true)
    } else if (e.key === 'End') {
      e.preventDefault()
      selectCapabilityGroup(CAPABILITY_GROUPS[CAPABILITY_GROUPS.length - 1].id, true)
    }
  }

  const activeGroup =
    CAPABILITY_GROUPS.find((g) => g.id === activeCapId) ?? CAPABILITY_GROUPS[0]

  return (
    <div ref={pageRef} className="bg-[var(--bg-canvas)] text-[var(--ink-body)]">
      {/* Editorial Portfolio Opening: bleeds to y = 0 behind borderless header */}
      <section className="hero-stage relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h1
                data-split-hero
                className="font-semibold tracking-[-0.035em] text-[var(--ink-primary)]"
                style={{ fontSize: 'clamp(2.75rem, 6.5vw, 5.25rem)', lineHeight: 1.04 }}
              >
                {PORTFOLIO_PROFILE.name}
              </h1>

              <p
                data-hero-reveal
                className="mt-5 text-scale-body text-[var(--ink-primary)] max-w-[54ch]"
              >
                {PORTFOLIO_PROFILE.role} · {PORTFOLIO_PROFILE.location}
              </p>

              <p
                data-hero-reveal
                className="mt-3 text-scale-body text-[var(--ink-body)] max-w-[60ch]"
              >
                {PORTFOLIO_PROFILE.shortIntro}
              </p>

              <div
                data-hero-reveal
                className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4"
              >
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 bg-[var(--ink-primary)] px-6 py-3 text-scale-sm font-semibold text-[#141414] transition-opacity duration-150 hover:opacity-88"
                >
                  <Mail className="h-4 w-4" />
                  <span>Liên hệ</span>
                </a>

                <a
                  href={PORTFOLIO_PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-scale-sm text-[var(--ink-primary)] underline underline-offset-4 transition-opacity duration-150 hover:opacity-75"
                >
                  <span>GitHub @{PORTFOLIO_PROFILE.handle}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <Link
                  to="/#skills"
                  className="inline-flex items-center gap-1.5 text-scale-sm text-[var(--ink-muted)] transition-colors duration-150 hover:text-[var(--ink-primary)]"
                >
                  <span>Kho AI Skill</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-4 flex justify-start lg:justify-end">
              <div data-hero-portrait-parallax className="relative w-56 sm:w-64 lg:w-72">
                <img
                  data-hero-portrait
                  src="/images/thang-portrait.png"
                  alt={`Chân dung ${PORTFOLIO_PROFILE.name}`}
                  width={1281}
                  height={1404}
                  fetchPriority="high"
                  decoding="sync"
                  style={{
                    maskImage: 'linear-gradient(to bottom, black 74%, transparent 100%)',
                    WebkitMaskImage: 'linear-gradient(to bottom, black 74%, transparent 100%)',
                  }}
                  className="h-64 sm:h-72 lg:h-80 w-full object-contain object-bottom"
                />
              </div>
            </div>
          </div>

          <div className="relative mt-14 pt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div
              aria-hidden="true"
              data-hero-hairline
              className="absolute inset-x-0 top-0 h-px bg-[var(--line-subtle)]"
            />
            <div data-hero-bio className="lg:col-span-7">
              <p className="text-scale-body text-[var(--ink-body)] max-w-[65ch]">
                {PORTFOLIO_PROFILE.bio}
              </p>
            </div>
            <div
              data-hero-bio
              className="lg:col-span-5 lg:border-l lg:border-[var(--line-subtle)] lg:pl-8"
            >
              <p className="text-scale-sm text-[var(--ink-muted)]">Công nghệ trọng tâm</p>
              <p className="mt-2.5 text-scale-body text-[var(--ink-primary)]">
                {PORTFOLIO_PROFILE.focusAreas.join(' · ')}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Selected Engineering Case Studies (5 Projects) */}
      <section
        id="projects"
        aria-labelledby="projects-heading"
        className="scroll-mt-16 border-t border-[var(--line-subtle)]"
      >
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2
              id="projects-heading"
              className="text-scale-heading font-semibold text-[var(--ink-primary)]"
            >
              Dự án tiêu biểu
            </h2>
            <p className="text-scale-sm tabular-nums text-[var(--ink-muted)]">
              <span
                data-projects-count
                data-scramble={`${PORTFOLIO_PROJECTS.length}`}
              >
                {PORTFOLIO_PROJECTS.length}
              </span>{' '}
              dự án đã xây dựng
            </p>
          </div>

          <div className="perspective-stage mt-10 space-y-6">
            {PORTFOLIO_PROJECTS.map((project) => (
              <article
                key={project.slug}
                data-gsap="true"
                className="project-showcase-card card-3d-tilt border border-[var(--line-subtle)] bg-[var(--bg-surface)]/55 p-6 transition-colors duration-200 hover:border-[var(--line-strong)] sm:p-8 lg:p-10"
              >
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-scale-sm text-[var(--ink-muted)]">
                      <span>{project.category}</span>
                      <span
                        data-scramble={project.period}
                        className="tabular-nums"
                      >
                        {project.period}
                      </span>
                    </div>

                    <h3 className="text-scale-heading font-semibold text-[var(--ink-primary)]">
                      <Link
                        to={`/portfolio/${project.slug}`}
                        className="transition-opacity duration-150 hover:opacity-80"
                      >
                        {project.title}
                      </Link>
                    </h3>

                    <p className="text-scale-sm text-[var(--accent-gold)]">
                      {project.role}
                    </p>

                    <p className="text-scale-body text-[var(--ink-body)] max-w-[65ch]">
                      {project.summary}
                    </p>

                    <p className="pt-1 text-scale-sm text-[var(--ink-muted)]">
                      {project.technologies.join(' · ')}
                    </p>

                    <div className="pt-3 flex flex-wrap items-center gap-x-6 gap-y-3 text-scale-sm">
                      <Link
                        to={`/portfolio/${project.slug}`}
                        className="inline-flex items-center gap-1.5 font-medium text-[var(--ink-primary)] underline underline-offset-4 transition-opacity duration-150 hover:opacity-75"
                      >
                        <span>Xem chi tiết dự án</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[var(--ink-body)] transition-colors duration-150 hover:text-[var(--ink-primary)]"
                        >
                          <span>{project.liveUrl.replace(/^https?:\/\//, '')}</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}

                      {project.repositories?.[0] && (
                        <a
                          href={project.repositories[0].url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-[var(--ink-muted)] transition-colors duration-150 hover:text-[var(--ink-primary)]"
                        >
                          <span>{project.repositories[0].label}</span>
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>
                  </div>

                  {/* 2x2 hairline metric table */}
                  <div className="lg:col-span-5 grid grid-cols-2 gap-x-6 gap-y-6 self-start bg-[var(--bg-inset)]/70 border border-[var(--line-subtle)] p-5 sm:p-6">
                    {project.metrics.map((metric) => (
                      <div key={metric.label} className="space-y-1">
                        <p className="text-scale-sm text-[var(--ink-muted)]">
                          {metric.label}
                        </p>
                        <p
                          data-scramble={metric.value}
                          className="text-scale-heading font-semibold tabular-nums text-[var(--ink-primary)]"
                        >
                          {metric.value}
                        </p>
                        <p className="text-scale-sm text-[var(--ink-body)]">
                          {metric.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Capabilities (Accessible Tablist) */}
      <section
        id="capabilities"
        aria-labelledby="capabilities-heading"
        className="scroll-mt-16 border-t border-[var(--line-subtle)]"
      >
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <h2
              id="capabilities-heading"
              className="text-scale-heading font-semibold text-[var(--ink-primary)]"
            >
              Kỹ năng kỹ thuật
            </h2>
            <p className="text-scale-sm text-[var(--ink-muted)]">
              Chọn nhóm kỹ năng để xem dự án áp dụng
            </p>
          </div>

          <div
            data-capabilities-reveal
            role="tablist"
            aria-label="Nhóm năng lực kỹ thuật"
            className="tablist-scroller mt-8 flex items-center gap-6 overflow-x-auto border-b border-[var(--line-subtle)]"
          >
            {CAPABILITY_GROUPS.map((group, idx) => {
              const selected = group.id === activeCapId
              return (
                <button
                  key={group.id}
                  id={`cap-tab-${group.id}`}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => selectCapabilityGroup(group.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className="editorial-tab flex-none pb-3 text-scale-sm font-medium whitespace-nowrap cursor-pointer"
                >
                  {group.label}
                </button>
              )
            })}
          </div>

          <div
            ref={capabilitiesPanelRef}
            role="tabpanel"
            aria-labelledby={`cap-tab-${activeGroup.id}`}
            tabIndex={0}
            className="pt-8"
          >
            <h3
              data-capabilities-reveal
              data-cap-panel-title
              className="text-scale-body font-semibold text-[var(--ink-primary)]"
            >
              {activeGroup.title}
            </h3>

            <div className="mt-6 grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2">
              {activeGroup.items.map((item) => (
                <div
                  key={item.name}
                  data-capabilities-reveal
                  data-cap-item
                  className="border-t border-[var(--line-subtle)] pt-5 space-y-2.5"
                >
                  <h4 className="text-scale-body font-semibold text-[var(--ink-primary)]">
                    {item.name}
                  </h4>
                  <p className="text-scale-body text-[var(--ink-body)] max-w-[60ch]">
                    {item.note}
                  </p>
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-scale-sm text-[var(--ink-muted)]">
                    <span>Dùng trong:</span>
                    {item.projectSlugs.map((slug) => {
                      const proj = getPortfolioProjectBySlug(slug)
                      if (!proj) return null
                      return (
                        <Link
                          key={slug}
                          to={`/portfolio/${slug}`}
                          className="text-[var(--ink-primary)] underline underline-offset-4 transition-opacity duration-150 hover:opacity-75"
                        >
                          {proj.shortTitle}
                        </Link>
                      )
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Education, Awards & Certifications */}
      <section
        id="background"
        aria-labelledby="background-heading"
        className="scroll-mt-16 border-t border-[var(--line-subtle)]"
      >
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
          <h2
            id="background-heading"
            className="text-scale-heading font-semibold text-[var(--ink-primary)]"
          >
            Học vấn & thành tích
          </h2>

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Education */}
            <div
              data-background-card
              className="lg:col-span-6 space-y-4 border-t border-[var(--line-subtle)] pt-6"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 text-scale-sm text-[var(--ink-muted)]">
                <span>Học vấn</span>
                <span
                  data-scramble={PORTFOLIO_EDUCATION.period}
                  className="tabular-nums"
                >
                  {PORTFOLIO_EDUCATION.period}
                </span>
              </div>
              <h3 className="text-scale-body font-semibold text-[var(--ink-primary)]">
                {PORTFOLIO_EDUCATION.institution}
              </h3>
              <p className="text-scale-sm text-[var(--accent-gold)]">
                {PORTFOLIO_EDUCATION.major} · {PORTFOLIO_EDUCATION.status}
              </p>
              <p className="text-scale-body text-[var(--ink-body)] max-w-[62ch]">
                {PORTFOLIO_EDUCATION.description}
              </p>
            </div>

            {/* Awards & Certifications */}
            <div
              data-background-card
              className="lg:col-span-6 space-y-8 border-t border-[var(--line-subtle)] pt-6"
            >
              {PORTFOLIO_AWARDS.map((award) => (
                <div key={award.title} className="space-y-2.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-scale-sm text-[var(--ink-muted)]">
                    <span>Giải thưởng</span>
                    <span
                      data-scramble={award.year}
                      className="tabular-nums"
                    >
                      {award.year}
                    </span>
                  </div>
                  <h3 className="text-scale-body font-semibold text-[var(--ink-primary)]">
                    {award.title}
                  </h3>
                  <p className="text-scale-body text-[var(--ink-body)]">
                    {award.summary}
                  </p>
                  <Link
                    to={`/portfolio/${award.projectSlug}`}
                    className="inline-flex items-center gap-1 text-scale-sm text-[var(--ink-primary)] underline underline-offset-4 transition-opacity duration-150 hover:opacity-75"
                  >
                    <span>Xem dự án đạt giải</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ))}

              <div className="border-t border-[var(--line-subtle)] pt-6 space-y-3">
                <p className="text-scale-sm text-[var(--ink-muted)]">Chứng chỉ</p>
                <ul className="space-y-3">
                  {PORTFOLIO_CERTIFICATIONS.map((cert) => (
                    <li
                      key={cert.title}
                      className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1"
                    >
                      <span className="text-scale-body text-[var(--ink-primary)]">
                        {cert.title}
                      </span>
                      <span className="text-scale-sm tabular-nums text-[var(--ink-muted)]">
                        {cert.category} ·{' '}
                        <span data-scramble={cert.year}>{cert.year}</span>
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Direct Contact */}
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="scroll-mt-16 border-t border-[var(--line-subtle)] bg-[var(--bg-surface)]"
      >
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8 space-y-4">
              <h2
                id="contact-heading"
                className="text-scale-heading font-semibold text-[var(--ink-primary)]"
              >
                Liên hệ & hợp tác
              </h2>
              <p
                data-contact-reveal
                className="text-scale-body text-[var(--ink-body)] max-w-[60ch]"
              >
                {PORTFOLIO_PROFILE.contactPitch}
              </p>

              <div
                data-contact-reveal
                className="pt-3 flex flex-wrap items-center gap-x-6 gap-y-4"
              >
                <a
                  href={`mailto:${PORTFOLIO_PROFILE.email}`}
                  className="inline-flex items-center gap-2 bg-[var(--ink-primary)] px-6 py-3 text-scale-sm font-semibold text-[#141414] transition-opacity duration-150 hover:opacity-88"
                >
                  <Mail className="h-4 w-4" />
                  <span>{PORTFOLIO_PROFILE.email}</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 text-scale-sm text-[var(--ink-primary)] underline underline-offset-4 transition-opacity duration-150 hover:opacity-75 cursor-pointer"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>Đã sao chép email</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4" />
                      <span>Sao chép email</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            <div
              data-contact-reveal
              className="lg:col-span-4 lg:text-right space-y-2 text-scale-sm text-[var(--ink-muted)]"
            >
              <p className="text-[var(--ink-primary)]">{PORTFOLIO_PROFILE.location}</p>
              <div className="flex flex-wrap lg:justify-end gap-x-5 gap-y-2 pt-1">
                <a
                  href={PORTFOLIO_PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--ink-body)] transition-colors duration-150 hover:text-[var(--ink-primary)]"
                >
                  GitHub @{PORTFOLIO_PROFILE.handle}
                </a>
                <a
                  href={PORTFOLIO_PROFILE.tiktokUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--ink-body)] transition-colors duration-150 hover:text-[var(--ink-primary)]"
                >
                  TikTok {PORTFOLIO_PROFILE.tiktokHandle}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
