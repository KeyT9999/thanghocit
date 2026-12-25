import { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react'
import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { ScrollTrigger } from './lib/gsap'

const HomePage = lazy(() =>
  import('./pages/HomePage').then((m) => ({ default: m.HomePage })),
)
const PortfolioPage = lazy(() =>
  import('./pages/PortfolioPage').then((m) => ({ default: m.PortfolioPage })),
)
const ProjectDetailPage = lazy(() =>
  import('./pages/ProjectDetailPage').then((m) => ({ default: m.ProjectDetailPage })),
)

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

function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    let raf1 = 0
    let raf2 = 0
    let timerId = 0

    const scheduleRefresh = () => {
      raf1 = window.requestAnimationFrame(() => {
        raf2 = window.requestAnimationFrame(() => {
          ScrollTrigger.refresh()
        })
      })
    }

    if (hash && !hash.startsWith('#skill=')) {
      const id = hash.slice(1)
      timerId = window.setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
        scheduleRefresh()
      }, 60)
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
      scheduleRefresh()
    }

    return () => {
      if (timerId) window.clearTimeout(timerId)
      if (raf1) window.cancelAnimationFrame(raf1)
      if (raf2) window.cancelAnimationFrame(raf2)
    }
  }, [pathname, hash])

  return null
}

export default function App() {
  const [showSavedOnly, setShowSavedOnly] = useState(false)
  const [savedSlugs, setSavedSlugs] = useState<Set<string>>(() => loadSavedSlugs())
  const searchInputRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    try {
      window.localStorage.setItem(SAVED_STORAGE_KEY, JSON.stringify([...savedSlugs]))
    } catch {
      // Ignore storage quota errors in restricted modes
    }
  }, [savedSlugs])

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

  return (
    <div className="min-h-screen bg-[var(--bg-canvas)] text-[var(--ink-body)] flex flex-col">
      <ScrollManager />

      <Navbar
        savedCount={savedSlugs.size}
        showSavedOnly={showSavedOnly}
        showSavedControl
        onToggleSaved={() => setShowSavedOnly((v) => !v)}
        onOpenSearch={handleOpenSearch}
      />

      <main className="flex-1">
        <Suspense
          fallback={
            <div className="min-h-[60vh] bg-[var(--bg-canvas)]" aria-busy="true" />
          }
        >
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  savedSlugs={savedSlugs}
                  showSavedOnly={showSavedOnly}
                  onToggleSavedOnly={() => setShowSavedOnly((v) => !v)}
                  onToggleSaveSlug={handleToggleSaveSlug}
                  searchInputRef={searchInputRef}
                />
              }
            />
            <Route path="/portfolio" element={<PortfolioPage />} />
            <Route path="/portfolio/:slug" element={<ProjectDetailPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </main>

      <Footer />
    </div>
  )
}
