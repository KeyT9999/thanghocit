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
  { id: '3d-voxel', label: '3D & Voxel' },
  { id: '25d-diorama', label: '2.5D & Diorama' },
  { id: '2d-cartoon', label: '2D & Minh họa' },
  { id: 'motion-promo', label: 'Motion & Promo' },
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
    category: '25d-diorama',
    categoryLabel: '2.5D & Diorama',
    tags: ['V1', '9:16', 'Diorama 2.5D', 'Three.js', 'TikTok', 'Shorts', 'Reels', 'Tiếng Việt'],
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
    category: 'motion-promo',
    categoryLabel: 'Motion & Promo',
    tags: ['V2', '9:16', '60fps', 'Bento UI', 'Kinetic Type', 'Promo', 'Reels', 'TikTok'],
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
  {
    id: 'voxel-blocky-tech-skit',
    slug: 'voxel-blocky-tech-skit',
    title: 'Voxel Blocky Tech Skit',
    tagline:
      'Tiểu phẩm hài công nghệ 3D khối vuông kiểu Roblox trong phòng ngủ với biểu cảm khuôn mặt CanvasTexture, màn hình laptop động và phụ đề karaoke nền tối.',
    description:
      'Xưởng tự động dựng video dọc 9:16 (1080×1920, 30fps, BT.709, -14 LUFS) phong cách 3D Blocky Voxel bằng Three.js ngoại tuyến. Tích hợp nhân vật biểu cảm 2D vẽ động, màn hình laptop phát sáng, thẻ punch-card đen đỏ giật nhịp và phụ đề karaoke vàng xanh rõ nét.',
    category: '3d-voxel',
    categoryLabel: '3D & Voxel',
    tags: ['V3', '9:16', '30fps', '3D Voxel', 'Roblox Style', 'Comedy Skit', 'Three.js'],
    compatibleAgents: ['antigravity', 'claude-code', 'cursor', 'codex'],
    requirements: [
      'Python 3.10+ (tích hợp sẵn scripts/setup_env.ps1 cài đặt 1 lần)',
      'FFmpeg, Playwright Chromium và edge-tts >= 7.4.2',
      'Chạy 100% cục bộ bằng Three.js ngoại tuyến',
    ],
    costLabel: 'Miễn phí 100% Local (MIT / CC0)',
    license: 'All-in-One CC0 Assets',
    highlights: [
      'Đóng gói 50 tệp độc lập với engine Three.js 3D blocky, phòng ngủ ánh sáng tương phản và bàn phím cơ sinh động.',
      'Biểu cảm gương mặt 2D vẽ qua CanvasTexture thay đổi theo từng nhịp thoại cùng thẻ punch-card đen/đỏ nhấn cú twist.',
      'Chuẩn phát sóng 1080×1920 @ 30fps BT.709 và âm lượng -14.01 LUFS vượt qua đủ 16 cổng QA tự động.',
    ],
    workflowSteps: [
      'Cài môi trường 1 lần bằng scripts/setup_env.ps1.',
      'Viết kịch bản tiểu phẩm ngắn 25 đến 30 giây theo cấu trúc đặt vấn đề và cú twist.',
      'Tạo giọng đọc tiếng Việt, nhạc nền và hiệu ứng SFX tự động chuẩn -14 LUFS.',
      'Render sân khấu 3D Voxel + kiểm tra lưới khung hình Proof Gate.',
      'Xuất bản MP4 1080×1920 @ 30fps BT.709 kèm kiểm định broadcast QA.',
    ],
    videos: [
      {
        id: 'video3-voxel-blocky-tech-skit',
        title: 'Output thực tế (1080×1920 · 30fps): Vì sao gõ phím cơ 3 triệu vẫn tê cổ tay?',
        url: '/videos/Video3-voxel-blocky-tech-skit-master.mp4',
        posterUrl: '/videos/Video3-voxel-blocky-tech-skit-master.webp',
        aspectRatio: '9:16',
        durationSec: 26.97,
        inputSummary: '3D Blocky Voxel Skit · -14.01 LUFS · 26.97s',
        promptUsed:
          'Dùng skill voxel-blocky-tech-skit dựng tiểu phẩm hài 3D blocky dài ~27 giây chủ đề: "Vì sao gõ phím cơ 3 triệu vẫn tê cổ tay?" kèm biểu cảm đổ mồ hôi, thẻ punch-card và phụ đề karaoke tiếng Việt.',
      },
    ],
    packageMeta: buildPackage('voxel-blocky-tech-skit', 'v1.0'),
    updatedAt: '2026-12-20',
  },
  {
    id: 'ink-cartoon-explainer',
    slug: 'ink-cartoon-explainer',
    title: 'Ink Cartoon Explainer',
    tagline:
      'Hoạt hình 2D nét mực đen dày kiểu truyện tranh giải thích kiến thức đời sống cùng cậu bé tạp dề xanh, bot đồng cổ điển và bà cụ cầm kính lúp.',
    description:
      'Xưởng video dọc 9:16 (1080×1920, 30fps CFR, BT.709, -14 LUFS) phong cách hoạt hình 2D nét mực đen đậm nổi bật. Kết hợp bối cảnh xưởng xanh đá, sân khấu nhà hát, băng rôn nổ comic màu vàng và phụ đề viên thuốc trắng chữ hoa rõ ràng.',
    category: '2d-cartoon',
    categoryLabel: '2D & Minh họa',
    tags: ['V4', '9:16', '30fps', '2D Cartoon', 'Explainer', 'Comic'],
    compatibleAgents: ['antigravity', 'claude-code', 'cursor', 'codex'],
    requirements: [
      'Python 3.10+ (tích hợp sẵn scripts/setup_env.ps1 cài đặt 1 lần)',
      'FFmpeg, Playwright Chromium và edge-tts >= 7.4.2',
      'Không cần phần mềm vẽ hay API trả phí',
    ],
    costLabel: 'Miễn phí 100% Local (MIT / CC0)',
    license: 'All-in-One CC0 Assets',
    highlights: [
      'Trọn bộ 49 tệp gồm hệ nhân vật chibi nét mực đen dày (thợ nhỏ đeo tạp dề xanh cài bút chì, robot đồng, bà cụ kính lúp).',
      'Hiệu ứng comic burst vàng và phụ đề pill trắng in hoa dễ đọc trên màn hình điện thoại.',
      'Đạt chuẩn phát sóng 1080×1920 @ 30fps BT.709 và âm lượng -14.01 LUFS.',
    ],
    workflowSteps: [
      'Cài môi trường 1 lần bằng scripts/setup_env.ps1.',
      'Soạn kịch bản giải thích nhanh 25 đến 30 giây chia từng cảnh trực quan.',
      'Sinh giọng đọc, SFX và trộn âm thanh chuẩn -14 LUFS.',
      'Dựng cảnh hoạt hình 2D nét mực dày và duyệt Proof Gate.',
      'Render MP4 1080×1920 @ 30fps và vượt kiểm định QA.',
    ],
    videos: [
      {
        id: 'video4-ink-cartoon-explainer',
        title: 'Output thực tế (1080×1920 · 30fps): Vì sao tủ lạnh để sát tường ngốn gấp đôi điện?',
        url: '/videos/Video4-ink-cartoon-explainer-master.mp4',
        posterUrl: '/videos/Video4-ink-cartoon-explainer-master.webp',
        aspectRatio: '9:16',
        durationSec: 26.67,
        inputSummary: '2D Ink Cartoon Explainer · -14.01 LUFS · 26.67s',
        promptUsed:
          'Dùng skill ink-cartoon-explainer dựng video giải thích 2D nét mực đen dày dài ~27 giây: "Vì sao tủ lạnh để sát tường ngốn gấp đôi điện?" với banner comic vàng và phụ đề pill trắng.',
      },
    ],
    packageMeta: buildPackage('ink-cartoon-explainer', 'v1.0'),
    updatedAt: '2026-12-20',
  },
  {
    id: 'palace-satire-story',
    slug: 'palace-satire-story',
    title: 'Palace Satire Story',
    tagline:
      'Kể chuyện châm biếm phong cách cung đình Việt Nam vector với cột son, ngai vàng, quan mũ cánh chuồn, lính gác giáp trụ và phụ đề karaoke viền vàng.',
    description:
      'Studio dựng video dọc 9:16 (1080×1920, 30fps CFR, BT.709, -14 LUFS) mang đậm chất cổ trang hài hước. Gồm đại điện cột đỏ sơn son, thuyền sen hoàng hôn, đèn hải đăng đêm quét sáng, bảng chương giấy dó chấm đỏ và phụ đề karaoke vàng rực.',
    category: '2d-cartoon',
    categoryLabel: '2D & Minh họa',
    tags: ['V5', '9:16', '30fps', 'Vector', 'Satire', 'Cung Đình'],
    compatibleAgents: ['antigravity', 'claude-code', 'cursor', 'codex'],
    requirements: [
      'Python 3.10+ (tích hợp sẵn scripts/setup_env.ps1 cài đặt 1 lần)',
      'FFmpeg, Playwright Chromium và edge-tts >= 7.4.2',
      'Hoạt động độc lập 100% ngoại tuyến',
    ],
    costLabel: 'Miễn phí 100% Local (MIT / CC0)',
    license: 'All-in-One CC0 Assets',
    highlights: [
      '49 tệp đóng gói trọn bộ cảnh đại điện cột son, ngai vàng, hồ sen hoàng hôn và tạo hình hoàng đế/quan lại châm biếm.',
      'Chuyển cảnh mượt bằng bảng chương giấy dó chấm đỏ cực hợp kể chuyện công sở/đời sống theo lối cổ trang.',
      'Chuẩn hóa âm thanh -14.01 LUFS, phụ đề karaoke tiếng Việt rõ dấu.',
    ],
    workflowSteps: [
      'Cài môi trường bằng scripts/setup_env.ps1.',
      'Viết kịch bản xử án hài hước dài khoảng 25 giây.',
      'Dựng lời thoại, nhạc nền và SFX chuẩn -14 LUFS.',
      'Phối cảnh vector cung đình và kiểm duyệt Proof Gate.',
      'Xuất bản MP4 1080×1920 @ 30fps BT.709.',
    ],
    videos: [
      {
        id: 'video5-palace-satire-story',
        title: 'Output thực tế (1080×1920 · 30fps): Triều đình xử án: Kẻ ăn trộm Wi-Fi lúc 10h đêm',
        url: '/videos/Video5-palace-satire-story-master.mp4',
        posterUrl: '/videos/Video5-palace-satire-story-master.webp',
        aspectRatio: '9:16',
        durationSec: 25.57,
        inputSummary: 'Palace Satire Story · -14.01 LUFS · 25.57s',
        promptUsed:
          'Dùng skill palace-satire-story làm video châm biếm cung đình dài ~26 giây: "Triều đình xử án: Kẻ ăn trộm Wi-Fi lúc 10h đêm" kèm ngai vàng, hoàng đế cầm điện thoại LAG và phụ đề karaoke viền vàng.',
      },
    ],
    packageMeta: buildPackage('palace-satire-story', 'v1.0'),
    updatedAt: '2026-12-20',
  },
  {
    id: 'pcb-isometric-tech',
    slug: 'pcb-isometric-tech',
    title: 'PCB Isometric Tech',
    tagline:
      'Video giải thích phần cứng 3D góc isometric trên bo mạch chủ xanh navy với đường mạch đồng vàng phát sáng, GPU/heatsink/RAM 3D và HUD thông số kính mờ.',
    description:
      'Studio Three.js 3D isometric chuyên sâu công nghệ dọc 9:16 (1080×1920, 30fps BT.709, -14 LUFS). Camera lướt liền mạch 0 cú cắt qua bo mạch tối màu, đường mạch đồng tránh va chạm, via xung sáng, cụm GPU/tản nhiệt/RAM/VRM 3D và pin chú thích 3D-to-2D.',
    category: '3d-voxel',
    categoryLabel: '3D & Voxel',
    tags: ['V6', '9:16', '30fps', '3D PCB', 'Hardware', 'Three.js', 'Tech'],
    compatibleAgents: ['antigravity', 'claude-code', 'cursor', 'codex'],
    requirements: [
      'Python 3.10+ (tích hợp sẵn scripts/setup_env.ps1 cài đặt 1 lần)',
      'FFmpeg, Playwright Chromium và edge-tts >= 7.4.2',
      'Tích hợp sẵn Three.js và font Be Vietnam Pro ngoại tuyến',
    ],
    costLabel: 'Miễn phí 100% Local (MIT / CC0)',
    license: 'All-in-One CC0 Assets',
    highlights: [
      '50 tệp đóng gói camera lướt 0-cut trên PCB 3D tối màu với đường đồng vàng phát xung và cụm linh kiện GPU/VRM nổi khối.',
      'HUD thông số kính mờ (FPS, nhiệt độ, công suất) và đường chỉ dẫn 3D-to-2D tự bám theo linh kiện.',
      'Nhạc nền cyber_pcb tự sinh đồng bộ và vượt chuẩn 16 cổng QA ở -14.01 LUFS.',
    ],
    workflowSteps: [
      'Cài môi trường bằng scripts/setup_env.ps1.',
      'Lên kịch bản giải thích kỹ thuật phần cứng/hệ thống 25 đến 30 giây.',
      'Sinh giọng đọc, nhạc nền cyber_pcb và SFX chuẩn -14 LUFS.',
      'Dựng đường bay camera 3D trên PCB và kiểm tra Proof Gate.',
      'Render MP4 1080×1920 @ 30fps BT.709 và xác nhận QA.',
    ],
    videos: [
      {
        id: 'video6-pcb-isometric-tech',
        title: 'Output thực tế (1080×1920 · 30fps): Vì sao laptop gaming tụt FPS đột ngột?',
        url: '/videos/Video6-pcb-isometric-tech-master.mp4',
        posterUrl: '/videos/Video6-pcb-isometric-tech-master.webp',
        aspectRatio: '9:16',
        durationSec: 27.47,
        inputSummary: '3D Isometric PCB Tech · -14.01 LUFS · 27.47s',
        promptUsed:
          'Dùng skill pcb-isometric-tech dựng video 3D bo mạch chủ giải thích "Vì sao laptop gaming tụt FPS đột ngột?" với GPU quạt kép, cảnh báo tụt từ 120 xuống 30 FPS và HUD kính mờ.',
      },
    ],
    packageMeta: buildPackage('pcb-isometric-tech', 'v1.0'),
    updatedAt: '2026-12-20',
  },
  {
    id: 'ukiyoe-scroll-explainer',
    slug: 'ukiyoe-scroll-explainer',
    title: 'Ukiyo-e Scroll Explainer',
    tagline:
      'Giải thích lịch sử và khoa học phong cách tranh khắc gỗ Đông Á Ukiyo-e cuộn parallax với mặt trời đỏ thắm, mây viền vàng, học sĩ mở cuộn giấy dó và nhạc ngũ cung.',
    description:
      'Xưởng video dọc 9:16 (1080×1920, 30fps BT.709, -14 LUFS) mô phỏng nghệ thuật tranh khắc gỗ Ukiyo-e. Đan xen nền hoàng hôn cam san hô (#ECA68B) và đêm xanh Phổ (#152445), mặt trời đỏ (#C9362C), vân giấy washi, cổng Torii, thuyền sông và nhạc thiền ngũ cung.',
    category: '2d-cartoon',
    categoryLabel: '2D & Minh họa',
    tags: ['V7', '9:16', '30fps', 'Ukiyo-e', 'Parallax', 'History', 'Woodblock'],
    compatibleAgents: ['antigravity', 'claude-code', 'cursor', 'codex'],
    requirements: [
      'Python 3.10+ (tích hợp sẵn scripts/setup_env.ps1 cài đặt 1 lần)',
      'FFmpeg, Playwright Chromium và edge-tts >= 7.4.2',
      'Đóng gói trọn bộ vân giấy, font tiếng Việt và nhạc ngũ cung',
    ],
    costLabel: 'Miễn phí 100% Local (MIT / CC0)',
    license: 'All-in-One CC0 Assets',
    highlights: [
      '49 tệp hoàn chỉnh với bảng màu tương phản hoàng hôn cam san hô và đêm xanh Phổ, vân giấy washi phủ toàn khung.',
      'Hoạt họa cuộn giấy dó, mây viền vàng, núi nhiều lớp parallax, đèn dầu và cá chép vượt sóng.',
      'Nhạc nền ukiyoe_zen ngũ cung hòa cùng giọng đọc -14.01 LUFS vượt 16 cổng QA.',
    ],
    workflowSteps: [
      'Cài môi trường bằng scripts/setup_env.ps1.',
      'Xây dựng kịch bản kể chuyện lịch sử/kiến thức cổ truyền ~27 giây.',
      'Trộn giọng đọc, nhạc ngũ cung ukiyoe_zen và SFX chuẩn -14 LUFS.',
      'Dựng lớp parallax cuộn tranh khắc gỗ và duyệt Proof Gate.',
      'Xuất bản MP4 1080×1920 @ 30fps BT.709.',
    ],
    videos: [
      {
        id: 'video7-ukiyoe-scroll-explainer',
        title: 'Output thực tế (1080×1920 · 30fps): Bí ẩn gỗ lim ngâm bùn 300 năm hóa đá',
        url: '/videos/Video7-ukiyoe-scroll-explainer-master.mp4',
        posterUrl: '/videos/Video7-ukiyoe-scroll-explainer-master.webp',
        aspectRatio: '9:16',
        durationSec: 27.17,
        inputSummary: 'Ukiyo-e Woodblock Scroll · -14.01 LUFS · 27.17s',
        promptUsed:
          'Dùng skill ukiyoe-scroll-explainer dựng video tranh khắc gỗ parallax dài ~27 giây: "Bí ẩn gỗ lim ngâm bùn 300 năm hóa đá" với cuộn giấy dó, nền đêm xanh Phổ và nhạc ngũ cung.',
      },
    ],
    packageMeta: buildPackage('ukiyoe-scroll-explainer', 'v1.0'),
    updatedAt: '2026-12-20',
  },
  {
    id: 'lowpoly-neon-workshop',
    slug: 'lowpoly-neon-workshop',
    title: 'Low-Poly Neon Workshop',
    tagline:
      'Xưởng sáng tạo 3D low-poly tường gạch đỏ ánh neon cyan/magenta với nhân vật lập trình viên, màn hình code chạy sống, quả cầu phát sáng và cảnh cưỡi Vespa đêm.',
    description:
      'Studio Three.js 3D low-poly dọc 9:16 (1080×1920, 30fps BT.709, -14 LUFS) mang không khí xưởng dev đêm cực chất. Tích hợp bảng đèn neon phát sáng (THREE.JS, SHADER, RENDER), màn hình code động, camera trượt trên rail, xe Vespa hồng rực chạy đêm và nhạc synth 120 BPM.',
    category: '3d-voxel',
    categoryLabel: '3D & Voxel',
    tags: ['V8', '9:16', '30fps', 'Low-Poly 3D', 'Neon', 'Three.js', 'Coding'],
    compatibleAgents: ['antigravity', 'claude-code', 'cursor', 'codex'],
    requirements: [
      'Python 3.10+ (tích hợp sẵn scripts/setup_env.ps1 cài đặt 1 lần)',
      'FFmpeg, Playwright Chromium và edge-tts >= 7.4.2',
      'Đóng gói đầy đủ Three.js, font Be Vietnam Pro và nhạc synth',
    ],
    costLabel: 'Miễn phí 100% Local (MIT / CC0)',
    license: 'All-in-One CC0 Assets',
    highlights: [
      '50 tệp với bối cảnh garage tường gạch đỏ, biển neon phát sáng, màn hình code chạy thật và quả cầu năng lượng có vòng xoay cyan.',
      'Chuyển cảnh sang đường cao tốc đêm trên chiếc Vespa hồng cực bắt mắt cùng phụ đề trắng tối giản.',
      'Nhạc neon_synth 120 BPM chuẩn -14.00 LUFS vượt đủ 16 cổng QA.',
    ],
    workflowSteps: [
      'Cài môi trường bằng scripts/setup_env.ps1.',
      'Soạn kịch bản công nghệ/lập trình sáng tạo dài ~28 giây.',
      'Tạo giọng đọc, nhạc nền neon_synth 120 BPM và SFX chuẩn -14 LUFS.',
      'Dựng sân khấu xưởng neon 3D + đường chạy Vespa đêm, kiểm duyệt Proof Gate.',
      'Render MP4 1080×1920 @ 30fps BT.709.',
    ],
    videos: [
      {
        id: 'video8-lowpoly-neon-workshop',
        title: 'Output thực tế (1080×1920 · 30fps): Dựng 3D web bằng code nhẹ gấp 100 lần video',
        url: '/videos/Video8-lowpoly-neon-workshop-master.mp4',
        posterUrl: '/videos/Video8-lowpoly-neon-workshop-master.webp',
        aspectRatio: '9:16',
        durationSec: 28.53,
        inputSummary: '3D Low-Poly Neon Workshop · -14.00 LUFS · 28.53s',
        promptUsed:
          'Dùng skill lowpoly-neon-workshop dựng video 3D xưởng neon dài ~28 giây: "Dựng 3D web bằng code nhẹ gấp 100 lần video" kèm màn hình code Three.js chạy trực tiếp và nhạc neon synth 120 BPM.',
      },
    ],
    packageMeta: buildPackage('lowpoly-neon-workshop', 'v1.0'),
    updatedAt: '2026-12-20',
  },
  {
    id: 'attic-diorama-cutout',
    slug: 'attic-diorama-cutout',
    title: 'Attic Diorama Cutout',
    tagline:
      'Kể chuyện ấm cúng trong căn phòng gác mái gỗ 2.5D với nhân vật cắt giấy viền dày, tia sáng đèn bàn volumetric, hạt bụi bay và màn hình phân tích.',
    description:
      'Studio sản xuất video dọc 9:16 (1080×1920, 30fps, BT.709, -14 LUFS) tái hiện căn gác mái gỗ ấm áp đầy chiều sâu. Nổi bật với luồng sáng xuyên cửa sổ sao trời, hạt bụi trôi lơ lửng, màn hình TV biểu đồ động và lời kể tiếng Việt gần gũi.',
    category: '25d-diorama',
    categoryLabel: '2.5D & Diorama',
    tags: ['V9', '9:16', '30fps', '2.5D Attic', 'Cozy', 'Storytelling'],
    compatibleAgents: ['antigravity', 'claude-code', 'cursor', 'codex'],
    requirements: [
      'Python 3.10+ (tích hợp sẵn scripts/setup_env.ps1 cài đặt 1 lần)',
      'FFmpeg, Playwright Chromium và edge-tts >= 7.4.2',
      'Chạy 100% cục bộ không cần công cụ dựng ngoài',
    ],
    costLabel: 'Miễn phí 100% Local (MIT / CC0)',
    license: 'All-in-One CC0 Assets',
    highlights: [
      '50 tệp tích hợp căn gác mái gỗ 2.5D có tia sáng đèn bàn volumetric, cửa sổ trời sao và hạt bụi bay theo thời gian thực.',
      'Nhân vật 2D cutout viền dày tương tác mượt cùng đạo cụ máy quay, bàn làm việc và màn hình số liệu.',
      'Âm thanh đạt chuẩn -13.97 LUFS kèm kiểm định broadcast QA đầy đủ.',
    ],
    workflowSteps: [
      'Cài môi trường bằng scripts/setup_env.ps1.',
      'Lên kịch bản kể chuyện sáng tạo/hậu trường dài ~28 giây.',
      'Dựng giọng đọc, nhạc nền nhẹ và SFX chuẩn -14 LUFS.',
      'Bố trí đạo cụ gác mái 2.5D, ánh sáng volumetric và kiểm tra Proof Gate.',
      'Xuất bản MP4 1080×1920 @ 30fps BT.709.',
    ],
    videos: [
      {
        id: 'video9-attic-diorama-cutout',
        title: 'Output thực tế (1080×1920 · 30fps): Căn phòng gác mái 3m² dựng bằng 1 file code',
        url: '/videos/Video9-attic-diorama-cutout-master.mp4',
        posterUrl: '/videos/Video9-attic-diorama-cutout-master.webp',
        aspectRatio: '9:16',
        durationSec: 27.83,
        inputSummary: '2.5D Attic Diorama Cutout · -13.97 LUFS · 27.83s',
        promptUsed:
          'Dùng skill attic-diorama-cutout dựng video gác mái 2.5D ấm cúng dài ~28 giây: "Căn phòng gác mái 3m² dựng bằng 1 file code" với ánh sáng đèn bàn volumetric và hiệu ứng hạt bụi bay.',
      },
    ],
    packageMeta: buildPackage('attic-diorama-cutout', 'v1.0'),
    updatedAt: '2026-12-20',
  },
  {
    id: 'minecraft-dialogue-skit',
    slug: 'minecraft-dialogue-skit',
    title: 'Minecraft Dialogue Skit',
    tagline:
      'Tiểu phẩm đối thoại 3D khối pixel kiểu Minecraft giữa 2 nhân vật với bong bóng thoại avatar động phía trên, biển gỗ và rương đạo cụ ở giữa.',
    description:
      'Studio dựng video dọc 9:16 (1080×1920, 30fps, BT.709, -14 LUFS) phong cách đối thoại voxel Minecraft cực bắt mắt. Hai nhân vật pixel biểu cảm sinh động, khung bong bóng thoại HUD gắn avatar trực tiếp, biển hiệu gỗ và phụ đề karaoke tiếng Việt.',
    category: '3d-voxel',
    categoryLabel: '3D & Voxel',
    tags: ['V10', '9:16', '30fps', 'Minecraft', 'Dialogue Skit', 'Voxel 3D'],
    compatibleAgents: ['antigravity', 'claude-code', 'cursor', 'codex'],
    requirements: [
      'Python 3.10+ (tích hợp sẵn scripts/setup_env.ps1 cài đặt 1 lần)',
      'FFmpeg, Playwright Chromium và edge-tts >= 7.4.2',
      'Hỗ trợ 2 giọng đối thoại phân vai tự động',
    ],
    costLabel: 'Miễn phí 100% Local (MIT / CC0)',
    license: 'All-in-One CC0 Assets',
    highlights: [
      '50 tệp gồm 2 nhân vật pixel biểu cảm 3D, bong bóng thoại HUD hiển thị đúng avatar người đang nói.',
      'Đạo cụ trung tâm thay đổi linh hoạt trên bệ gỗ kèm biển hiệu Minecraft ghi tiêu đề nhấn mạnh cú chốt.',
      'Phối hợp nhịp thoại đối đáp gọn gàng, âm lượng chuẩn -14.02 LUFS.',
    ],
    workflowSteps: [
      'Cài môi trường bằng scripts/setup_env.ps1.',
      'Viết kịch bản đối đáp 2 vai ngắn gọn ~24 giây.',
      'Tạo giọng đọc phân vai, ghép SFX và chuẩn hóa -14 LUFS.',
      'Dựng cảnh voxel Minecraft, kiểm tra avatar HUD qua Proof Gate.',
      'Render MP4 1080×1920 @ 30fps BT.709.',
    ],
    videos: [
      {
        id: 'video10-minecraft-dialogue-skit',
        title: 'Output thực tế (1080×1920 · 30fps): Hai dev cãi nhau: Web đẹp mà vẫn 0 đơn',
        url: '/videos/Video10-minecraft-dialogue-skit-master.mp4',
        posterUrl: '/videos/Video10-minecraft-dialogue-skit-master.webp',
        aspectRatio: '9:16',
        durationSec: 24.34,
        inputSummary: '3D Minecraft Dialogue Skit · -14.02 LUFS · 24.34s',
        promptUsed:
          'Dùng skill minecraft-dialogue-skit dựng màn tranh luận 3D voxel dài ~24 giây: "Hai dev cãi nhau: Web đẹp mà vẫn 0 đơn" kèm bong bóng thoại avatar pixel và biển gỗ.',
      },
    ],
    packageMeta: buildPackage('minecraft-dialogue-skit', 'v1.0'),
    updatedAt: '2026-12-20',
  },
  {
    id: 'paper-cutout-stack',
    slug: 'paper-cutout-stack',
    title: 'Paper Cutout Stack',
    tagline:
      'Giải thích quy trình nhiều tầng phong cách cắt giấy thủ công South-Park với tường chấm bi, sàn bìa sóng, đèn thả ánh đỏ và tiêu đề băng keo vàng.',
    description:
      'Xưởng video dọc 9:16 (1080×1920, 30fps, BT.709, -14 LUFS) mang cảm giác thủ công giấy màu xếp lớp cực kỳ dễ thương. Nền tường craft chấm bi, sàn carton gợn sóng, nhân vật nhún nhảy dẫn chuyện, nhãn băng keo vàng dán nghiêng và phụ đề dải giấy trắng.',
    category: '2d-cartoon',
    categoryLabel: '2D & Minh họa',
    tags: ['V11', '9:16', '30fps', 'Paper Cutout', 'South-Park Style', 'Craft'],
    compatibleAgents: ['antigravity', 'claude-code', 'cursor', 'codex'],
    requirements: [
      'Python 3.10+ (tích hợp sẵn scripts/setup_env.ps1 cài đặt 1 lần)',
      'FFmpeg, Playwright Chromium và edge-tts >= 7.4.2',
      'Không cần tài nguyên ngoài hay ảnh stock',
    ],
    costLabel: 'Miễn phí 100% Local (MIT / CC0)',
    license: 'All-in-One CC0 Assets',
    highlights: [
      '49 tệp tái tạo trọn vẹn chất liệu giấy màu xếp lớp, bóng đổ cứng, sàn bìa sóng và đèn thả spotlight.',
      'Rất phù hợp để minh họa quy trình 3 đến 5 tầng, sơ đồ hóa thói quen hoặc tối ưu công việc.',
      'Đạt chuẩn âm lượng -14.01 LUFS và xuất bản 1080×1920 @ 30fps BT.709.',
    ],
    workflowSteps: [
      'Cài môi trường bằng scripts/setup_env.ps1.',
      'Chia nội dung thành mô hình xếp tầng trực quan (ví dụ 4 tầng).',
      'Dựng giọng đọc tiếng Việt, nhạc nền vui tươi và SFX giấy.',
      'Phối cảnh cắt giấy xếp tầng và duyệt Proof Gate.',
      'Render MP4 1080×1920 @ 30fps BT.709.',
    ],
    videos: [
      {
        id: 'video11-paper-cutout-stack',
        title: 'Output thực tế (1080×1920 · 30fps): 4 tầng pha cà phê từ 5 phút xuống 40 giây',
        url: '/videos/Video11-paper-cutout-stack-master.mp4',
        posterUrl: '/videos/Video11-paper-cutout-stack-master.webp',
        aspectRatio: '9:16',
        durationSec: 26.0,
        inputSummary: '2D Paper Cutout Stack · -14.01 LUFS · 26.00s',
        promptUsed:
          'Dùng skill paper-cutout-stack dựng video cắt giấy xếp tầng dài ~26 giây: "4 tầng pha cà phê từ 5 phút xuống 40 giây" với băng keo vàng dán nghiêng và nhân vật dẫn chuyện.',
      },
    ],
    packageMeta: buildPackage('paper-cutout-stack', 'v1.0'),
    updatedAt: '2026-12-20',
  },
  {
    id: 'sketchnote-notebook-guide',
    slug: 'sketchnote-notebook-guide',
    title: 'Sketchnote Notebook Guide',
    tagline:
      'Sổ tay ghi chép vẽ tay bằng Rough.js rung nét 6fps, tiêu đề băng dính vàng, vòng tròn bút cam, dấu mộc cao su và nhân vật que trên nền bàn học ấm áp.',
    description:
      'Studio video dọc 9:16 (1080×1920, 30fps, BT.709, -14 LUFS) mô phỏng cuốn sổ sketchnote thật. Kết hợp thư viện Rough.js ngoại tuyến rung nét cố định 6fps, font Patrick Hand + Be Vietnam Pro, SFX bút chì/lật giấy/đóng dấu và nhạc nền Rhodes thư giãn.',
    category: '2d-cartoon',
    categoryLabel: '2D & Minh họa',
    tags: ['V12', '9:16', '30fps', 'Sketchnote', 'Rough.js', 'Notebook', 'Study'],
    compatibleAgents: ['antigravity', 'claude-code', 'cursor', 'codex'],
    requirements: [
      'Python 3.10+ (tích hợp sẵn scripts/setup_env.ps1 cài đặt 1 lần)',
      'FFmpeg, Playwright Chromium và edge-tts >= 7.4.2',
      'Đóng gói sẵn Rough.js, font Patrick Hand và Be Vietnam Pro',
    ],
    costLabel: 'Miễn phí 100% Local (MIT / CC0)',
    license: 'All-in-One CC0 Assets',
    highlights: [
      '51 tệp tích hợp hiệu ứng line-boil 6fps tự nhiên như vẽ tay từng khung hình trên giấy kẻ ô vuông.',
      'Đầy đủ đạo cụ bàn học (tẩy, bút chì, cốc bút), băng dính giấy vàng và hiệu ứng đóng dấu mộc.',
      'Nhạc nền học tập Rhodes ấm áp kèm tiếng bút/giấy CC0 đạt chuẩn -14.03 LUFS.',
    ],
    workflowSteps: [
      'Cài môi trường bằng scripts/setup_env.ps1.',
      'Chia bài hướng dẫn thành 3 bước ngắn gọn dễ ghi nhớ.',
      'Dựng giọng đọc, SFX bút chì/giấy và nhạc nền Rhodes.',
      'Bố cục trang sổ Rough.js, kiểm tra căn chữ qua Proof Gate.',
      'Render MP4 1080×1920 @ 30fps BT.709.',
    ],
    videos: [
      {
        id: 'video12-sketchnote-notebook-guide',
        title: 'Output thực tế (1080×1920 · 30fps): Quy tắc 3-3-3 ghi chép chống quên mọi cuộc họp',
        url: '/videos/Video12-sketchnote-notebook-guide-master.mp4',
        posterUrl: '/videos/Video12-sketchnote-notebook-guide-master.webp',
        aspectRatio: '9:16',
        durationSec: 24.7,
        inputSummary: 'Rough.js Sketchnote Guide · -14.03 LUFS · 24.70s',
        promptUsed:
          'Dùng skill sketchnote-notebook-guide dựng video sổ tay vẽ tay Rough.js dài ~25 giây: "Quy tắc 3-3-3 ghi chép chống quên mọi cuộc họp" kèm băng dính vàng và hiệu ứng đóng dấu.',
      },
    ],
    packageMeta: buildPackage('sketchnote-notebook-guide', 'v1.0'),
    updatedAt: '2026-12-20',
  },
  {
    id: 'mascot-cat-tutorial',
    slug: 'mascot-cat-tutorial',
    title: 'Mascot Cat Tutorial',
    tagline:
      'Mèo cam đeo kính tròn hướng dẫn thủ thuật qua 4 bối cảnh Three.js ấm cúng, kết hợp minh họa giao diện laptop, khung chọn vùng và nhạc ukulele tươi vui.',
    description:
      'Studio video hướng dẫn 2.5D Three.js dọc 9:16 (1080×1920, 30fps, BT.709, -14 LUFS) với linh vật mèo mướp cam đeo kính siêu dễ thương cùng bạn mèo xám và mini-robot. Hỗ trợ 4 thế giới 3D (quán cafe khăn caro, hiên hoàng hôn, sân nắng, phố đêm đầy sao).',
    category: '25d-diorama',
    categoryLabel: '2.5D & Diorama',
    tags: ['V13', '9:16', '30fps', 'Mascot', 'Tutorial', 'Three.js', '2.5D'],
    compatibleAgents: ['antigravity', 'claude-code', 'cursor', 'codex'],
    requirements: [
      'Python 3.10+ (tích hợp sẵn scripts/setup_env.ps1 cài đặt 1 lần)',
      'FFmpeg, Playwright Chromium và edge-tts >= 7.4.2',
      'Đóng gói đầy đủ Three.js, font và nhạc nền ukulele',
    ],
    costLabel: 'Miễn phí 100% Local (MIT / CC0)',
    license: 'All-in-One CC0 Assets',
    highlights: [
      '50 tệp với 4 thế giới 3D sẵn dùng, linh vật mèo cam biểu cảm đáng yêu và biển tiêu đề kem viền sò.',
      'Hoạt họa minh họa thao tác laptop, khung chọn vùng, tách lớp ảnh cực hợp cho video mẹo công nghệ/thiết kế.',
      'Âm thanh chuẩn -14.00 LUFS, vượt đủ 16 cổng kiểm định broadcast QA.',
    ],
    workflowSteps: [
      'Cài môi trường bằng scripts/setup_env.ps1.',
      'Soạn mẹo thực chiến 3 bước dễ làm theo dài ~27 giây.',
      'Tạo giọng đọc, nhạc ukulele và SFX thao tác chuột/phím.',
      'Dựng sân khấu 2.5D quán cafe cùng mèo cam hướng dẫn và duyệt Proof Gate.',
      'Xuất bản MP4 1080×1920 @ 30fps BT.709.',
    ],
    videos: [
      {
        id: 'video13-mascot-cat-tutorial',
        title: 'Output thực tế (1080×1920 · 30fps): Mèo mập chỉ mẹo cứu ảnh thẻ 3 chạm',
        url: '/videos/Video13-mascot-cat-tutorial-master.mp4',
        posterUrl: '/videos/Video13-mascot-cat-tutorial-master.webp',
        aspectRatio: '9:16',
        durationSec: 27.63,
        inputSummary: '2.5D Mascot Cat Tutorial · -14.00 LUFS · 27.63s',
        promptUsed:
          'Dùng skill mascot-cat-tutorial dựng video hướng dẫn 2.5D dài ~28 giây: "Mèo mập chỉ mẹo cứu ảnh thẻ 3 chạm" với mèo cam đeo kính tròn, khung chọn vùng và nhạc ukulele.',
      },
    ],
    packageMeta: buildPackage('mascot-cat-tutorial', 'v1.0'),
    updatedAt: '2026-12-20',
  },
  {
    id: 'chibi-clay-3d-story',
    slug: 'chibi-clay-3d-story',
    title: 'Chibi Clay 3D Story',
    tagline:
      'Kể chuyện 3D đất sét mờ & đồ chơi vinyl cực nét bằng Three.js với nhân vật chibi tóc xoăn, chú Bot Cam 4 chân bóng loáng và terminal macOS nổi trên cùng.',
    description:
      'Xưởng video dọc 9:16 (1080×1920, 30fps, BT.709, -14 LUFS) phong cách 3D clay/vinyl-toy chân thật. Chuyển đổi linh hoạt giữa xưởng thép ban ngày và studio đêm dây đèn lung linh, tích hợp khung terminal tối màu, thanh 5 chấm tiến độ, khung đỏ soi BUG và nhạc pop đất sét.',
    category: '3d-voxel',
    categoryLabel: '3D & Voxel',
    tags: ['V14', '9:16', '30fps', '3D Clay', 'Chibi', 'Three.js', 'Vinyl Toy'],
    compatibleAgents: ['antigravity', 'claude-code', 'cursor', 'codex'],
    requirements: [
      'Python 3.10+ (tích hợp sẵn scripts/setup_env.ps1 cài đặt 1 lần)',
      'FFmpeg, Playwright Chromium và edge-tts >= 7.4.2',
      'Đóng gói đầy đủ Three.js, font Be Vietnam Pro và nhạc nền',
    ],
    costLabel: 'Miễn phí 100% Local (MIT / CC0)',
    license: 'All-in-One CC0 Assets',
    highlights: [
      '50 tệp tạo hình nhân vật 3D đất sét mềm, mắt bóng có điểm sáng catchlight và bot đồng hành màu cam san hô.',
      'Chuyển cảnh tương phản giữa phòng làm việc quá tải và studio đêm thư thả cùng Bot Cam.',
      'Đạt chuẩn 16 cổng QA phát sóng ở 1080×1920 @ 30fps BT.709 và -13.96 LUFS.',
    ],
    workflowSteps: [
      'Cài môi trường bằng scripts/setup_env.ps1.',
      'Viết kịch bản so sánh Trước / Sau (ví dụ Ngày 1 vs Ngày 30) dài ~24 giây.',
      'Dựng giọng đọc, nhạc nền clay pop và SFX chuẩn -14 LUFS.',
      'Tạo cảnh nhân vật 3D chibi + Bot Cam và kiểm tra Proof Gate.',
      'Render MP4 1080×1920 @ 30fps BT.709.',
    ],
    videos: [
      {
        id: 'video14-chibi-clay-3d-story',
        title: 'Output thực tế (1080×1920 · 30fps): Ngày 1 kiệt sức quay ví da vs Ngày 30 có Bot Cam',
        url: '/videos/Video14-chibi-clay-3d-story-master.mp4',
        posterUrl: '/videos/Video14-chibi-clay-3d-story-master.webp',
        aspectRatio: '9:16',
        durationSec: 24.33,
        inputSummary: '3D Chibi Clay + Orange Bot · -13.96 LUFS · 24.33s',
        promptUsed:
          'Dùng skill chibi-clay-3d-story dựng video 3D đất sét dài ~24 giây: "Ngày 1 kiệt sức quay ví da vs Ngày 30 có Bot Cam" kèm terminal nổi và thanh 5 chấm tiến độ.',
      },
    ],
    packageMeta: buildPackage('chibi-clay-3d-story', 'v1.0'),
    updatedAt: '2026-12-20',
  },
  {
    id: 'stickman-diorama-story',
    slug: 'stickman-diorama-story',
    title: 'Stickman Diorama Story',
    tagline:
      'Kể chuyện kịch tính phong cách noir sang sáng trên sân khấu Three.js 2.5D với người que đeo kính, bóng đổ chia đôi 50/50, thẻ tài liệu phát sáng và nhạc jazz trinh thám.',
    description:
      'Studio video dọc 9:16 (1080×1920, 30fps, BT.709, -14 LUFS) mang không khí phim trinh thám/drama công sở cực cuốn. Gồm phòng làm việc gỗ óc chó, kho lưu trữ tối đen, phố mưa đêm, đèn spotlight volumetric, đám đông đồng nghiệp hắt sáng điện thoại và nhạc heist jazz.',
    category: '25d-diorama',
    categoryLabel: '2.5D & Diorama',
    tags: ['V15', '9:16', '30fps', 'Stickman', 'Noir', 'Three.js', 'Drama'],
    compatibleAgents: ['antigravity', 'claude-code', 'cursor', 'codex'],
    requirements: [
      'Python 3.10+ (tích hợp sẵn scripts/setup_env.ps1 cài đặt 1 lần)',
      'FFmpeg, Playwright Chromium và edge-tts >= 7.4.2',
      'Đóng gói sẵn Three.js, font và nhạc heist jazz CC0',
    ],
    costLabel: 'Miễn phí 100% Local (MIT / CC0)',
    license: 'All-in-One CC0 Assets',
    highlights: [
      '50 tệp với kỹ thuật ánh sáng chia đôi khuôn mặt 50/50 chiaroscuro đặc trưng và thẻ thông báo phát sáng.',
      'Chuyển đổi mượt từ không khí căng thẳng noir sang cái kết sáng bừng đầy bất ngờ.',
      'Nhạc nền heist jazz hòa cùng giọng đọc chuẩn -14.00 LUFS vượt 16 cổng QA.',
    ],
    workflowSteps: [
      'Cài môi trường bằng scripts/setup_env.ps1.',
      'Lên kịch bản drama công sở hoặc câu chuyện bất ngờ dài ~25 giây.',
      'Dựng giọng đọc, nhạc heist jazz và SFX tin nhắn/kịch tính.',
      'Dựng phòng 2.5D Three.js ánh sáng volumetric và kiểm tra Proof Gate.',
      'Xuất bản MP4 1080×1920 @ 30fps BT.709.',
    ],
    videos: [
      {
        id: 'video15-stickman-diorama-story',
        title: 'Output thực tế (1080×1920 · 30fps): Bi kịch nhóm chat 11h đêm: Gửi nhầm file mật',
        url: '/videos/Video15-stickman-diorama-story-master.mp4',
        posterUrl: '/videos/Video15-stickman-diorama-story-master.webp',
        aspectRatio: '9:16',
        durationSec: 24.7,
        inputSummary: '2.5D Stickman Noir Diorama · -14.00 LUFS · 24.70s',
        promptUsed:
          'Dùng skill stickman-diorama-story dựng video noir 2.5D dài ~25 giây: "Bi kịch nhóm chat 11h đêm: Gửi nhầm file mật" kèm bóng đổ 50/50, thẻ tin nhắn phát sáng và nhạc heist jazz.',
      },
    ],
    packageMeta: buildPackage('stickman-diorama-story', 'v1.0'),
    updatedAt: '2026-12-20',
  },
  {
    id: 'ke-chuyen-ma',
    slug: 'ke-chuyen-ma',
    title: 'Kể Chuyện Ma',
    tagline:
      'Viết và dựng video kể chuyện ma, kinh dị suy luận tiếng Việt ngang 1920×1080 (16:9, 30fps) kiểu hoạt hình 2D phẳng với luật cấm, giọng đọc trầm, nền rợn, hiệu ứng âm thanh và phụ đề.',
    description:
      'Gói skill trọn bộ cho người mới (kèm bộ cài 1-click Windows/macOS) giúp biến 1 câu ý tưởng thành video kể chuyện ma suy luận tiếng Việt định dạng ngang 1920×1080. Thay vì hù dọa, kịch bản giữ người xem bằng câu đố có luật, manh mối và ba cú lật, dựng 60 giây đầu để duyệt giọng và hình trước khi làm cả tập. Kịch bản ví dụ bay-dong-xu trong gói chỉ giữ phần mở đầu (móc câu, tựa và bối cảnh, dừng ở câu "Trả cho người ta biết là có tao.").',
    category: '2d-cartoon',
    categoryLabel: '2D & Minh họa',
    tags: ['16:9', '1920x1080', '30fps', '2D phẳng', 'Kể chuyện ma', 'Kinh dị suy luận', 'Tiếng Việt'],
    compatibleAgents: ['antigravity', 'claude-code', 'codex'],
    requirements: [
      'Cài đặt 1 lần qua CAI-DAT-WINDOWS.bat hoặc cai-dat/mac.sh (tải ~2 GB, trống ≥ 5 GB)',
      'Python 3.12, Node.js 22+, FFmpeg, VieNeu-TTS v3 Turbo và faster-whisper',
      'Cần ứng dụng cài trên máy tính (không dựng video được trên bản chat web)',
    ],
    costLabel: 'Miễn phí 100% Local (OFL / Apache 2.0 / MIT)',
    license: 'SIL OFL 1.1 / GSAP Standard / Apache 2.0 / MIT',
    highlights: [
      'Đóng gói 56 tệp dành cho người mới (cài sẵn cho Antigravity, Claude Code và Codex), kèm HUONG-DAN.txt, bộ cài tự động Windows/macOS và video thử 17 giây.',
      'Tích hợp quy trình 7 bước: lên ý tưởng, viết kịch bản kèm bảng manh mối, tạo giọng trầm (VieNeu-TTS hoặc giọng tự thu), soát phát âm bằng Whisper, trộn nền rợn/hiệu ứng, vẽ cảnh 2D phẳng và xuất MP4 1920×1080.',
      'Kịch bản ví dụ Bảy đồng xu đi kèm đã rút gọn chỉ còn móc câu, tựa và bối cảnh (dừng ở câu "Trả cho người ta biết là có tao."), để tham khảo cấu trúc mà không lộ phần sau.',
    ],
    workflowSteps: [
      'Giải nén vào đường dẫn ngắn (ví dụ D:\\ke-chuyen-ma) và chạy CAI-DAT-WINDOWS.bat hoặc cai-dat/mac.sh một lần duy nhất.',
      'Mở thư mục vừa giải nén bằng Antigravity, Claude Code hoặc Codex.',
      'Gửi 1 câu ý tưởng để agent viết kịch bản đầy đủ kèm bảng manh mối và tự soát logic.',
      'Tạo giọng đọc, kiểm tra bằng faster-whisper, khóa mốc âm thanh rồi dựng 60 giây đầu kèm bảng ảnh soi khung hình.',
      'Duyệt 60 giây đầu xong thì xuất MP4 ngang 1920×1080 hoặc dựng tiếp cả tập.',
    ],
    videos: [
      {
        id: 'bay-dong-xu-60s',
        title: 'Output thực tế (1920×1080 · 30fps · 60s đầu): Bảy đồng xu — Chuyện ma sông nước',
        url: '/videos/bay-dong-xu-60s.mp4',
        posterUrl: '/videos/bay-dong-xu-60s.webp',
        aspectRatio: '16:9',
        durationSec: 60.1,
        inputSummary: 'Bản dựng 60 giây đầu (móc câu, tựa, bối cảnh — dừng ở câu "Trả cho người ta biết là có tao.")',
        promptUsed:
          'Dùng skill ke-chuyen-ma, làm chuyện ma sông nước về người phụ đò đêm và bảy đồng xu (có luật cấm đếm xu không đếm người), dựng 60 giây đầu ngang 1920×1080.',
      },
    ],
    packageMeta: buildPackage('ke-chuyen-ma', 'v1.0'),
    updatedAt: '2026-12-25',
  },
]
