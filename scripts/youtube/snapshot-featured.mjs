import { writeFile } from 'node:fs/promises'
import { neon } from '@neondatabase/serverless'

const [output] = process.argv.slice(2)
if (!output || !process.env.DATABASE_URL || process.env.VERCEL_ENV === 'preview') {
  console.error('Use an approved database environment and specify a new output file (see static-site-migration.md).')
  process.exit(1)
}

// Single statement: a consistent view, no access to drafts or internal columns.
async function main() {
  const sql = neon(process.env.DATABASE_URL)
  const rows = await sql`
    SELECT id, title, description, youtube_id, tags, pinned, published_at
    FROM videos
    WHERE published = true AND pinned IS NOT NULL
    ORDER BY pinned DESC, published_at DESC NULLS FIRST, id ASC
  `
  const ids = new Set(rows.map(row => row.id))
  if (!rows.length || ids.size !== rows.length || rows.some(row =>
    typeof row.id !== 'string' || typeof row.title !== 'string' ||
    !/^[A-Za-z0-9_-]{11}$/.test(row.youtube_id) ||
    (row.tags !== null && (!Array.isArray(row.tags) || row.tags.some(tag => typeof tag !== 'string'))) ||
    typeof row.pinned !== 'boolean'
  )) throw new Error('Snapshot is empty or has invalid rows; retain the previous snapshot.')
  const pinned = rows.filter(row => row.pinned)
  const videos = rows.filter(row => !row.pinned)
  const snapshot = {
    source: 'Published Featured collection, humanitarians.ai',
    captured_at: new Date().toISOString(),
    pinned,
    videos,
  }
  await writeFile(output, JSON.stringify(snapshot, null, 2) + '\n', { flag: 'wx' })
  console.log(`Captured ${pinned.length} pinned and ${videos.length} unpinned public videos.`)
}

main().catch(() => {
  // Database client errors can contain connection information.
  console.error('Featured export failed; the previous snapshot is unchanged.')
  process.exitCode = 1
})
