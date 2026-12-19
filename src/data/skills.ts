import generatedPackages from './generated-packages.json'
import type { AgentId, CategoryId, Skill } from '../types/skill'

type GeneratedMap = Record<
  string,
  {
    zipUrl: string
    zipFilename: string
    fileSizeBytes: number
    sha256: string
    fileCount: number
    fileTree: string[]
    skillMdPreview: string
  }
>

const PACKAGES = generatedPackages as GeneratedMap

export const CATEGORY_OPTIONS: { id: CategoryId; label: string }[] = [
  { id: 'all', label: 'Tất cả' },
  { id: 'video', label: 'Video & Media' },
  { id: 'design', label: 'Giao diện & Web' },
  { id: 'dev', label: 'Lập trình & Dev' },
  { id: 'automation', label: 'Tự động hóa' },
]

export const AGENT_META: Record<AgentId, { label: string }> = {
  antigravity: { label: 'Antigravity' },
  'claude-code': { label: 'Claude Code' },
  cursor: { label: 'Cursor' },
  codex: { label: 'Codex' },
}

function buildPackage(slug: string, version: string) {
  const meta = PACKAGES[slug]
  return {
    version,
    zipUrl: meta?.zipUrl ?? `/downloads/${slug}.zip`,
    zipFilename: meta?.zipFilename ?? `${slug}.zip`,
    fileSizeBytes: meta?.fileSizeBytes ?? 0,
    sha256: meta?.sha256 ?? '',
    fileCount: meta?.fileCount ?? 0,
    fileTree: meta?.fileTree ?? [],
    skillMdPreview: meta?.skillMdPreview ?? '',
  }
}

export const SKILLS: Skill[] = [
  {
    id: 'diorama-25d-story',
    slug: 'diorama-25d-story',
    title: 'Diorama 2.5D Story',
    tagline:
      'Biến 1 câu ý tưởng thành video hoạt hình dọc 1080×1920 (9:16, 30fps) phong cách 2.5D Low-Poly Diorama kèm nhân vật Chibi, giọng đọc tiếng Việt, nhạc piano CC0 và kiểm định tự động.',
    description:
      'Bộ skill All-in-One dựng trọn gói video ngắn kể chuyện lịch sử, nhân văn, tiểu sử dài 75 đến 95 giây theo cấu trúc tài liệu 6 hồi. Đóng gói sẵn engine Three.js ngoại tuyến, font Be Vietnam Pro 800/900, nhạc piano nền + 9 hiệu ứng Foley SFX sạch bản quyền CC0, script cài môi trường 1 lệnh và cổng kiểm định QA tự động. Không cần mở Blender, CapCut hay đi tìm nhạc rời.',
    category: 'video',
    categoryLabel: 'Video & Media',
    tags: ['9:16', 'Diorama 2.5D', 'Three.js', 'TikTok', 'Shorts', 'Reels', 'Tiếng Việt'],
    compatibleAgents: ['antigravity', 'claude-code', 'cursor', 'codex'],
    requirements: [
      'Python 3.10+ (chạy sẵn scripts/setup_env.ps1 để cài tự động)',
      'FFmpeg, Playwright Chromium và edge-tts >= 7.4.2',
      'Hỗ trợ cả giọng đọc miễn phí lẫn giọng thu âm rời (--from-audio)',
    ],
    costLabel: 'Miễn phí 100% Local (CC0 Audio)',
    license: 'All-in-One CC0 Assets',
    featured: true,
    highlights: [
      'Đóng gói trọn bộ 30 tệp độc lập gồm Three.js ngoại tuyến, font tiếng Việt Be Vietnam Pro, nhạc nền piano và 9 Foley SFX bản quyền CC0.',
      'Dựng âm thanh theo quy trình Audio-First: tạo giọng kể tiếng Việt trầm ấm, căn mốc từng từ, tự động ducking nhạc nền và chuẩn hóa -14.0 LUFS.',
      'Cổng kiểm định thị giác Proof Gate 12 khung hình cùng script qa_verify.ps1 kiểm tra chuẩn 1080×1920 @ 30fps BT.709 trước khi xuất bản.',
    ],
    workflowSteps: [
      'Cài đặt môi trường 1 lần duy nhất bằng lệnh powershell scripts/setup_env.ps1.',
      'Kiểm chứng sự kiện lịch sử và sinh kịch bản 6 hồi kèm 12 đến 16 nhãn mốc vàng.',
      'Chạy build_audio.py tạo giọng đọc, phụ đề từng từ và trộn âm thanh -14.0 LUFS.',
      'Dựng sân khấu 2.5D Three.js + nhân vật 2D Paper-Cutout Chibi, duyệt 12 khung hình Proof Gate.',
      'Render video Master 1080×1920 @ 30fps, ảnh bìa Cover, tệp SRT, Metadata và chạy kiểm định QA.',
    ],
    videos: [
      {
        id: 'nguyen-ngoc-ky-master',
        title: 'Output thực tế (1080×1920 · 30fps): Câu chuyện Thầy giáo Nguyễn Ngọc Ký',
        url: '/videos/nguyen-ngoc-ky-master.mp4',
        posterUrl: '/videos/nguyen-ngoc-ky-master.webp',
        aspectRatio: '9:16',
        durationSec: 89.8,
        inputSummary: '1 câu prompt yêu cầu kể chuyện 2.5D về Thầy giáo Nguyễn Ngọc Ký (Hải Hậu, Nam Định 1951)',
        promptUsed:
          'Dùng skill diorama-25d-story làm cho mình 1 video kể chuyện 2.5D dài khoảng 85 giây về Thầy giáo Nguyễn Ngọc Ký. Tự kiểm chứng sự kiện, tạo giọng đọc, dựng cảnh, duyệt ảnh proof và xuất bản đầy đủ MP4 + cover + metadata.',
      },
    ],
    packageMeta: buildPackage('diorama-25d-story', 'v2.0'),
    updatedAt: '2026-12-18',
  },
  {
    id: 'bento-kinetic-promo',
    slug: 'bento-kinetic-promo',
    title: 'Bento Kinetic Promo',
    tagline:
      'Biến 1 câu giới thiệu thương hiệu hoặc sản phẩm thành video promo dọc 1080×1920 mượt 60fps phong cách Apple / Swiss Dot-Grid + Thẻ Bento bóng kính và Beat 120 BPM.',
    description:
      'Xưởng tự động dựng trọn gói video promo dọc 9:16 (60fps, 18 đến 26 giây) phong cách Apple / Swiss Dot-Grid kết hợp thẻ Bento tím mận bóng kính, chữ động Kinetic Typography, cây checklist 5 nhánh, hiệu ứng motion blur và giọng đọc tiếng Việt chuẩn -14 LUFS. Đóng gói độc lập 52 tệp gồm engine 60fps, 10 font Be Vietnam Pro ngoại tuyến, 23 UI SFX CC0, bộ tạo beat 120 BPM và công cụ tách nền studio.',
    category: 'video',
    categoryLabel: 'Video & Media',
    tags: ['9:16', '60fps', 'Bento UI', 'Kinetic Type', 'Promo', 'Reels', 'TikTok'],
    compatibleAgents: ['antigravity', 'claude-code', 'cursor', 'codex'],
    requirements: [
      'Python 3.10+ (tích hợp sẵn scripts/setup_env.ps1 cài đặt 1 lần)',
      'FFmpeg, Playwright Chromium và edge-tts >= 7.4.2',
      'Hỗ trợ đổi bảng màu thương hiệu, dùng beat riêng hoặc ảnh chân dung thật',
    ],
    costLabel: 'Miễn phí 100% Local (MIT / OFL / CC0)',
    license: 'MIT / SIL OFL / CC0',
    highlights: [
      'Đóng gói trọn bộ 52 tệp độc lập gồm engine chuyển động 60fps spring/blur, 10 file font Be Vietnam Pro (300 đến 900 kèm Italic) và 23 hiệu ứng UI SFX chuẩn CC0.',
      'Tích hợp sẵn bộ tổng hợp beat groove 120 BPM cùng trình dựng giọng đọc tiếng Việt tự động căn mốc từng từ và chuẩn hóa âm thanh -14.0 LUFS.',
      'Kèm script prepare_cutout.py tách nền sạch viền lên màu B&W studio cho cảnh kẹp chữ, duyệt Proof Gate 12 khung hình và kiểm định 60fps tự động.',
    ],
    workflowSteps: [
      'Chạy scripts/setup_env.ps1 một lần duy nhất trên máy mới để cài đủ thư viện.',
      'Viết kịch bản 8 nhịp kèm cây checklist 5 nhánh và mốc hiệu ứng âm thanh UI.',
      'Dựng âm thanh 120 BPM + giọng đọc tiếng Việt + 53 điểm SFX chuẩn -14.0 LUFS.',
      'Tạo sân khấu 60fps với nền lưới chấm Swiss, thẻ Bento bóng kính và kiểm duyệt 12 khung hình Proof Gate.',
      'Render video Master 1080×1920 @ 60fps BT.709, ảnh bìa Cover, tệp SRT, Metadata và vượt qua cổng QA tự động.',
    ],
    videos: [
      {
        id: 'lai-kep-master',
        title: 'Output thực tế (1080×1920 · 60fps): 10 Triệu Thành Hơn 174 Triệu? Sức Mạnh Của Lãi Kép',
        url: '/videos/lai_kep_master.mp4',
        posterUrl: '/videos/lai_kep_master.webp',
        aspectRatio: '9:16',
        durationSec: 47.5,
        inputSummary: '1 câu prompt giải thích sức mạnh lãi kép (10 triệu thành 174,5 triệu sau 30 năm ở mức 10%/năm)',
        promptUsed:
          'Dùng skill bento-kinetic-promo dựng video dọc 60fps giải thích Sức Mạnh Của Lãi Kép: từ 10 triệu đồng ban đầu tăng trưởng thành hơn 174,5 triệu sau 30 năm (giả định 10%/năm) với biểu đồ tăng trưởng, vòng lặp tái đầu tư, giọng đọc tiếng Việt và beat 120 BPM.',
      },
    ],
    packageMeta: buildPackage('bento-kinetic-promo', 'v1.0'),
    updatedAt: '2026-12-19',
  },
]
