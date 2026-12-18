import { ArrowUpRight } from 'lucide-react'
import type { Skill } from '../types/skill'
import { AGENT_META } from '../data/skills'
import { formatBytes } from '../utils/format'
import { VideoStage } from './VideoStage'

interface FeaturedSpotlightProps {
  skill: Skill
  onOpenSkill: (skill: Skill) => void
}

export function FeaturedSpotlight({ skill, onOpenSkill }: FeaturedSpotlightProps) {
  const leadVideo = skill.videos[0]
  const agentNames = skill.compatibleAgents.map((id) => AGENT_META[id].label).join(', ')

  return (
    <section
      aria-labelledby="featured-heading"
      className="border-t border-[var(--line-subtle)]"
    >
      <div className="mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-24 lg:px-12">
        <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4">
          <h2
            id="featured-heading"
            className="text-scale-heading font-semibold text-[var(--ink-primary)]"
          >
            Skill tiêu biểu
          </h2>
          <p className="text-scale-sm tabular-nums text-[var(--ink-muted)]">
            {skill.categoryLabel} · {skill.packageMeta.version} · {formatBytes(skill.packageMeta.fileSizeBytes)}
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12 items-start">
          <div className="lg:col-span-7">
            <VideoStage video={leadVideo} mode="featured" />
            <p className="mt-3 text-scale-sm text-[var(--ink-muted)]">
              Đầu vào mẫu: {leadVideo.inputSummary}
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div>
              <h3 className="text-scale-heading font-semibold text-[var(--ink-primary)]">
                {skill.title}
              </h3>
              <p className="mt-4 text-scale-body text-[var(--ink-body)] max-w-[60ch]">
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
                <span className="text-[var(--ink-muted)]">Gói tải về</span>
                <span className="text-right tabular-nums text-[var(--ink-primary)]">
                  {skill.packageMeta.zipFilename} ({skill.packageMeta.fileCount} tệp)
                </span>
              </div>
            </div>

            <div className="border-l-2 border-[var(--line-strong)] pl-4">
              <p className="text-scale-sm text-[var(--ink-muted)]">Prompt tạo video mẫu</p>
              <p className="mt-1 text-scale-sm text-[var(--ink-body)]">
                “{leadVideo.promptUsed}”
              </p>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onOpenSkill(skill)}
                className="inline-flex items-center gap-2 bg-[var(--ink-primary)] px-6 py-3 text-scale-sm font-semibold text-[#141414] transition-opacity duration-150 hover:opacity-88 cursor-pointer"
              >
                Xem chi tiết & tải .zip
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
