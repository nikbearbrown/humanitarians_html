export interface FeaturedVideo {
  id: string
  title: string
  description: string | null
  youtube_id: string
  tags: string[] | null
  pinned: boolean
  published_at: string | null
}

export interface FeaturedCollection {
  pinned: FeaturedVideo[]
  videos: FeaturedVideo[]
}

/** Compatibility for public callers. Pins are never filtered or paginated here. */
export function queryFeaturedVideos(collection: FeaturedCollection, params: URLSearchParams) {
  const page = Math.max(1, parseInt(params.get('page') || '1', 10))
  const limit = Math.min(50, Math.max(1, parseInt(params.get('limit') || '5', 10)))
  const offset = (page - 1) * limit
  if (!Number.isSafeInteger(offset)) {
    return { pinned: [], videos: [], page: 1, totalPages: 1, total: 0 }
  }
  const tag = params.get('tag') || ''
  const matching = tag ? collection.videos.filter(video => video.tags?.includes(tag)) : collection.videos
  return {
    pinned: collection.pinned,
    videos: matching.slice(offset, offset + limit),
    page,
    totalPages: Math.max(1, Math.ceil(matching.length / limit)),
    total: matching.length,
  }
}
