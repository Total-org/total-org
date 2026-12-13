import { NextResponse, type NextRequest } from 'next/server'
import { latestRelease } from '@/lib/release'

/**
 * Installed apps expect 204 when there is no version to offer.
 */
export async function GET(request: NextRequest): Promise<NextResponse> {
  const release = await latestRelease()
  if (!release) return new NextResponse(null, { status: 204 })
  return NextResponse.json({
    version: release.version,
    downloadUrl: new URL('/api/download', request.nextUrl.origin).toString()
  })
}
