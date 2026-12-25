import { useEffect } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink } from 'lucide-react'
import {
  PORTFOLIO_PROFILE,
  PORTFOLIO_PROJECTS,
  getPortfolioProjectBySlug,
} from '../data/portfolio'

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const project = slug ? getPortfolioProjectBySlug(slug) : undefined

  useEffect(() => {
    if (!project) return
    document.title = `${project.title} | Portfolio ${PORTFOLIO_PROFILE.name}`
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute('content', project.summary)
    }
  }, [project])

  if (!project) {
    return <Navigate to="/portfolio" replace />
  }

  const currentIdx = PORTFOLIO_PROJECTS.findIndex((p) => p.slug === project.slug)
  const prevProject =
    currentIdx > 0 ? PORTFOLIO_PROJECTS[currentIdx - 1] : PORTFOLIO_PROJECTS[PORTFOLIO_PROJECTS.length - 1]
  const nextProject =
    currentIdx < PORTFOLIO_PROJECTS.length - 1 ? PORTFOLIO_PROJECTS[currentIdx + 1] : PORTFOLIO_PROJECTS[0]

  return (
    <div className="bg-[var(--bg-canvas)] text-[var(--ink-body)]">
      {/* Header & Overview */}
      <section className="hero-stage pt-28 pb-14 sm:pt-36 sm:pb-16">
        <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
          <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-scale-sm text-[var(--ink-muted)]">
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
            className="font-semibold tracking-[-0.03em] text-[var(--ink-primary)] max-w-[24ch]"
            style={{ fontSize: 'clamp(2.1rem, 4.5vw, 3.6rem)', lineHeight: 1.08 }}
          >
            {project.title}
          </h1>

          <p className="mt-4 text-scale-sm text-[var(--accent-gold)]">
            {project.role} · {project.period}
          </p>

          <p className="mt-5 text-scale-body text-[var(--ink-body)] max-w-[65ch]">
            {project.lead}
          </p>

          {(project.liveUrl || (project.repositories && project.repositories.length > 0)) && (
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-scale-sm">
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
          <div className="mt-12 grid grid-cols-1 gap-6 border-t border-[var(--line-subtle)] pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="space-y-1.5">
                <p className="text-scale-sm text-[var(--ink-muted)]">{metric.label}</p>
                <p className="text-scale-heading font-semibold tabular-nums text-[var(--ink-primary)]">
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

          <ol className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
            {project.architecture.map((layer) => (
              <li
                key={layer.stage}
                className="flex flex-col justify-between bg-[var(--bg-surface)] border border-[var(--line-subtle)] p-5 sm:p-6 space-y-4"
              >
                <div className="space-y-2">
                  <p className="text-scale-sm tabular-nums text-[var(--accent-gold)]">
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
      </section>

      {/* Features, Technical Deep-Dive, Testing & Integrations */}
      <section className="border-t border-[var(--line-subtle)]">
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-8 space-y-12">
              <div>
                <h2 className="text-scale-heading font-semibold text-[var(--ink-primary)]">
                  Tính năng chính
                </h2>
                <div className="mt-6 grid grid-cols-1 gap-8 sm:grid-cols-2">
                  {project.keyFeatures.map((feat) => (
                    <div
                      key={feat.title}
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
                <h2 className="text-scale-heading font-semibold text-[var(--ink-primary)]">
                  Điểm nhấn kỹ thuật
                </h2>
                <div className="mt-6 space-y-8">
                  {project.technicalDetails.map((detail) => (
                    <div key={detail.label} className="space-y-3">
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
              <div className="bg-[var(--bg-surface)] border border-[var(--line-subtle)] p-6 space-y-6">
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
                    <p className="text-scale-sm text-[var(--accent-gold)]">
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
            </aside>
          </div>
        </div>
      </section>

      {/* Prev / Next Project Navigation */}
      <section className="border-t border-[var(--line-subtle)]">
        <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-6 px-5 py-10 sm:px-8 lg:px-12 text-scale-sm">
          <Link
            to={`/portfolio/${prevProject.slug}`}
            className="inline-flex items-center gap-2 text-[var(--ink-body)] transition-colors duration-150 hover:text-[var(--ink-primary)]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>{prevProject.shortTitle}</span>
          </Link>

          <Link
            to="/portfolio"
            className="text-[var(--ink-muted)] transition-colors duration-150 hover:text-[var(--ink-primary)]"
          >
            Danh sách dự án
          </Link>

          <Link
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
