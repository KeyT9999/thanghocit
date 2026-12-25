import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Bookmark, Check, Copy, Download, FileCode2, FolderTree, Link2, X } from 'lucide-react'
import type { Skill } from '../types/skill'
import { AGENT_META } from '../data/skills'
import { EASE_EDITORIAL, gsap, prefersReducedMotion, useGSAP } from '../lib/gsap'
import { formatBytes, formatDateVi } from '../utils/format'
import { VideoStage } from './VideoStage'

interface SkillDetailDialogProps {
  skill: Skill | null
  isSaved: boolean
  onToggleSave: (slug: string) => void
  onClose: () => void
}

type DetailTab = 'overview' | 'package'

export function SkillDetailDialog({
  skill,
  isSaved,
  onToggleSave,
  onClose,
}: SkillDetailDialogProps) {
  const dialogRef = useRef<HTMLDialogElement | null>(null)
  const overviewPanelRef = useRef<HTMLDivElement | null>(null)
  const packagePanelRef = useRef<HTMLDivElement | null>(null)
  const overviewInnerRef = useRef<HTMLDivElement | null>(null)
  const packageInnerRef = useRef<HTMLDivElement | null>(null)
  const tabButtonRefs = useRef<(HTMLButtonElement | null)[]>([])
  const animatedSkillIdRef = useRef<string | null>(null)

  const [activeTab, setActiveTab] = useState<DetailTab>('overview')
  const [selectedVideoIdx, setSelectedVideoIdx] = useState(0)
  const [copiedKey, setCopiedKey] = useState<string | null>(null)

  // Open/close native <dialog> via showModal() before paint so GSAP entrance syncs seamlessly
  useLayoutEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    if (skill) {
      setActiveTab('overview')
      setSelectedVideoIdx(0)
      if (!dialog.open) {
        dialog.showModal()
      }
    } else if (dialog.open) {
      dialog.close()
    }
  }, [skill])

  // Staggered GSAP entrance choreography when a skill opens
  useGSAP(
    () => {
      if (!skill) {
        animatedSkillIdRef.current = null
        return
      }
      if (prefersReducedMotion()) return

      const tl = gsap.timeline({
        defaults: {
          ease: EASE_EDITORIAL,
          clearProps: 'transform,opacity,visibility',
        },
      })

      tl.from('.dialog-stagger-header', {
        y: -12,
        autoAlpha: 0,
        duration: 0.36,
      })
        .from(
          '.dialog-stagger-stage',
          {
            y: 22,
            scale: 0.985,
            autoAlpha: 0,
            duration: 0.46,
          },
          '-=0.22',
        )
        .from(
          ['.dialog-stagger-prompt', '.dialog-stagger-tabs'],
          {
            y: 18,
            autoAlpha: 0,
            duration: 0.42,
            stagger: 0.08,
          },
          '-=0.3',
        )
        .from(
          '.dialog-stagger-aside',
          {
            y: 22,
            x: 10,
            autoAlpha: 0,
            duration: 0.46,
          },
          '-=0.36',
        )
    },
    { scope: dialogRef, dependencies: [skill?.id], revertOnUpdate: true },
  )

  // Smooth crossfade/rise when toggling between "Tổng quan" and "Bên trong gói ZIP"
  useGSAP(
    () => {
      if (!skill) return

      // Skip the initial open render since the dialog entrance timeline already animates tabs
      if (animatedSkillIdRef.current !== skill.id) {
        animatedSkillIdRef.current = skill.id
        return
      }

      if (prefersReducedMotion()) return

      const activeInner =
        activeTab === 'overview' ? overviewInnerRef.current : packageInnerRef.current
      if (!activeInner) return

      gsap.killTweensOf(activeInner)
      gsap.fromTo(
        activeInner,
        { autoAlpha: 0, y: 14 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 0.34,
          ease: EASE_EDITORIAL,
          overwrite: 'auto',
          clearProps: 'transform,opacity,visibility',
        },
      )
    },
    { scope: dialogRef, dependencies: [activeTab, skill?.id] },
  )

  // Sync native close (Esc, backdrop click via closedby="any", or button)
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return

    const handleClose = () => {
      dialog.returnValue = ''
      onClose()
    }

    dialog.addEventListener('close', handleClose)
    return () => dialog.removeEventListener('close', handleClose)
  }, [onClose])

  // Light-dismiss fallback for browsers without native closedby support (Safari)
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return

    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect()
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom
    }

    let pressedOutside = false
    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e)
    }
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) dialog.close()
    }

    dialog.addEventListener('pointerdown', onDown)
    dialog.addEventListener('pointerup', onUp)
    return () => {
      dialog.removeEventListener('pointerdown', onDown)
      dialog.removeEventListener('pointerup', onUp)
    }
  }, [])

  // Sync hidden="until-found" find-in-page beforematch events to switch tab automatically
  useEffect(() => {
    const pairs: [DetailTab, HTMLDivElement | null][] = [
      ['overview', overviewPanelRef.current],
      ['package', packagePanelRef.current],
    ]
    const cleanups: (() => void)[] = []
    for (const [tabId, el] of pairs) {
      if (!el) continue
      const onBeforeMatch = () => setActiveTab(tabId)
      el.addEventListener('beforematch', onBeforeMatch)
      cleanups.push(() => el.removeEventListener('beforematch', onBeforeMatch))
    }
    return () => cleanups.forEach((fn) => fn())
  }, [skill])

  const copyText = (key: string, text: string) => {
    navigator.clipboard?.writeText(text).then(() => {
      setCopiedKey(key)
      window.setTimeout(() => {
        setCopiedKey((cur) => (cur === key ? null : cur))
      }, 1800)
    })
  }

  const tabs: { id: DetailTab; label: string }[] = [
    { id: 'overview', label: 'Tổng quan' },
    { id: 'package', label: 'Bên trong gói ZIP' },
  ]

  const activeVideo = skill?.videos[selectedVideoIdx] ?? skill?.videos[0]

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: 'any' } as Record<string, string>)}
      aria-labelledby="skill-dialog-title"
      className="skill-dialog"
    >
      {skill && activeVideo && (
        <>
          {/* Sticky dialog header */}
          <div className="flex items-center justify-between gap-4 border-b border-[var(--line-subtle)] bg-[var(--bg-canvas)] px-5 py-4 sm:px-8">
            <div className="dialog-stagger-header min-w-0">
              <h1
                id="skill-dialog-title"
                className="truncate text-scale-heading font-semibold text-[var(--ink-primary)]"
              >
                {skill.title}
              </h1>
              <p className="mt-0.5 text-scale-sm tabular-nums text-[var(--ink-muted)]">
                {skill.categoryLabel} · {skill.packageMeta.version} · Cập nhật{' '}
                {formatDateVi(skill.updatedAt)}
              </p>
            </div>

            <button
              type="button"
              onClick={() => dialogRef.current?.close()}
              aria-label="Đóng chi tiết Skill"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-[var(--line-subtle)] text-[var(--ink-primary)] transition-colors duration-150 hover:border-[var(--line-strong)] hover:bg-[var(--bg-surface)] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Scrollable dialog body */}
          <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-8 sm:py-8">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
              {/* Left column: Output Video + Prompt + Tabbed Inspector */}
              <div className="lg:col-span-8 space-y-6">
                <div className="dialog-stagger-stage">
                  <VideoStage video={activeVideo} mode="detail" />

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                    <p className="text-scale-sm text-[var(--ink-body)]">{activeVideo.title}</p>
                    {skill.videos.length > 1 && (
                      <div className="flex items-center gap-2">
                        {skill.videos.map((v, i) => (
                          <button
                            key={v.id}
                            type="button"
                            onClick={() => setSelectedVideoIdx(i)}
                            className={`px-3 py-1 text-scale-sm border transition-colors duration-150 cursor-pointer ${
                              i === selectedVideoIdx
                                ? 'border-[var(--ink-primary)] text-[var(--ink-primary)]'
                                : 'border-[var(--line-subtle)] text-[var(--ink-muted)] hover:text-[var(--ink-primary)]'
                            }`}
                          >
                            Demo {i + 1}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Exact Prompt box that generated this video output */}
                <div className="dialog-stagger-prompt bg-[var(--bg-surface)] border border-[var(--line-subtle)] p-4 sm:p-5">
                  <div className="flex items-center justify-between gap-4">
                    <p className="text-scale-sm font-medium text-[var(--ink-primary)]">
                      Prompt mẫu đã dùng để tạo video này
                    </p>
                    <button
                      type="button"
                      onClick={() => copyText('prompt', activeVideo.promptUsed)}
                      className="inline-flex items-center gap-1.5 text-scale-sm text-[var(--ink-muted)] transition-colors duration-150 hover:text-[var(--ink-primary)] cursor-pointer"
                    >
                      {copiedKey === 'prompt' ? (
                        <>
                          <Check className="h-4 w-4 text-[var(--ink-primary)]" />
                          <span className="text-[var(--ink-primary)]">Đã chép</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" />
                          <span>Sao chép</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="mt-2.5 text-scale-body text-[var(--ink-body)]">
                    “{activeVideo.promptUsed}”
                  </p>
                  <p className="mt-2 text-scale-sm text-[var(--ink-muted)]">
                    Đầu vào: {activeVideo.inputSummary}
                  </p>
                </div>

                {/* Accessible Tablist */}
                <div className="dialog-stagger-tabs">
                  <div
                    role="tablist"
                    aria-label="Thông tin chi tiết gói Skill"
                    className="tablist-scroller flex items-center gap-6 overflow-x-auto border-b border-[var(--line-subtle)]"
                  >
                    {tabs.map((tab, idx) => {
                      const selected = activeTab === tab.id
                      return (
                        <button
                          key={tab.id}
                          ref={(el) => {
                            tabButtonRefs.current[idx] = el
                          }}
                          id={`detail-tab-${tab.id}`}
                          type="button"
                          role="tab"
                          aria-selected={selected}
                          tabIndex={selected ? 0 : -1}
                          onClick={() => setActiveTab(tab.id)}
                          onKeyDown={(e) => {
                            let nextIdx: number | null = null
                            if (e.key === 'ArrowRight') {
                              e.preventDefault()
                              nextIdx = (idx + 1) % tabs.length
                            } else if (e.key === 'ArrowLeft') {
                              e.preventDefault()
                              nextIdx = (idx - 1 + tabs.length) % tabs.length
                            } else if (e.key === 'Home') {
                              e.preventDefault()
                              nextIdx = 0
                            } else if (e.key === 'End') {
                              e.preventDefault()
                              nextIdx = tabs.length - 1
                            }

                            if (nextIdx !== null) {
                              setActiveTab(tabs[nextIdx].id)
                              tabButtonRefs.current[nextIdx]?.focus()
                            }
                          }}
                          className="editorial-tab flex-none pb-3 text-scale-sm font-medium whitespace-nowrap cursor-pointer"
                        >
                          {tab.label}
                        </button>
                      )
                    })}
                  </div>

                  {/* Tab panels using hidden="until-found" with inner wrapper animated on tab change */}
                  <div
                    ref={overviewPanelRef}
                    role="tabpanel"
                    aria-labelledby="detail-tab-overview"
                    tabIndex={activeTab === 'overview' ? 0 : undefined}
                    hidden={
                      activeTab !== 'overview' ? ('until-found' as unknown as boolean) : false
                    }
                  >
                    <div ref={overviewInnerRef} className="pt-6 space-y-6">
                      <p className="text-scale-body text-[var(--ink-body)] max-w-[65ch]">
                        {skill.description}
                      </p>

                      <div>
                        <h2 className="text-scale-body font-semibold text-[var(--ink-primary)]">
                          Điểm nổi bật
                        </h2>
                        <ul className="mt-3 space-y-2.5 text-scale-body text-[var(--ink-body)] list-disc pl-5">
                          {skill.highlights.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h2 className="text-scale-body font-semibold text-[var(--ink-primary)]">
                          Quy trình hoạt động
                        </h2>
                        <ol className="mt-3 space-y-2.5 text-scale-body text-[var(--ink-body)] list-decimal pl-5">
                          {skill.workflowSteps.map((step) => (
                            <li key={step}>{step}</li>
                          ))}
                        </ol>
                      </div>
                    </div>
                  </div>

                  <div
                    ref={packagePanelRef}
                    role="tabpanel"
                    aria-labelledby="detail-tab-package"
                    tabIndex={activeTab === 'package' ? 0 : undefined}
                    hidden={
                      activeTab !== 'package' ? ('until-found' as unknown as boolean) : false
                    }
                  >
                    <div ref={packageInnerRef} className="pt-6 space-y-5">
                      <div className="bg-[var(--bg-surface)] border border-[var(--line-subtle)] p-4">
                        <div className="flex items-center gap-2 text-scale-sm font-medium text-[var(--ink-primary)]">
                          <FolderTree className="h-4 w-4 text-[var(--ink-muted)]" />
                          <span>
                            Cấu trúc tệp trong {skill.packageMeta.zipFilename} (
                            {skill.packageMeta.fileCount} tệp)
                          </span>
                        </div>
                        <ul className="mt-3 max-h-56 overflow-y-auto pr-2 space-y-1.5 font-mono text-scale-sm text-[var(--ink-body)]">
                          {skill.packageMeta.fileTree.map((file) => (
                            <li key={file} className="break-all">
                              {file}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="bg-[var(--bg-inset)] border border-[var(--line-subtle)] p-4">
                        <div className="flex items-center justify-between gap-3 border-b border-[var(--line-subtle)] pb-3">
                          <div className="flex items-center gap-2 text-scale-sm font-medium text-[var(--ink-primary)]">
                            <FileCode2 className="h-4 w-4 text-[var(--ink-muted)]" />
                            <span>Xem trước SKILL.md</span>
                          </div>
                          <button
                            type="button"
                            onClick={() => copyText('skillmd', skill.packageMeta.skillMdPreview)}
                            className="inline-flex items-center gap-1.5 text-scale-sm text-[var(--ink-muted)] hover:text-[var(--ink-primary)] cursor-pointer"
                          >
                            {copiedKey === 'skillmd' ? (
                              <>
                                <Check className="h-4 w-4 text-[var(--ink-primary)]" />
                                <span className="text-[var(--ink-primary)]">Đã chép</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-4 w-4" />
                                <span>Chép nội dung</span>
                              </>
                            )}
                          </button>
                        </div>
                        <pre className="mt-3 max-h-[380px] overflow-auto font-mono text-scale-sm leading-relaxed text-[var(--ink-body)] whitespace-pre-wrap">
                          {skill.packageMeta.skillMdPreview}
                        </pre>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right sticky download & metadata column */}
              <aside className="dialog-stagger-aside lg:col-span-4 space-y-6">
                <div className="lg:sticky lg:top-6 space-y-6 bg-[var(--bg-surface)] border border-[var(--line-subtle)] p-5 sm:p-6">
                  <div>
                    <a
                      href={skill.packageMeta.zipUrl}
                      download={skill.packageMeta.zipFilename}
                      autoFocus
                      className="flex w-full items-center justify-center gap-2 bg-[var(--ink-primary)] px-5 py-3.5 text-scale-sm font-semibold text-[#141414] transition-opacity duration-150 hover:opacity-88"
                    >
                      <Download className="h-4 w-4 shrink-0" />
                      <span>Tải gói Skill (.zip)</span>
                    </a>

                    <p className="mt-2.5 text-center text-scale-sm tabular-nums text-[var(--ink-muted)]">
                      {skill.packageMeta.zipFilename} ·{' '}
                      {formatBytes(skill.packageMeta.fileSizeBytes)} · {skill.packageMeta.fileCount}{' '}
                      tệp
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-3 border-y border-[var(--line-subtle)] py-3.5">
                    <button
                      type="button"
                      onClick={() => onToggleSave(skill.slug)}
                      aria-pressed={isSaved}
                      className="inline-flex items-center gap-2 text-scale-sm text-[var(--ink-body)] transition-colors duration-150 hover:text-[var(--ink-primary)] cursor-pointer"
                    >
                      <Bookmark className="h-4 w-4" fill={isSaved ? 'currentColor' : 'none'} />
                      <span>{isSaved ? 'Đã lưu' : 'Lưu dùng sau'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        copyText('share', `${window.location.origin}/skills/${skill.slug}/`)
                      }
                      className="inline-flex items-center gap-2 text-scale-sm text-[var(--ink-body)] transition-colors duration-150 hover:text-[var(--ink-primary)] cursor-pointer"
                    >
                      {copiedKey === 'share' ? (
                        <>
                          <Check className="h-4 w-4 text-[var(--ink-primary)]" />
                          <span className="text-[var(--ink-primary)]">Đã chép link</span>
                        </>
                      ) : (
                        <>
                          <Link2 className="h-4 w-4" />
                          <span>Chia sẻ link</span>
                        </>
                      )}
                    </button>
                  </div>

                  <dl className="space-y-3 text-scale-sm">
                    <div>
                      <dt className="text-[var(--ink-muted)]">AI Agent hỗ trợ</dt>
                      <dd className="mt-1 text-[var(--ink-primary)]">
                        {skill.compatibleAgents.map((id) => AGENT_META[id].label).join(', ')}
                      </dd>
                    </div>

                    <div>
                      <dt className="text-[var(--ink-muted)]">Chi phí & môi trường</dt>
                      <dd className="mt-1 text-[var(--ink-primary)]">{skill.costLabel}</dd>
                    </div>

                    <div>
                      <dt className="text-[var(--ink-muted)]">Yêu cầu cần có</dt>
                      <dd className="mt-1 text-[var(--ink-body)]">
                        <ul className="space-y-1 list-disc pl-4">
                          {skill.requirements.map((req) => (
                            <li key={req}>{req}</li>
                          ))}
                        </ul>
                      </dd>
                    </div>

                    <div>
                      <dt className="text-[var(--ink-muted)]">Giấy phép</dt>
                      <dd className="mt-1 text-[var(--ink-primary)]">{skill.license}</dd>
                    </div>

                    {skill.packageMeta.sha256 && (
                      <div>
                        <dt className="text-[var(--ink-muted)]">Mã kiểm tra SHA-256</dt>
                        <dd className="mt-1">
                          <button
                            type="button"
                            onClick={() => copyText('sha', skill.packageMeta.sha256)}
                            title="Bấm để sao chép SHA-256"
                            className="w-full text-left font-mono text-scale-sm text-[var(--ink-body)] truncate transition-colors duration-150 hover:text-[var(--ink-primary)] cursor-pointer"
                          >
                            {copiedKey === 'sha'
                              ? 'Đã sao chép mã SHA-256'
                              : `${skill.packageMeta.sha256.slice(0, 22)}...`}
                          </button>
                        </dd>
                      </div>
                    )}
                  </dl>
                </div>
              </aside>
            </div>
          </div>
        </>
      )}
    </dialog>
  )
}
