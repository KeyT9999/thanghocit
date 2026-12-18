import { useEffect, useState } from 'react'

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

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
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
          <a
            href="#top"
            className="text-[1.125rem] font-semibold tracking-[-0.02em] text-[var(--ink-primary)] transition-opacity duration-150 hover:opacity-80 whitespace-nowrap"
          >
            ThangHocIT
          </a>
          <span className="hidden md:inline text-scale-sm text-[var(--ink-muted)] whitespace-nowrap">
            AI Skill Creator
          </span>
        </div>

        <div className="flex items-center gap-5 sm:gap-7">
          <a
            href="#skills"
            className="text-scale-sm text-[var(--ink-body)] transition-colors duration-150 hover:text-[var(--ink-primary)] whitespace-nowrap"
          >
            Kho Skill
          </a>
          {showSavedControl && (
            <button
              type="button"
              onClick={() => {
                onToggleSaved()
                document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className={`text-scale-sm tabular-nums transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                showSavedOnly
                  ? 'text-[var(--ink-primary)] underline underline-offset-4'
                  : 'text-[var(--ink-body)] hover:text-[var(--ink-primary)]'
              }`}
            >
              Đã lưu{savedCount > 0 ? ` (${savedCount})` : ''}
            </button>
          )}

          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Khám phá kho AI Skill"
            title="Tìm kiếm nhanh (Ctrl+K)"
            className="group inline-flex items-center gap-2 text-[var(--ink-primary)] transition-opacity duration-150 hover:opacity-75 cursor-pointer"
          >
            <svg
              width="52"
              height="16"
              viewBox="0 0 52 16"
              fill="none"
              aria-hidden="true"
              className="w-9 sm:w-[52px] transition-transform duration-200 ease-out group-hover:translate-x-1"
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
        </div>
      </nav>
    </header>
  )
}
