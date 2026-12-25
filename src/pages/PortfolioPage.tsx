import { useEffect, useState } from 'react'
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

export function PortfolioPage() {
  const [activeCapId, setActiveCapId] = useState(CAPABILITY_GROUPS[0].id)
  const [copiedEmail, setCopiedEmail] = useState(false)

  useEffect(() => {
    document.title = `Portfolio · ${PORTFOLIO_PROFILE.name} | ${PORTFOLIO_PROFILE.role}`
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute('content', PORTFOLIO_PROFILE.shortIntro)
    }
  }, [])

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(PORTFOLIO_PROFILE.email).then(() => {
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 1800)
    })
  }

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      setActiveCapId(CAPABILITY_GROUPS[(idx + 1) % CAPABILITY_GROUPS.length].id)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      setActiveCapId(
        CAPABILITY_GROUPS[(idx - 1 + CAPABILITY_GROUPS.length) % CAPABILITY_GROUPS.length].id,
      )
    } else if (e.key === 'Home') {
      e.preventDefault()
      setActiveCapId(CAPABILITY_GROUPS[0].id)
    } else if (e.key === 'End') {
      e.preventDefault()
      setActiveCapId(CAPABILITY_GROUPS[CAPABILITY_GROUPS.length - 1].id)
    }
  }

  const activeGroup =
    CAPABILITY_GROUPS.find((g) => g.id === activeCapId) ?? CAPABILITY_GROUPS[0]

  return (
    <div className="bg-[var(--bg-canvas)] text-[var(--ink-body)]">
      {/* Editorial Portfolio Opening: bleeds to y = 0 behind borderless header */}
      <section className="hero-stage relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <h1
                className="font-semibold tracking-[-0.035em] text-[var(--ink-primary)]"
                style={{ fontSize: 'clamp(2.75rem, 6.5vw, 5.25rem)', lineHeight: 0.98 }}
              >
                {PORTFOLIO_PROFILE.name}
              </h1>

              <p className="mt-5 text-scale-body text-[var(--ink-primary)] max-w-[54ch]">
                {PORTFOLIO_PROFILE.role} · {PORTFOLIO_PROFILE.location}
              </p>

              <p className="mt-3 text-scale-body text-[var(--ink-body)] max-w-[60ch]">
                {PORTFOLIO_PROFILE.shortIntro}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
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
              <div className="relative w-56 sm:w-64 lg:w-72">
                <img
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

          <div className="mt-14 border-t border-[var(--line-subtle)] pt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-scale-body text-[var(--ink-body)] max-w-[65ch]">
                {PORTFOLIO_PROFILE.bio}
              </p>
            </div>
            <div className="lg:col-span-5 lg:border-l lg:border-[var(--line-subtle)] lg:pl-8">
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
              {PORTFOLIO_PROJECTS.length} dự án đã xây dựng
            </p>
          </div>

          <div className="mt-10 divide-y divide-[var(--line-subtle)] border-t border-[var(--line-subtle)]">
            {PORTFOLIO_PROJECTS.map((project) => (
              <article key={project.slug} className="py-10 sm:py-12">
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 text-scale-sm text-[var(--ink-muted)]">
                      <span>{project.category}</span>
                      <span className="tabular-nums">{project.period}</span>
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
                  <div className="lg:col-span-5 grid grid-cols-2 gap-x-6 gap-y-6 self-start bg-[var(--bg-surface)] border border-[var(--line-subtle)] p-5 sm:p-6">
                    {project.metrics.map((metric) => (
                      <div key={metric.label} className="space-y-1">
                        <p className="text-scale-sm text-[var(--ink-muted)]">
                          {metric.label}
                        </p>
                        <p className="text-scale-heading font-semibold tabular-nums text-[var(--ink-primary)]">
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
                  onClick={() => setActiveCapId(group.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  className="editorial-tab flex-none pb-3 text-scale-sm font-medium whitespace-nowrap cursor-pointer"
                >
                  {group.label}
                </button>
              )
            })}
          </div>

          <div
            role="tabpanel"
            aria-labelledby={`cap-tab-${activeGroup.id}`}
            tabIndex={0}
            className="pt-8"
          >
            <h3 className="text-scale-body font-semibold text-[var(--ink-primary)]">
              {activeGroup.title}
            </h3>

            <div className="mt-6 grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2">
              {activeGroup.items.map((item) => (
                <div
                  key={item.name}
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
            <div className="lg:col-span-6 space-y-4 border-t border-[var(--line-subtle)] pt-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 text-scale-sm text-[var(--ink-muted)]">
                <span>Học vấn</span>
                <span className="tabular-nums">{PORTFOLIO_EDUCATION.period}</span>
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
            <div className="lg:col-span-6 space-y-8 border-t border-[var(--line-subtle)] pt-6">
              {PORTFOLIO_AWARDS.map((award) => (
                <div key={award.title} className="space-y-2.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-scale-sm text-[var(--ink-muted)]">
                    <span>Giải thưởng</span>
                    <span className="tabular-nums">{award.year}</span>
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
                        {cert.category} · {cert.year}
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
              <p className="text-scale-body text-[var(--ink-body)] max-w-[60ch]">
                {PORTFOLIO_PROFILE.contactPitch}
              </p>

              <div className="pt-3 flex flex-wrap items-center gap-x-6 gap-y-4">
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

            <div className="lg:col-span-4 lg:text-right space-y-2 text-scale-sm text-[var(--ink-muted)]">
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
