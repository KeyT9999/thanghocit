import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { SKILLS } from './data/skills'
import type { AgentId, CategoryId, Skill } from './types/skill'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { FeaturedSpotlight } from './components/FeaturedSpotlight'
import { SkillCatalog } from './components/SkillCatalog'
import { SkillDetailDialog } from './components/SkillDetailDialog'
import { Footer } from './components/Footer'

const SAVED_STORAGE_KEY = 'thanghocit_saved_skills_v1'

function loadSavedSlugs(): Set<string> {
  try {
    const raw = window.localStorage.getItem(SAVED_STORAGE_KEY)
    if (!raw) return new Set()
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? new Set(parsed.filter((s) => typeof s === 'string')) : new Set()
  } catch {
    return new Set()
  }
}

export default function App() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<CategoryId>('all')
  const [selectedAgent, setSelectedAgent] = useState<AgentId | 'all'>('all')
  const [showSavedOnly, setShowSavedOnly] = useState(false)
  const [savedSlugs, setSavedSlugs] = useState<Set<string>>(() => loadSavedSlugs())
  const [activeSkill, setActiveSkill] = useState<Skill | null>(null)
  const searchInputRef = useRef<HTMLInputElement | null>(null)

  const DEFAULT_TITLE = `THẮNG IT · Kho ${SKILLS.length} AI Skill làm video tự động miễn phí`
  const DEFAULT_DESC =
    `Kho ${SKILLS.length} AI Skill đóng gói sẵn dạng ZIP miễn phí cho Antigravity, Claude Code, Cursor và Codex. Xem video kết quả thực tế (9:16 và 16:9) và kiểm tra SKILL.md trước khi tải.`

  // Sync page title & description dynamically when viewing a skill dialog
  useEffect(() => {
    document.title = activeSkill
      ? `${activeSkill.title} — AI Skill miễn phí | THẮNG IT`
      : DEFAULT_TITLE
    const metaDesc = document.querySelector('meta[name="description"]')
    if (metaDesc) {
      metaDesc.setAttribute('content', activeSkill ? activeSkill.tagline : DEFAULT_DESC)
    }
  }, [activeSkill, DEFAULT_TITLE, DEFAULT_DESC])

  // Persist bookmarks to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify([...savedSlugs]))
    } catch {
      // Ignore storage quota errors in restricted modes
    }
  }, [savedSlugs])

  // Deep-link support: open modal automatically if URL contains #skill=<slug>
  useEffect(() => {
    const syncFromHash = () => {
      const hash = window.location.hash
      if (hash.startsWith('#skill=')) {
        const slug = decodeURIComponent(hash.slice('#skill='.length))
        const match = SKILLS.find((s) => s.slug === slug)
        if (match) setActiveSkill(match)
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
  }, [])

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

  const handleToggleSaveSlug = useCallback((slug: string) => {
    setSavedSlugs((prev) => {
      const next = new Set(prev)
      if (next.has(slug)) {
        next.delete(slug)
      } else {
        next.add(slug)
      }
      return next
    })
  }, [])

  const handleOpenSearch = useCallback(() => {
    document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' })
    window.setTimeout(() => searchInputRef.current?.focus(), 260)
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
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-body)]">
      <Navbar
        savedCount={savedSlugs.size}
        showSavedOnly={showSavedOnly}
        showSavedControl={SKILLS.length > 1}
        onToggleSaved={() => setShowSavedOnly((v) => !v)}
        onOpenSearch={handleOpenSearch}
      />

      <main>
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
          onToggleSavedOnly={() => setShowSavedOnly((v) => !v)}
          savedSlugs={savedSlugs}
          onToggleSaveSlug={handleToggleSaveSlug}
          onOpenSkill={handleOpenSkill}
          searchInputRef={searchInputRef}
        />
      </main>

      <Footer />

      <SkillDetailDialog
        skill={activeSkill}
        isSaved={activeSkill ? savedSlugs.has(activeSkill.slug) : false}
        onToggleSave={handleToggleSaveSlug}
        onClose={handleCloseSkill}
      />
    </div>
  )
}
