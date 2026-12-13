import type { Metadata } from 'next'
import { GITHUB_REPO, listReleases } from '@/lib/release'
import { renderNotes } from '@/lib/notes'
import SiteNav from '@/components/SiteNav'

export const metadata: Metadata = {
  title: 'Changelog — Total'
}

function formatDate(iso: string): string {
  if (!iso) return ''
  return new Date(iso).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
}

export default async function ChangelogPage(): Promise<React.JSX.Element> {
  const releases = await listReleases()

  return (
    <>
      <SiteNav />
      <div className="wrap">
        <section>
          <h1 className="serif">Changelog</h1>
          <p className="sub">Recent public releases from GitHub.</p>

          {releases.length === 0 ? (
            <p className="notes">
              We couldn’t load the notes.
              <a href={`https://github.com/${GITHUB_REPO}/releases`}>Read the releases on GitHub</a>
            </p>
          ) : (
            <div className="notes">
              {releases.map((r) => (
                <article key={r.version} className="release">
                  <div className="release-head">
                    <span className="release-version serif num">v{r.version}</span>
                    <span className="release-date num">{formatDate(r.date)}</span>
                  </div>
                  {/* React elements from plain data — never raw HTML (lib/notes.ts, audit SEC-7). */}
                  <div>{renderNotes(r.body || '_No notes for this release._')}</div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </>
  )
}
