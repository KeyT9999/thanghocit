import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { gsap, prefersReducedMotion, ScrollTrigger, useGSAP } from '../lib/gsap'

interface NavbarProps {
  savedCount: number
  showSavedOnly: boolean
  showSavedControl: boolean
  onToggleSaved: () => void
  onOpenSearch: () => void
}

export function Navbar({
  savedCount,
  showSavedOnly,
  showSavedControl,
  onToggleSaved,
  onOpenSearch,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false)
  const headerRef = useRef<HTMLElement | null>(null)
  const progressRef = useRef<HTMLDivElement | null>(null)
  const location = useLocation()
  const navigate = useNavigate()

  const isHome = location.pathname === '/'
  const isPortfolio = location.pathname.startsWith('/portfolio')
  const isPortfolioRoot = location.pathname === '/portfolio' || location.pathname === '/portfolio/'

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [location.pathname])

  // Refined 1px bottom scroll-progress hairline driven via GSAP quickTo (auto-cleaned on route change & unmount)
  useGSAP(
    () => {
      const bar = progressRef.current
      if (!bar) return

      const reduced = prefersReducedMotion()
      gsap.set(bar, { scaleX: 0, transformOrigin: 'left center' })

      const scaleXTo = reduced
        ? (value: number) => gsap.set(bar, { scaleX: value })
        : gsap.quickTo(bar, 'scaleX', {
            duration: 0.2,
            ease: 'power2.out',
            overwrite: 'auto',
          })

      const syncProgress = () => {
        const maxScroll = Math.max(
          0,
          document.documentElement.scrollHeight - window.innerHeight,
        )
        const progress =
          maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 0
        scaleXTo(progress)
      }

      syncProgress()
      window.addEventListener('scroll', syncProgress, { passive: true })
      window.addEventListener('resize', syncProgress, { passive: true })
      ScrollTrigger.addEventListener('refresh', syncProgress)

      return () => {
        window.removeEventListener('scroll', syncProgress)
        window.removeEventListener('resize', syncProgress)
        ScrollTrigger.removeEventListener('refresh', syncProgress)
      }
    },
    { scope: headerRef, dependencies: [location.pathname], revertOnUpdate: true },
  )

  const handleGoToSkills = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isHome) {
      e.preventDefault()
      document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleSavedClick = () => {
    onToggleSaved()
    if (!isHome) {
      navigate('/#skills')
    } else {
      document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleGoToContact = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (isPortfolioRoot) {
      e.preventDefault()
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <header
      ref={headerRef}
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-200 ${
        scrolled
          ? 'nav-scrolled border-b border-[var(--line-subtle)]'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <nav
        aria-label="Điều hướng chính"
        className="mx-auto flex h-16 max-w-[1400px] items-center justify-between gap-4 px-5 sm:px-8 lg:px-12"
      >
        <div className="flex items-baseline gap-3 min-w-0">
          <Link
            to="/"
            className="text-[1.125rem] font-semibold tracking-[-0.02em] text-[var(--ink-primary)] transition-opacity duration-150 hover:opacity-80 whitespace-nowrap"
          >
            ThangHocIT
          </Link>
          <span className="hidden md:inline text-scale-sm text-[var(--ink-muted)] whitespace-nowrap">
            {isPortfolio ? 'Trần Kim Thắng' : 'AI Skill Creator'}
          </span>
        </div>

        <div className="flex items-center gap-5 sm:gap-7">
          <Link
            to="/#skills"
            onClick={handleGoToSkills}
            className={`text-scale-sm transition-colors duration-150 whitespace-nowrap ${
              isHome
                ? 'text-[var(--ink-primary)]'
                : 'text-[var(--ink-body)] hover:text-[var(--ink-primary)]'
            }`}
          >
            Kho Skill
          </Link>

          <Link
            to="/portfolio"
            aria-current={isPortfolio ? 'page' : undefined}
            className={`text-scale-sm transition-colors duration-150 whitespace-nowrap ${
              isPortfolio
                ? 'text-[var(--ink-primary)] underline underline-offset-4'
                : 'text-[var(--ink-body)] hover:text-[var(--ink-primary)]'
            }`}
          >
            Portfolio
          </Link>

          {isHome && showSavedControl && (
            <button
              type="button"
              onClick={handleSavedClick}
              className={`hidden sm:inline text-scale-sm tabular-nums transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                showSavedOnly
                  ? 'text-[var(--ink-primary)] underline underline-offset-4'
                  : 'text-[var(--ink-body)] hover:text-[var(--ink-primary)]'
              }`}
            >
              Đã lưu{savedCount > 0 ? ` (${savedCount})` : ''}
            </button>
          )}

          {isHome ? (
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Tìm kiếm AI Skill"
              title="Tìm kiếm nhanh (Ctrl+K)"
              className="group inline-flex items-center gap-2 text-[var(--ink-primary)] transition-opacity duration-150 hover:opacity-75 cursor-pointer"
            >
              <svg
                width="52"
                height="16"
                viewBox="0 0 52 16"
                fill="none"
                aria-hidden="true"
                className="w-8 sm:w-[52px] transition-transform duration-200 ease-out group-hover:translate-x-1"
              >
                <line
                  x1="0"
                  y1="8"
                  x2="49"
                  y2="8"
                  stroke="currentColor"
                  strokeWidth="1.25"
                />
                <path
                  d="M42.5 2L49.5 8L42.5 14"
                  stroke="currentColor"
                  strokeWidth="1.25"
                  strokeLinecap="square"
                />
              </svg>
            </button>
          ) : (
            <Link
              to="/portfolio#contact"
              onClick={handleGoToContact}
              className="text-scale-sm text-[var(--ink-body)] transition-colors duration-150 hover:text-[var(--ink-primary)] whitespace-nowrap"
            >
              Liên hệ
            </Link>
          )}
        </div>
      </nav>

      {/* 1px warm gold-to-cream scroll progress hairline */}
      <div ref={progressRef} aria-hidden="true" className="nav-scroll-progress" />
    </header>
  )
}
