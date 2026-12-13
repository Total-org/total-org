import { redirect } from 'next/navigation'
import type { NextRequest } from 'next/server'
import { latestRelease, RELEASES_PAGE, type Platform } from '@/lib/release'

/**
 * /api/download → the public installer, or the release page if the file is missing.
 * Platform comes from ?platform=mac|win, else from the browser's User-Agent (default mac).
 */
export async function GET(request: NextRequest): Promise<never> {
  const release = await latestRelease()
  if (!release) redirect(RELEASES_PAGE)
  const param = request.nextUrl.searchParams.get('platform')
  const platform: Platform =
    param === 'win' || param === 'mac'
      ? param
      : (request.headers.get('user-agent') ?? '').includes('Windows')
        ? 'win'
        : 'mac'
  redirect(release.assets[platform]?.publicUrl ?? release.htmlUrl)
}
