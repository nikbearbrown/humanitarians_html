import { NextRequest, NextResponse } from 'next/server'
import { featuredVideos } from '@/lib/featured-videos'
import { queryFeaturedVideos } from '@/lib/featured-video-query'

// Legacy tag/page contract. The route parses query strings but never contacts Neon.
export function GET(req: NextRequest) {
  return NextResponse.json(queryFeaturedVideos(featuredVideos, req.nextUrl.searchParams))
}
