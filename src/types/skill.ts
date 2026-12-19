export type AgentId = 'antigravity' | 'claude-code' | 'cursor' | 'codex'

export type CategoryId = 'all' | '3d-voxel' | '25d-diorama' | '2d-cartoon' | 'motion-promo'

export interface SkillVideo {
  id: string
  title: string
  url: string
  posterUrl: string
  aspectRatio: '16:9' | '9:16' | '1:1'
  durationSec: number
  promptUsed: string
  inputSummary: string
}

export interface SkillPackageMeta {
  version: string
  zipUrl: string
  zipFilename: string
  fileSizeBytes: number
  sha256: string
  fileCount: number
  fileTree: string[]
  skillMdPreview: string
}

export interface Skill {
  id: string
  slug: string
  title: string
  tagline: string
  description: string
  category: Exclude<CategoryId, 'all'>
  categoryLabel: string
  tags: string[]
  compatibleAgents: AgentId[]
  requirements: string[]
  costLabel: string
  license: string
  featured?: boolean
  highlights: string[]
  workflowSteps: string[]
  videos: SkillVideo[]
  packageMeta: SkillPackageMeta
  updatedAt: string
}
