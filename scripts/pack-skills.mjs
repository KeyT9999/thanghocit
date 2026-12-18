import fs from 'node:fs'
import path from 'node:path'
import crypto from 'node:crypto'
import zlib from 'node:zlib'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const SKILL_DROP_DIR = path.join(ROOT, 'Skill')
const DOWNLOADS_DIR = path.join(ROOT, 'public', 'downloads')
const OUTPUT_JSON = path.join(ROOT, 'src', 'data', 'generated-packages.json')

fs.mkdirSync(DOWNLOADS_DIR, { recursive: true })
fs.mkdirSync(path.dirname(OUTPUT_JSON), { recursive: true })

/** Minimal standard ZIP reader using Node built-in zlib (no extra deps). */
function readZipEntries(buffer) {
  // Find End of Central Directory (EOCD) signature 0x06054b50
  let eocdOffset = -1
  for (let i = buffer.length - 22; i >= Math.max(0, buffer.length - 65557); i--) {
    if (buffer.readUInt32LE(i) === 0x06054b50) {
      eocdOffset = i
      break
    }
  }
  if (eocdOffset === -1) throw new Error('Invalid ZIP archive: EOCD not found')

  const totalEntries = buffer.readUInt16LE(eocdOffset + 10)
  const cdOffset = buffer.readUInt32LE(eocdOffset + 16)

  const entries = []
  let offset = cdOffset

  for (let i = 0; i < totalEntries; i++) {
    if (buffer.readUInt32LE(offset) !== 0x02014b50) break
    const method = buffer.readUInt16LE(offset + 10)
    const compSize = buffer.readUInt32LE(offset + 20)
    const nameLen = buffer.readUInt16LE(offset + 28)
    const extraLen = buffer.readUInt16LE(offset + 30)
    const commentLen = buffer.readUInt16LE(offset + 32)
    const localHeaderOffset = buffer.readUInt32LE(offset + 42)
    const name = buffer
      .subarray(offset + 46, offset + 46 + nameLen)
      .toString('utf8')
      .replace(/\\/g, '/')

    offset += 46 + nameLen + extraLen + commentLen
    if (name.endsWith('/')) continue

    entries.push({ name, method, compSize, localHeaderOffset })
  }

  function readEntryText(entry) {
    const lh = entry.localHeaderOffset
    const nameLen = buffer.readUInt16LE(lh + 26)
    const extraLen = buffer.readUInt16LE(lh + 28)
    const dataStart = lh + 30 + nameLen + extraLen
    const raw = buffer.subarray(dataStart, dataStart + entry.compSize)
    if (entry.method === 0) return raw.toString('utf8')
    if (entry.method === 8) return zlib.inflateRawSync(raw).toString('utf8')
    return ''
  }

  return { entries, readEntryText }
}

/** Recursively discover .zip files inside Skill/ and copy them into public/downloads/. */
function syncZipsFromSkillFolder(dir) {
  if (!fs.existsSync(dir)) return
  for (const item of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, item.name)
    if (item.isDirectory()) {
      syncZipsFromSkillFolder(full)
    } else if (item.name.toLowerCase().endsWith('.zip')) {
      const dest = path.join(DOWNLOADS_DIR, item.name)
      fs.copyFileSync(full, dest)
    }
  }
}

function run() {
  syncZipsFromSkillFolder(SKILL_DROP_DIR)

  const zipFiles = fs
    .readdirSync(DOWNLOADS_DIR)
    .filter((f) => f.toLowerCase().endsWith('.zip'))
    .sort()

  const packages = {}

  for (const zipFilename of zipFiles) {
    const zipPath = path.join(DOWNLOADS_DIR, zipFilename)
    const zipBuffer = fs.readFileSync(zipPath)
    const sha256 = crypto.createHash('sha256').update(zipBuffer).digest('hex')
    const { entries, readEntryText } = readZipEntries(zipBuffer)

    const fileTree = entries
      .map((e) => e.name.replace(/\\/g, '/'))
      .sort((a, b) => {
        const aSkill = a.toLowerCase().endsWith('/skill.md') || a.toLowerCase() === 'skill.md'
        const bSkill = b.toLowerCase().endsWith('/skill.md') || b.toLowerCase() === 'skill.md'
        if (aSkill && !bSkill) return -1
        if (!aSkill && bSkill) return 1
        return a.localeCompare(b)
      })

    const skillEntry = entries.find(
      (e) => e.name.toLowerCase().endsWith('/skill.md') || e.name.toLowerCase() === 'skill.md',
    )
    const skillMdPreview = skillEntry ? readEntryText(skillEntry).trim() : ''

    // Derive canonical slug from top folder inside zip (e.g. "diorama-25d-story") or zip filename
    const topFolder = fileTree[0]?.includes('/') ? fileTree[0].split('/')[0] : ''
    const slug = topFolder || zipFilename.replace(/\.zip$/i, '')

    packages[slug] = {
      zipUrl: `/downloads/${zipFilename}`,
      zipFilename,
      fileSizeBytes: zipBuffer.length,
      sha256,
      fileCount: fileTree.length,
      fileTree,
      skillMdPreview,
    }

    console.log(
      `Indexed ${zipFilename} -> key "${slug}" (${zipBuffer.length} bytes, ${fileTree.length} files)`,
    )
  }

  fs.writeFileSync(OUTPUT_JSON, JSON.stringify(packages, null, 2) + '\n', 'utf8')
  console.log(`Wrote metadata to ${path.relative(ROOT, OUTPUT_JSON)}`)
}

run()
