import fs from 'node:fs'
import path from 'node:path'
import os from 'node:os'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { build as esbuild } from 'esbuild'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const DIST_DIR = path.join(ROOT, 'dist')
const PUBLIC_DIR = path.join(ROOT, 'public')
const SITE_URL = 'https://thanghocit.id.vn'
const SITE_NAME = 'THẮNG IT · ThangHocIT'
const DEFAULT_OG_IMAGE = `${SITE_URL}/og-image.jpg`

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

function escapeXml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function toIsoDuration(seconds) {
  const s = Math.max(1, Math.round(seconds))
  const m = Math.floor(s / 60)
  const rem = s % 60
  return m > 0 ? `PT${m}M${rem}S` : `PT${rem}S`
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`
  const kb = bytes / 1024
  if (kb < 1024) return `${kb.toFixed(1)} KB`
  return `${(kb / 1024).toFixed(2)} MB`
}

function formatDateVi(isoDate) {
  const [y, m, d] = String(isoDate).split('-')
  return y && m && d ? `${d}/${m}/${y}` : isoDate
}

async function loadSkillsData() {
  const tmpOut = path.join(os.tmpdir(), `thanghocit-skills-${Date.now()}.mjs`)
  await esbuild({
    entryPoints: [path.join(ROOT, 'src', 'data', 'skills.ts')],
    bundle: true,
    format: 'esm',
    platform: 'node',
    outfile: tmpOut,
    logLevel: 'silent',
  })
  try {
    const mod = await import(`${pathToFileURL(tmpOut).href}?t=${Date.now()}`)
    return { SKILLS: mod.SKILLS, AGENT_META: mod.AGENT_META }
  } finally {
    fs.rmSync(tmpOut, { force: true })
  }
}

function buildHomeJsonLd(SKILLS, AGENT_META) {
  const itemListElements = SKILLS.map((skill, idx) => {
    const video = skill.videos[0]
    const skillPageUrl = `${SITE_URL}/skills/${skill.slug}/`
    return {
      '@type': 'ListItem',
      position: idx + 1,
      url: skillPageUrl,
      item: {
        '@type': 'SoftwareApplication',
        name: skill.title,
        description: skill.tagline,
        url: skillPageUrl,
        applicationCategory: 'MultimediaApplication',
        operatingSystem: 'Windows, macOS, Linux',
        softwareVersion: skill.packageMeta.version,
        downloadUrl: `${SITE_URL}${skill.packageMeta.zipUrl}`,
        fileSize: formatBytes(skill.packageMeta.fileSizeBytes),
        dateModified: skill.updatedAt,
        inLanguage: 'vi',
        image: `${SITE_URL}${video.posterUrl}`,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'VND',
        },
        author: {
          '@id': `${SITE_URL}/#person`,
        },
        keywords: skill.tags.join(', '),
        subjectOf: {
          '@type': 'VideoObject',
          name: video.title,
          description: skill.tagline,
          thumbnailUrl: `${SITE_URL}${video.posterUrl}`,
          contentUrl: `${SITE_URL}${video.url}`,
          uploadDate: `${skill.updatedAt}T00:00:00+07:00`,
          duration: toIsoDuration(video.durationSec),
          inLanguage: 'vi',
        },
        softwareHelp: skill.compatibleAgents.map((id) => AGENT_META[id]?.label ?? id).join(', '),
      },
    }
  })

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': `${SITE_URL}/#person`,
        name: 'Thắng Học IT',
        alternateName: ['THẮNG IT', 'ThangHocIT'],
        url: `${SITE_URL}/`,
        image: `${SITE_URL}/images/thang-portrait.png`,
        sameAs: [
          'https://www.tiktok.com/@thang.hocit',
          'https://github.com/KeyT9999/thanghocit',
        ],
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        description:
          'Kho AI Skill đóng gói sẵn dạng ZIP miễn phí kèm video kết quả thực tế cho Antigravity, Claude Code, Cursor và Codex.',
        inLanguage: 'vi',
        publisher: { '@id': `${SITE_URL}/#person` },
      },
      {
        '@type': 'CollectionPage',
        '@id': `${SITE_URL}/#collection`,
        url: `${SITE_URL}/`,
        name: `THẮNG IT · Kho ${SKILLS.length} AI Skill làm video tự động miễn phí`,
        description:
          'Tổng hợp các AI Skill sản xuất video miễn phí (9:16 và 16:9), xem video output thực tế và kiểm tra cấu trúc SKILL.md trước khi tải ZIP.',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#person` },
        inLanguage: 'vi',
        mainEntity: {
          '@type': 'ItemList',
          numberOfItems: SKILLS.length,
          itemListElement: itemListElements,
        },
      },
    ],
  }
}

function buildHomeStaticFallback(SKILLS) {
  const items = SKILLS.map(
    (s) => `
      <li>
        <a href="/skills/${escapeHtml(s.slug)}/">${escapeHtml(s.title)} (${escapeHtml(s.packageMeta.version)})</a>
        — ${escapeHtml(s.tagline)}
        <a href="${escapeHtml(s.packageMeta.zipUrl)}" download>Tải ${escapeHtml(s.packageMeta.zipFilename)}</a>
      </li>`,
  ).join('\n')

  return `<noscript>
      <div style="max-width:960px;margin:0 auto;padding:40px 20px;font-family:system-ui,sans-serif;color:#EAE0CC;background:#141414">
        <h1>THẮNG IT · Kho ${SKILLS.length} AI Skill làm video tự động miễn phí</h1>
        <p>Kho AI Skill đóng gói sẵn dạng ZIP cho Antigravity, Claude Code, Cursor và Codex. Xem video kết quả thực tế (9:16 và 16:9) và kiểm tra SKILL.md trước khi tải.</p>
        <ul>${items}</ul>
        <p><a href="https://www.tiktok.com/@thang.hocit" style="color:#EAE0CC">TikTok @thang.hocit</a></p>
      </div>
    </noscript>`
}

function buildSitemapXml(SKILLS) {
  const latestDate = SKILLS.reduce(
    (max, s) => (s.updatedAt > max ? s.updatedAt : max),
    '2026-12-20',
  )

  const homeEntry = `  <url>
    <loc>${SITE_URL}/</loc>
    <lastmod>${latestDate}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
    <image:image>
      <image:loc>${DEFAULT_OG_IMAGE}</image:loc>
      <image:title>${escapeXml('THẮNG IT · Kho AI Skill làm video tự động miễn phí')}</image:title>
    </image:image>
  </url>`

  const skillEntries = SKILLS.map((skill) => {
    const v = skill.videos[0]
    const pageUrl = `${SITE_URL}/skills/${skill.slug}/`
    return `  <url>
    <loc>${escapeXml(pageUrl)}</loc>
    <lastmod>${escapeXml(skill.updatedAt)}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.9</priority>
    <image:image>
      <image:loc>${escapeXml(SITE_URL + v.posterUrl)}</image:loc>
      <image:title>${escapeXml(skill.title)}</image:title>
      <image:caption>${escapeXml(skill.tagline)}</image:caption>
    </image:image>
    <video:video>
      <video:thumbnail_loc>${escapeXml(SITE_URL + v.posterUrl)}</video:thumbnail_loc>
      <video:title>${escapeXml(v.title)}</video:title>
      <video:description>${escapeXml(skill.tagline)}</video:description>
      <video:content_loc>${escapeXml(SITE_URL + v.url)}</video:content_loc>
      <video:duration>${Math.max(1, Math.round(v.durationSec))}</video:duration>
      <video:publication_date>${escapeXml(skill.updatedAt)}T00:00:00+07:00</video:publication_date>
      <video:family_friendly>yes</video:family_friendly>
      <video:requires_subscription>no</video:requires_subscription>
    </video:video>
  </url>`
  }).join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset
  xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
  xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"
  xmlns:video="http://www.google.com/schemas/sitemap-video/1.1"
>
${homeEntry}
${skillEntries}
</urlset>
`
}

function renderSkillLandingHtml(skill, allSkills, AGENT_META) {
  const video = skill.videos[0]
  const isHorizontal = video.aspectRatio === '16:9'
  const pageUrl = `${SITE_URL}/skills/${skill.slug}/`
  const title = `${skill.title} — AI Skill miễn phí | THẮNG IT`
  const desc = skill.tagline.length > 158 ? `${skill.tagline.slice(0, 155)}...` : skill.tagline
  const agents = skill.compatibleAgents.map((id) => AGENT_META[id]?.label ?? id).join(', ')
  const related = allSkills.filter((s) => s.slug !== skill.slug && s.category === skill.category).slice(0, 3)
  const fallbackRelated = related.length >= 3
    ? related
    : [...related, ...allSkills.filter((s) => s.slug !== skill.slug && !related.includes(s)).slice(0, 3 - related.length)]

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'THẮNG IT', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Kho AI Skill', item: `${SITE_URL}/#skills` },
          { '@type': 'ListItem', position: 3, name: skill.title, item: pageUrl },
        ],
      },
      {
        '@type': 'SoftwareApplication',
        name: skill.title,
        description: skill.description,
        url: pageUrl,
        applicationCategory: 'MultimediaApplication',
        operatingSystem: 'Windows, macOS, Linux',
        softwareVersion: skill.packageMeta.version,
        downloadUrl: `${SITE_URL}${skill.packageMeta.zipUrl}`,
        fileSize: formatBytes(skill.packageMeta.fileSizeBytes),
        dateModified: skill.updatedAt,
        inLanguage: 'vi',
        image: `${SITE_URL}${video.posterUrl}`,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'VND',
        },
        author: {
          '@type': 'Person',
          name: 'Thắng Học IT',
          url: `${SITE_URL}/`,
          sameAs: ['https://www.tiktok.com/@thang.hocit'],
        },
        keywords: skill.tags.join(', '),
      },
      {
        '@type': 'VideoObject',
        name: video.title,
        description: skill.tagline,
        thumbnailUrl: `${SITE_URL}${video.posterUrl}`,
        contentUrl: `${SITE_URL}${video.url}`,
        uploadDate: `${skill.updatedAt}T00:00:00+07:00`,
        duration: toIsoDuration(video.durationSec),
        inLanguage: 'vi',
      },
    ],
  }

  const filePreview = skill.packageMeta.fileTree
    .slice(0, 20)
    .map((f) => `<li>${escapeHtml(f)}</li>`)
    .join('\n')
  const moreFiles = Math.max(0, skill.packageMeta.fileCount - 20)

  const skillMdSnippet = skill.packageMeta.skillMdPreview.slice(0, 2400)

  return `<!doctype html>
<html lang="vi">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(desc)}" />
    <meta name="keywords" content="${escapeHtml([...skill.tags, 'AI Skill', 'ThangHocIT', 'SKILL.md'].join(', '))}" />
    <meta name="author" content="Thắng Học IT (ThangHocIT)" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
    <meta name="theme-color" content="#141414" />
    <link rel="canonical" href="${escapeHtml(pageUrl)}" />
    <link rel="icon" href="/favicon.ico" sizes="any" />
    <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
    <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
    <link rel="manifest" href="/site.webmanifest" />

    <meta property="og:type" content="article" />
    <meta property="og:site_name" content="${escapeHtml(SITE_NAME)}" />
    <meta property="og:locale" content="vi_VN" />
    <meta property="og:url" content="${escapeHtml(pageUrl)}" />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(desc)}" />
    <meta property="og:image" content="${escapeHtml(`${SITE_URL}/og/${skill.slug}.jpg`)}" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="${escapeHtml(video.title)}" />
    <meta property="og:video" content="${escapeHtml(SITE_URL + video.url)}" />
    <meta property="og:video:type" content="video/mp4" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(title)}" />
    <meta name="twitter:description" content="${escapeHtml(desc)}" />
    <meta name="twitter:image" content="${escapeHtml(`${SITE_URL}/og/${skill.slug}.jpg`)}" />
    <meta name="twitter:image:alt" content="${escapeHtml(video.title)}" />

    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700&display=swap" rel="stylesheet" />

    <script type="application/ld+json">${JSON.stringify(jsonLd)}</script>
    <style>
      :root {
        --bg: #141414;
        --surface: #1b1b1a;
        --inset: #0e0e0d;
        --ink: #eae0cc;
        --body: #d6d2c9;
        --muted: #9a948a;
        --line: rgba(234, 224, 204, 0.14);
      }
      * { box-sizing: border-box; }
      html { background: var(--bg); color: var(--body); font-family: 'Be Vietnam Pro', system-ui, sans-serif; color-scheme: dark; }
      body { margin: 0; line-height: 1.65; }
      a { color: var(--ink); }
      .wrap { max-width: 1200px; margin: 0 auto; padding: 0 20px; }
      header { border-bottom: 1px solid var(--line); padding: 18px 0; }
      .nav { display: flex; justify-content: space-between; align-items: center; gap: 16px; }
      .brand { font-weight: 600; text-decoration: none; font-size: 1.125rem; letter-spacing: -0.02em; }
      .nav-links { display: flex; gap: 20px; font-size: 0.9rem; }
      .nav-links a { text-decoration: none; color: var(--body); }
      .nav-links a:hover { color: var(--ink); }
      main { padding: 40px 0 64px; }
      .crumb { font-size: 0.875rem; color: var(--muted); margin-bottom: 20px; }
      .crumb a { color: var(--muted); text-decoration: none; }
      .crumb a:hover { color: var(--ink); }
      h1 { color: var(--ink); font-size: clamp(1.75rem, 3.2vw, 2.5rem); line-height: 1.18; margin: 0 0 10px; letter-spacing: -0.02em; }
      .meta { color: var(--muted); font-size: 0.9rem; margin: 0 0 28px; }
      .grid { display: grid; grid-template-columns: 1fr; gap: 36px; align-items: start; }
      @media (min-width: 960px) { .grid { grid-template-columns: minmax(0, 7fr) minmax(0, 4fr); } }
      .video-box { background: var(--inset); border: 1px solid var(--line); padding: 18px; display: flex; justify-content: center; }
      video { max-height: 560px; width: ${isHorizontal ? '100%' : 'auto'}; max-width: 100%; aspect-ratio: ${isHorizontal ? '16/9' : '9/16'}; background: #000; border: 1px solid var(--line); }
      .card { background: var(--surface); border: 1px solid var(--line); padding: 24px; }
      .cta { display: inline-flex; width: 100%; justify-content: center; align-items: center; padding: 14px 20px; background: var(--ink); color: #141414; font-weight: 600; font-size: 0.95rem; text-decoration: none; }
      .cta:hover { opacity: 0.9; }
      .cta-alt { display: inline-flex; width: 100%; justify-content: center; margin-top: 10px; padding: 11px 16px; border: 1px solid var(--line); color: var(--ink); text-decoration: none; font-size: 0.9rem; }
      .cta-alt:hover { border-color: rgba(234,224,204,0.4); }
      dl { margin: 22px 0 0; font-size: 0.9rem; }
      dt { color: var(--muted); margin-top: 14px; }
      dd { margin: 4px 0 0; color: var(--ink); }
      h2 { color: var(--ink); font-size: 1.2rem; margin: 32px 0 12px; }
      pre { background: var(--inset); border: 1px solid var(--line); padding: 16px; overflow: auto; font-size: 0.85rem; line-height: 1.55; white-space: pre-wrap; color: var(--body); }
      .files { background: var(--surface); border: 1px solid var(--line); padding: 16px 20px; font-family: ui-monospace, monospace; font-size: 0.85rem; max-height: 260px; overflow: auto; }
      .related { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 18px; margin-top: 16px; }
      .rel-card { border: 1px solid var(--line); background: var(--surface); padding: 14px; text-decoration: none; display: block; }
      .rel-card:hover { border-color: rgba(234,224,204,0.4); }
      .rel-card img { width: 100%; height: 180px; object-fit: contain; background: var(--inset); display: block; margin-bottom: 10px; }
      .rel-title { color: var(--ink); font-weight: 600; font-size: 0.95rem; }
      footer { border-top: 1px solid var(--line); padding: 28px 0; color: var(--muted); font-size: 0.875rem; }
    </style>
  </head>
  <body>
    <header>
      <div class="wrap nav">
        <a class="brand" href="/">ThangHocIT</a>
        <nav class="nav-links" aria-label="Điều hướng">
          <a href="/#skills">Kho Skill</a>
          <a href="https://www.tiktok.com/@thang.hocit" target="_blank" rel="noopener noreferrer">@thang.hocit</a>
        </nav>
      </div>
    </header>

    <main class="wrap">
      <nav class="crumb" aria-label="Breadcrumb">
        <a href="/">Trang chủ</a> / <a href="/#skills">Kho AI Skill</a> / <span>${escapeHtml(skill.title)}</span>
      </nav>

      <h1>${escapeHtml(skill.title)}</h1>
      <p class="meta">${escapeHtml(skill.categoryLabel)} · ${escapeHtml(skill.packageMeta.version)} · ${escapeHtml(formatBytes(skill.packageMeta.fileSizeBytes))} · ${skill.packageMeta.fileCount} tệp · Cập nhật ${escapeHtml(formatDateVi(skill.updatedAt))}</p>

      <div class="grid">
        <div>
          <div class="video-box">
            <video controls playsinline loop preload="metadata" poster="${escapeHtml(video.posterUrl)}" title="${escapeHtml(video.title)}">
              <source src="${escapeHtml(video.url)}" type="video/mp4" />
            </video>
          </div>
          <p style="color:var(--muted);font-size:0.875rem;margin-top:10px">${escapeHtml(video.title)}</p>

          <h2>Mô tả chi tiết</h2>
          <p>${escapeHtml(skill.description)}</p>

          <h2>Prompt mẫu tạo video này</h2>
          <pre>${escapeHtml(video.promptUsed)}</pre>

          <h2>Điểm nổi bật</h2>
          <ul>${skill.highlights.map((h) => `<li>${escapeHtml(h)}</li>`).join('\n')}</ul>

          <h2>Quy trình hoạt động</h2>
          <ol>${skill.workflowSteps.map((st) => `<li>${escapeHtml(st)}</li>`).join('\n')}</ol>

          <h2>Cấu trúc gói ${escapeHtml(skill.packageMeta.zipFilename)} (${skill.packageMeta.fileCount} tệp)</h2>
          <ul class="files">
            ${filePreview}
            ${moreFiles > 0 ? `<li style="color:var(--muted)">... và ${moreFiles} tệp khác bên trong gói ZIP</li>` : ''}
          </ul>

          <h2>Trích đoạn SKILL.md</h2>
          <pre>${escapeHtml(skillMdSnippet)}${skill.packageMeta.skillMdPreview.length > 2400 ? '\n...' : ''}</pre>
        </div>

        <aside>
          <div class="card">
            <a class="cta" href="${escapeHtml(skill.packageMeta.zipUrl)}" download="${escapeHtml(skill.packageMeta.zipFilename)}">Tải gói Skill (.zip)</a>
            <a class="cta-alt" href="/#skill=${escapeHtml(skill.slug)}">Mở xem tương tác trên trang chủ</a>

            <dl>
              <dt>Tệp tải về</dt>
              <dd>${escapeHtml(skill.packageMeta.zipFilename)} (${escapeHtml(formatBytes(skill.packageMeta.fileSizeBytes))})</dd>
              <dt>AI Agent tương thích</dt>
              <dd>${escapeHtml(agents)}</dd>
              <dt>Chi phí &amp; môi trường</dt>
              <dd>${escapeHtml(skill.costLabel)}</dd>
              <dt>Yêu cầu cần có</dt>
              <dd><ul style="margin:6px 0 0;padding-left:18px;color:var(--body)">${skill.requirements.map((r) => `<li>${escapeHtml(r)}</li>`).join('')}</ul></dd>
              <dt>Giấy phép</dt>
              <dd>${escapeHtml(skill.license)}</dd>
              <dt>Mã kiểm tra SHA-256</dt>
              <dd style="font-family:ui-monospace,monospace;font-size:0.8rem;word-break:break-all">${escapeHtml(skill.packageMeta.sha256)}</dd>
            </dl>
          </div>
        </aside>
      </div>

      <section style="margin-top:52px;border-top:1px solid var(--line);padding-top:28px">
        <h2 style="margin-top:0">AI Skill liên quan</h2>
        <div class="related">
          ${fallbackRelated
            .map(
              (r) => `<a class="rel-card" href="/skills/${escapeHtml(r.slug)}/">
                <img src="${escapeHtml(r.videos[0].posterUrl)}" alt="${escapeHtml(r.title)}" loading="lazy" style="object-position: ${r.videos[0].aspectRatio === '16:9' ? 'center' : 'top'}" />
                <div class="rel-title">${escapeHtml(r.title)}</div>
                <div style="font-size:0.85rem;color:var(--muted);margin-top:4px">${escapeHtml(r.categoryLabel)} · ${escapeHtml(r.packageMeta.version)}</div>
              </a>`,
            )
            .join('\n')}
        </div>
      </section>
    </main>

    <footer>
      <div class="wrap" style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:16px">
        <span>© 2026 Thắng Học IT (thanghocit.id.vn)</span>
        <a href="/">← Quay lại Kho AI Skill</a>
      </div>
    </footer>
  </body>
</html>
`
}

async function run() {
  if (!fs.existsSync(DIST_DIR)) {
    throw new Error('dist/ not found — run vite build first')
  }

  const { SKILLS, AGENT_META } = await loadSkillsData()

  // 1. Write sitemap.xml to both public/ and dist/
  const sitemapXml = buildSitemapXml(SKILLS)
  fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), sitemapXml, 'utf8')
  fs.writeFileSync(path.join(DIST_DIR, 'sitemap.xml'), sitemapXml, 'utf8')

  // 2. Ensure robots.txt is synced into dist/
  const robotsPath = path.join(PUBLIC_DIR, 'robots.txt')
  if (fs.existsSync(robotsPath)) {
    fs.copyFileSync(robotsPath, path.join(DIST_DIR, 'robots.txt'))
  }

  // 3. Inject JSON-LD @graph and semantic <noscript> index into dist/index.html
  const indexHtmlPath = path.join(DIST_DIR, 'index.html')
  let indexHtml = fs.readFileSync(indexHtmlPath, 'utf8')
  const jsonLdScript = `<script type="application/ld+json">${JSON.stringify(
    buildHomeJsonLd(SKILLS, AGENT_META),
  )}</script>`

  if (!indexHtml.includes('application/ld+json')) {
    indexHtml = indexHtml.replace('</head>', `    ${jsonLdScript}\n  </head>`)
  }
  const noscriptBlock = buildHomeStaticFallback(SKILLS)
  if (!indexHtml.includes('<noscript>')) {
    indexHtml = indexHtml.replace('</body>', `    ${noscriptBlock}\n  </body>`)
  }
  fs.writeFileSync(indexHtmlPath, indexHtml, 'utf8')

  // 4. Generate 15 dedicated crawlable static HTML pages: dist/skills/<slug>/index.html
  for (const skill of SKILLS) {
    const outDir = path.join(DIST_DIR, 'skills', skill.slug)
    fs.mkdirSync(outDir, { recursive: true })
    fs.writeFileSync(
      path.join(outDir, 'index.html'),
      renderSkillLandingHtml(skill, SKILLS, AGENT_META),
      'utf8',
    )
  }

  console.log(
    `SEO ready for ${SITE_URL}: sitemap.xml (${SKILLS.length + 1} URLs), JSON-LD @graph, and ${SKILLS.length} static /skills/<slug>/ pages generated.`,
  )
}

run().catch((err) => {
  console.error(err)
  process.exit(1)
})
