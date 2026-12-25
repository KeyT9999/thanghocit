import { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { SKILLS } from '../data/skills'
import type { AgentId, CategoryId, Skill } from '../types/skill'
import { Hero } from '../components/Hero'
import { FeaturedSpotlight } from '../components/FeaturedSpotlight'
import { SkillCatalog } from '../components/SkillCatalog'
import { SkillDetailDialog } from '../components/SkillDetailDialog'

const StudioArtifact3D = lazy(() =>
  import('../components/StudioArtifact3D').then((m) => ({
    default: m.StudioArtifact3D,
  })),
)

function StudioArtifact3DFallback() {
  return (
    <section
      aria-label="Đang tải mô hình kiến trúc AI Skill 3D"
      className="border-t border-[var(--line-subtle)] bg-[var(--bg-canvas)]"
    >
      <div className="mx-auto flex min-h-[680px] max-w-[1400px] flex-col justify-center px-5 py-16 sm:px-8 lg:h-[100svh] lg:px-12">
        <div className="mb-6 flex items-end justify-between border-b border-[var(--line-subtle)] pb-5">
          <div className="space-y-2">
            <div className="h-3 w-44 bg-[rgba(212,163,89,0.22)]" />
            <div className="h-7 w-72 sm:w-96 bg-[rgba(234,224,204,0.12)]" />
          </div>
          <div className="h-4 w-28 bg-[rgba(234,224,204,0.08)]" />
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-9">
          <div className="h-[380px] w-full border border-[var(--line-subtle)] bg-[#10100f] sm:h-[440px] lg:col-span-7 lg:h-[min(64vh,560px)] lg:min-h-[440px]" />
          <div className="flex flex-col gap-3 lg:col-span-5">
            <div className="h-12 w-full bg-[var(--bg-surface)]" />
            <div className="h-12 w-full bg-[var(--bg-surface)]" />
            <div className="h-12 w-full bg-[var(--bg-surface)]" />
            <div className="h-12 w-full bg-[var(--bg-surface)]" />
            <div className="min-h-[180px] flex-1 border border-[var(--line-subtle)] bg-[var(--bg-surface)]" />
          </div>
        </div>
      </div>
    </section>
  )
}

interface HomePageProps {
  savedSlugs: Set<string>
  showSavedOnly: boolean
  onToggleSavedOnly: () => void
  onToggleSaveSlug: (slug: string) => void
  searchInputRef: React.RefObject<HTMLInputElement | null>
}

export function HomePage({
  savedSlugs,
  showSavedOnly,
  onToggleSavedOnly,
  onToggleSaveSlug,
  searchInputRef,
}: HomePageProps) {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all')
  const [selectedAgent, setSelectedAgent] = useState<AgentId | 'all'>('all')
  const [activeSkill, setActiveSkill] = useState<Skill | null>(null)
  const mountedRef = useRef(true)

  const defaultTitle = `THẮNG IT · Kho ${SKILLS.length} AI Skill làm video tự động miễn phí`
  const defaultDesc =
    `Kho ${SKILLS.length} AI Skill đóng gói sẵn dạng ZIP miễn phí cho Antigravity, Claude Code, Cursor và Codex. Xem video kết quả thực tế (9:16 và 16:9) và kiểm tra SKILL.md trước khi tải.`

  useEffect(() => {
    mountedRef.current = true
    return () => {
      mountedRef.current = false
    }
  }, [])

  // Sync page title & meta description dynamically when viewing a skill dialog
  useEffect(() => {
    document.title = activeSkill
      ? `${activeSkill.title} | AI Skill miễn phí · THẮNG IT`
      : defaultTitle
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute('content', activeSkill ? activeSkill.tagline : defaultDesc)
    }
  }, [activeSkill, defaultTitle, defaultDesc])

  // Deep-link support: open modal automatically if URL contains #skill=<slug>
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash
      if (hash.startsWith('#skill=')) {
        const slug = decodeURIComponent(hash.slice('#skill='.length))
        const match = SKILLS.find((s) => s.slug === slug)
        if (match && mountedRef.current) setActiveSkill(match)
      }
    }
    syncFromHash()
    window.addEventListener('hashchange', syncFromHash)
    return () => window.removeEventListener('hashchange', syncFromHash)
  }, [])

  // Keyboard shortcut Ctrl+K / Cmd+K to jump straight to Skill search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' })
        window.setTimeout(() => searchInputRef.current?.focus(), 220)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [searchInputRef])

  const handleOpenSkill = useCallback((skill: Skill) => {
    setActiveSkill(skill)
    const nextHash = `#skill=${encodeURIComponent(skill.slug)}`
    if (window.location.hash !== nextHash) {
      window.history.replaceState(null, '', nextHash)
    }
  }, [])

  const handleCloseSkill = useCallback(() => {
    setActiveSkill(null)
    if (window.location.hash.startsWith('#skill=')) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search)
    }
  }, [])

  const featuredSkill = useMemo(
    () => SKILLS.find((s) => s.featured) ?? SKILLS[0],
    [],
  )

  const filteredSkills = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    return SKILLS.filter((skill) => {
      if (selectedCategory !== 'all' && skill.category !== selectedCategory) return false
      if (selectedAgent !== 'all' && !skill.compatibleAgents.includes(selectedAgent)) return false
      if (showSavedOnly && !savedSlugs.has(skill.slug)) return false
      if (!q) return true

      const haystack = [
        skill.title,
        skill.tagline,
        skill.description,
        skill.categoryLabel,
        ...skill.tags,
        ...skill.compatibleAgents,
      ]
        .join(' ')
        .toLowerCase()

      return haystack.includes(q)
    })
  }, [searchQuery, selectedCategory, selectedAgent, showSavedOnly, savedSlugs])

  return (
    <>
      <Hero />
      <Suspense fallback={<StudioArtifact3DFallback />}>
        <StudioArtifact3D />
      </Suspense>
      {SKILLS.length >= 4 && (
        <FeaturedSpotlight skill={featuredSkill} onOpenSkill={handleOpenSkill} />
      )}
      <SkillCatalog
        skills={filteredSkills}
        totalCount={SKILLS.length}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        selectedAgent={selectedAgent}
        onAgentChange={setSelectedAgent}
        showSavedOnly={showSavedOnly}
        onToggleSavedOnly={onToggleSavedOnly}
        savedSlugs={savedSlugs}
        onToggleSaveSlug={onToggleSaveSlug}
        onOpenSkill={handleOpenSkill}
        searchInputRef={searchInputRef}
      />
      <SkillDetailDialog
        skill={activeSkill}
        isSaved={activeSkill ? savedSlugs.has(activeSkill.slug) : false}
        onToggleSave={onToggleSaveSlug}
        onClose={handleCloseSkill}
      />
    </>
  )
}
