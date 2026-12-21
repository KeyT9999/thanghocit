import { useEffect, useRef, useState, type RefObject } from 'react'
import { ArrowUpRight, Bookmark, Download, Search, X } from 'lucide-react'
import type { AgentId, CategoryId, Skill } from '../types/skill'
import { AGENT_META, CATEGORY_OPTIONS } from '../data/skills'
import { formatBytes, formatDuration } from '../utils/format'
import { VideoStage } from './VideoStage'

interface SkillCatalogProps {
  skills: Skill[]
  totalCount: number
  searchQuery: string
  onSearchChange: (value: string) => void
  selectedCategory: CategoryId
  onCategoryChange: (cat: CategoryId) => void
  selectedAgent: AgentId | 'all'
  onAgentChange: (agent: AgentId | 'all') => void
  showSavedOnly: boolean
  onToggleSavedOnly: () => void
  savedSlugs: Set<string>
  onToggleSaveSlug: (slug: string) => void
  onOpenSkill: (skill: Skill) => void
  searchInputRef: RefObject<HTMLInputElement | null>
}

export function SkillCatalog({
  skills,
  totalCount,
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedAgent,
  onAgentChange,
  showSavedOnly,
  onToggleSavedOnly,
  savedSlugs,
  onToggleSaveSlug,
  onOpenSkill,
  searchInputRef,
}: SkillCatalogProps) {
  const [activePreviewId, setActivePreviewId] = useState<string | null>(null)
  const sectionRef = useRef<HTMLElement | null>(null)
  const [sectionVisible, setSectionVisible] = useState(false)

  useEffect(() => {
    const el = sectionRef.current
    if (!el || typeof IntersectionObserver === 'undefined') {
      setSectionVisible(true)
      return
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setSectionVisible(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setSectionVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.08 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      const next = CATEGORY_OPTIONS[(idx + 1) % CATEGORY_OPTIONS.length]
      onCategoryChange(next.id)
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      const prev =
        CATEGORY_OPTIONS[(idx - 1 + CATEGORY_OPTIONS.length) % CATEGORY_OPTIONS.length]
      onCategoryChange(prev.id)
    } else if (e.key === 'Home') {
      e.preventDefault()
      onCategoryChange(CATEGORY_OPTIONS[0].id)
    } else if (e.key === 'End') {
      e.preventDefault()
      onCategoryChange(CATEGORY_OPTIONS[CATEGORY_OPTIONS.length - 1].id)
    }
  }

  // Dedicated cinema-stage layout when the catalog starts with its flagship first real skill
  if (totalCount === 1 && skills.length === 1) {
    const skill = skills[0]
    const leadVideo = skill.videos[0]
    const isSaved = savedSlugs.has(skill.slug)
    const agentNames = skill.compatibleAgents.map((id) => AGENT_META[id].label).join(', ')

    return (
      <section
        ref={sectionRef}
        id="skills"
        aria-labelledby="catalog-heading"
        className="scroll-mt-16 border-t border-[var(--line-subtle)]"
      >
        <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
          <div
            className={`reveal-item ${sectionVisible ? 'is-visible' : ''} mb-10 flex flex-wrap items-baseline justify-between gap-4`}
          >
            <h2
              id="catalog-heading"
              className="text-scale-heading font-semibold text-[var(--ink-primary)]"
            >
              Kho AI Skill
            </h2>
            <p className="text-scale-sm tabular-nums text-[var(--ink-muted)]">
              {skill.categoryLabel} · {skill.packageMeta.version} ·{' '}
              {formatBytes(skill.packageMeta.fileSizeBytes)} · {formatDuration(leadVideo.durationSec)}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 items-start">
            {/* Full playable video output player with native sound & seek controls */}
            <div
              style={{ transitionDelay: '90ms' }}
              className={`reveal-item ${sectionVisible ? 'is-visible' : ''} lg:col-span-6`}
            >
              <VideoStage video={leadVideo} mode="detail" />
              <p className="mt-3 text-scale-sm text-[var(--ink-muted)]">
                {leadVideo.title}
              </p>
            </div>

            {/* Skill specs, prompt, direct .zip download & full package inspector */}
            <div
              style={{ transitionDelay: '180ms' }}
              className={`reveal-item ${sectionVisible ? 'is-visible' : ''} lg:col-span-6 flex flex-col gap-6`}
            >
              <div>
                <h3 className="text-scale-heading font-semibold text-[var(--ink-primary)]">
                  {skill.title}
                </h3>
                <p className="mt-4 text-scale-body text-[var(--ink-body)] max-w-[62ch]">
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
                  <span className="text-[var(--ink-muted)]">Đóng gói</span>
                  <span className="text-right tabular-nums text-[var(--ink-primary)]">
                    {skill.packageMeta.zipFilename} ({skill.packageMeta.fileCount} tệp ·{' '}
                    {formatBytes(skill.packageMeta.fileSizeBytes)})
                  </span>
                </div>
              </div>

              <div className="border-l-2 border-[var(--line-strong)] pl-4">
                <p className="text-scale-sm text-[var(--ink-muted)]">Prompt mẫu tạo video này</p>
                <p className="mt-1.5 text-scale-sm text-[var(--ink-body)]">
                  “{leadVideo.promptUsed}”
                </p>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-5">
                <a
                  href={skill.packageMeta.zipUrl}
                  download={skill.packageMeta.zipFilename}
                  className="inline-flex items-center gap-2 bg-[var(--ink-primary)] px-6 py-3.5 text-scale-sm font-semibold text-[#141414] transition-opacity duration-150 hover:opacity-88"
                >
                  <Download className="h-4 w-4 shrink-0" />
                  <span>Tải gói Skill (.zip)</span>
                </a>

                <button
                  type="button"
                  onClick={() => onOpenSkill(skill)}
                  className="inline-flex items-center gap-1.5 text-scale-sm font-medium text-[var(--ink-primary)] underline underline-offset-4 transition-opacity duration-150 hover:opacity-75 cursor-pointer"
                >
                  <span>Xem {skill.packageMeta.fileCount} tệp & SKILL.md</span>
                  <ArrowUpRight className="h-4 w-4" />
                </button>

                <button
                  type="button"
                  onClick={() => onToggleSaveSlug(skill.slug)}
                  aria-pressed={isSaved}
                  aria-label={isSaved ? 'Bỏ lưu skill này' : 'Lưu skill để dùng sau'}
                  className={`inline-flex items-center gap-1.5 text-scale-sm transition-colors duration-150 cursor-pointer ${
                    isSaved
                      ? 'text-[var(--ink-primary)]'
                      : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  <Bookmark className="h-4 w-4" fill={isSaved ? 'currentColor' : 'none'} />
                  <span>{isSaved ? 'Đã lưu' : 'Lưu'}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    )
  }

  const showCategoryTabs = totalCount > 2

  return (
    <section
      ref={sectionRef}
      id="skills"
      aria-labelledby="catalog-heading"
      className="scroll-mt-16 border-t border-[var(--line-subtle)]"
    >
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div
          className={`reveal-item ${sectionVisible ? 'is-visible' : ''} flex flex-wrap items-baseline justify-between gap-4`}
        >
          <h2
            id="catalog-heading"
            className="text-scale-heading font-semibold text-[var(--ink-primary)]"
          >
            Kho AI Skill
          </h2>
          <p className="text-scale-sm tabular-nums text-[var(--ink-muted)]">
            {skills.length} / {totalCount} skill sẵn sàng tải .zip
          </p>
        </div>

        {/* Clean non-button filter bar: search + native select + dynamic category tabs */}
        <div className="mt-8 flex flex-col gap-5 border-b border-[var(--line-subtle)] pb-5">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div className="relative w-full md:max-w-md">
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]"
              />
              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Tìm theo tên skill, video output hoặc công cụ..."
                aria-label="Tìm kiếm AI Skill"
                className="w-full bg-[var(--bg-surface)] border border-[var(--line-subtle)] py-2.5 pl-10 pr-10 text-scale-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)] transition-colors duration-150 focus:border-[var(--line-strong)] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => onSearchChange('')}
                  aria-label="Xóa từ khóa tìm kiếm"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[var(--ink-muted)] transition-colors duration-150 hover:text-[var(--ink-primary)] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <label className="flex items-center gap-2.5 text-scale-sm text-[var(--ink-muted)]">
                <span>AI Agent</span>
                <select
                  value={selectedAgent}
                  onChange={(e) => onAgentChange(e.target.value as AgentId | 'all')}
                  aria-label="Lọc theo AI Agent tương thích"
                  className="bg-[var(--bg-surface)] border border-[var(--line-subtle)] px-3 py-2 text-scale-sm text-[var(--ink-primary)] transition-colors duration-150 focus:border-[var(--line-strong)] focus:outline-none cursor-pointer"
                >
                  <option value="all">Tất cả công cụ</option>
                  {(Object.keys(AGENT_META) as AgentId[]).map((agentId) => (
                    <option key={agentId} value={agentId}>
                      {AGENT_META[agentId].label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="inline-flex items-center gap-2 text-scale-sm text-[var(--ink-body)] cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={showSavedOnly}
                  onChange={onToggleSavedOnly}
                  className="h-4 w-4 accent-[#EAE0CC] cursor-pointer"
                />
                <span>Chỉ xem đã lưu</span>
              </label>
            </div>
          </div>

          {showCategoryTabs && (
            <div
              role="tablist"
              aria-label="Danh mục AI Skill"
              className="tablist-scroller flex items-center gap-6 overflow-x-auto"
            >
              {CATEGORY_OPTIONS.map((cat, idx) => {
                const selected = selectedCategory === cat.id
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => onCategoryChange(cat.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    className="editorial-tab flex-none pb-2.5 text-scale-sm font-medium whitespace-nowrap cursor-pointer"
                  >
                    {cat.label}
                  </button>
                )
              })}
            </div>
          )}
        </div>

        {/* Skill Showcase Grid */}
        {skills.length === 0 ? (
          <div className="py-20 text-center">
            <p className="text-scale-body text-[var(--ink-body)]">
              Không tìm thấy skill phù hợp với bộ lọc hiện tại.
            </p>
            <button
              type="button"
              onClick={() => {
                onSearchChange('')
                onCategoryChange('all')
                onAgentChange('all')
                if (showSavedOnly) onToggleSavedOnly()
              }}
              className="mt-5 inline-flex items-center border border-[var(--line-strong)] px-5 py-2.5 text-scale-sm text-[var(--ink-primary)] transition-colors duration-150 hover:bg-[var(--ink-primary)] hover:text-[#141414] cursor-pointer"
            >
              Đặt lại bộ lọc
            </button>
          </div>
        ) : (
          <div
            className={`mt-10 grid grid-cols-1 gap-x-7 gap-y-12 md:grid-cols-2 ${
              totalCount >= 3 ? 'lg:grid-cols-3' : ''
            }`}
          >
            {skills.map((skill, idx) => {
              const video = skill.videos[0]
              const isSaved = savedSlugs.has(skill.slug)
              const agentsText = skill.compatibleAgents
                .map((id) => AGENT_META[id].label)
                .join(', ')

              return (
                <article
                  key={skill.id}
                  style={{ transitionDelay: `${Math.min(idx * 90, 270)}ms` }}
                  className={`reveal-item ${sectionVisible ? 'is-visible' : ''} group flex flex-col justify-between border-b border-[var(--line-subtle)] pb-8`}
                >
                  <div>
                    <div
                      onClick={() => onOpenSkill(skill)}
                      className="cursor-pointer"
                    >
                      <VideoStage
                        video={video}
                        mode="card"
                        isActivePreview={activePreviewId === skill.id}
                        onActivatePreview={() => setActivePreviewId(skill.id)}
                        onDeactivatePreview={() =>
                          setActivePreviewId((cur) => (cur === skill.id ? null : cur))
                        }
                      />
                    </div>

                    <div className="mt-5 flex items-baseline justify-between gap-4">
                      <p className="text-scale-sm text-[var(--ink-muted)]">
                        {skill.categoryLabel}
                      </p>
                      <p className="text-scale-sm tabular-nums text-[var(--ink-muted)]">
                        {skill.packageMeta.version} · {formatBytes(skill.packageMeta.fileSizeBytes)} ·{' '}
                        {skill.packageMeta.fileCount} tệp
                      </p>
                    </div>

                    <h3 className="mt-2 text-scale-body font-semibold text-[var(--ink-primary)]">
                      <a
                        href={`/skills/${skill.slug}/`}
                        onClick={(e) => {
                          if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                            e.preventDefault()
                            onOpenSkill(skill)
                          }
                        }}
                        className="text-left transition-opacity duration-150 hover:opacity-80"
                      >
                        {skill.title}
                      </a>
                    </h3>

                    <p className="mt-2 text-scale-body text-[var(--ink-body)] max-w-[60ch]">
                      {skill.tagline}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-[var(--line-subtle)]/70">
                    <p className="text-scale-sm text-[var(--ink-muted)]">{agentsText}</p>

                    <div className="flex items-center gap-4">
                      <a
                        href={`/skills/${skill.slug}/`}
                        onClick={(e) => {
                          if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey && e.button === 0) {
                            e.preventDefault()
                            onOpenSkill(skill)
                          }
                        }}
                        className="inline-flex items-center gap-1 text-scale-sm text-[var(--ink-body)] transition-colors duration-150 hover:text-[var(--ink-primary)]"
                      >
                        <span>Chi tiết</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>

                      <button
                        type="button"
                        onClick={() => onToggleSaveSlug(skill.slug)}
                        aria-label={isSaved ? 'Bỏ lưu skill này' : 'Lưu skill để dùng sau'}
                        aria-pressed={isSaved}
                        className={`inline-flex items-center gap-1.5 text-scale-sm transition-colors duration-150 cursor-pointer ${
                          isSaved
                            ? 'text-[var(--ink-primary)]'
                            : 'text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                        }`}
                      >
                        <Bookmark
                          className="h-4 w-4"
                          fill={isSaved ? 'currentColor' : 'none'}
                        />
                        <span className="sr-only sm:not-sr-only">
                          {isSaved ? 'Đã lưu' : 'Lưu'}
                        </span>
                      </button>

                      <a
                        href={skill.packageMeta.zipUrl}
                        download={skill.packageMeta.zipFilename}
                        className="inline-flex items-center gap-1.5 text-scale-sm font-medium text-[var(--ink-primary)] underline underline-offset-4 transition-opacity duration-150 hover:opacity-75"
                      >
                        <Download className="h-4 w-4" />
                        Tải .zip
                      </a>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
