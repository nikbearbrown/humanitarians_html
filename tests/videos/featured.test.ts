import assert from 'node:assert/strict'
import test from 'node:test'
import { queryFeaturedVideos, type FeaturedVideo } from '../../lib/featured-video-query'
import snapshot from '../../data/youtube/featured.json'

function record(id: string, pinned: boolean, tags: string[] | null): FeaturedVideo {
  return { id, pinned, tags, title: id, youtube_id: 'abcdefghijk', description: null, published_at: null }
}

const fixture = {
  pinned: [record('p-music', true, ['music']), record('p-robotics', true, ['robotics'])],
  videos: [record('r-recent', false, ['robotics']), record('r-old', false, ['robotics']), record('d', false, null)],
}
const query = (url = '') => queryFeaturedVideos(fixture, new URLSearchParams(url))

test('tag filtering and pagination leave all pins untouched', () => {
  assert.deepEqual(query('tag=robotics&page=2&limit=1'), {
    pinned: fixture.pinned, videos: [fixture.videos[1]], page: 2, total: 2, totalPages: 2,
  })
})

test('defaults, empty results, and out-of-range pages', () => {
  assert.deepEqual(query(), { ...fixture, page: 1, total: 3, totalPages: 1 })
  assert.deepEqual(query('tag=unknown'), { pinned: fixture.pinned, videos: [], page: 1, total: 0, totalPages: 1 })
  assert.deepEqual(query('page=99&limit=1'), { pinned: fixture.pinned, videos: [], page: 99, total: 3, totalPages: 3 })
})

test('preserves legacy bounds and malformed-number fallback', () => {
  assert.equal(query('page=-1&limit=0').videos.length, 1)
  assert.deepEqual(query('page=nope'), { pinned: [], videos: [], page: 1, total: 0, totalPages: 1 })
  assert.equal(queryFeaturedVideos(snapshot, new URLSearchParams('limit=100')).videos.length, 50)
})

test('snapshot exposes only the public fields and every ID is reachable', () => {
  const rows = [...snapshot.pinned, ...snapshot.videos]
  assert.ok(rows.length > 0)
  assert.equal(new Set(rows.map(row => row.id)).size, rows.length)
  for (const row of rows) {
    assert.deepEqual(Object.keys(row).sort(), ['description', 'id', 'pinned', 'published_at', 'tags', 'title', 'youtube_id'])
    assert.match(row.youtube_id, /^[A-Za-z0-9_-]{11}$/)
  }
  const pages = Math.ceil(snapshot.videos.length / 50)
  assert.deepEqual(Array.from({ length: pages }, (_, i) => queryFeaturedVideos(snapshot,
    new URLSearchParams(`page=${i + 1}&limit=50`)).videos).flat(), snapshot.videos)
})
