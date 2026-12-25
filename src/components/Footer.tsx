import { Link } from 'react-router-dom'

export function Footer() {
  return (
    <footer className="border-t border-[var(--line-subtle)] bg-[var(--bg-canvas)]">
      <div className="mx-auto flex max-w-[1400px] flex-col gap-6 px-5 py-12 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <div>
          <p className="text-scale-body font-semibold text-[var(--ink-primary)]">
            ThangHocIT
          </p>
          <p className="mt-1 text-scale-sm text-[var(--ink-muted)]">
            Kho chia sẻ AI Skill đóng gói ZIP và portfolio cá nhân của Trần Kim Thắng.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-scale-sm text-[var(--ink-muted)]">
          <Link
            to="/#skills"
            className="transition-colors duration-150 hover:text-[var(--ink-primary)]"
          >
            Kho Skill
          </Link>
          <Link
            to="/portfolio"
            className="transition-colors duration-150 hover:text-[var(--ink-primary)]"
          >
            Portfolio
          </Link>
          <a
            href="https://github.com/KeyT9999"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-150 hover:text-[var(--ink-primary)]"
          >
            GitHub
          </a>
          <a
            href="https://www.tiktok.com/@thang.hocit"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[var(--ink-primary)] transition-opacity duration-150 hover:opacity-75"
          >
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
              className="shrink-0"
            >
              <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.87a8.16 8.16 0 0 0 4.76 1.52v-3.4a4.85 4.85 0 0 1-1-.3z" />
            </svg>
            <span>@thang.hocit</span>
          </a>
          <span className="tabular-nums">© 2026 ThangHocIT</span>
        </div>
      </div>
    </footer>
  )
}
