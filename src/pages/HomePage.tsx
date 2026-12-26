import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { SKILLS } from '../data/skills'
import type { AgentId, CategoryId, Skill } from '../types/skill'
import { Hero } from '../components/Hero'
import { FeaturedSpotlight } from '../components/FeaturedSpotlight'
import { SkillCatalog } from '../components/SkillCatalog'
import { SkillDetailDialog } from '../components/SkillDetailDialog'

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
