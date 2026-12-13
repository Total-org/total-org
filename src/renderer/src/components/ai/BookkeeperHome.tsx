import { translator } from '@shared/i18n'
import { useQueueList } from '../../lib/approvalQueue'
import { useCanManageAi } from '../../lib/capabilities'
import { useCanEditMasters } from '../../lib/drill'
import { useAiAffordances } from '../../lib/explain'
import { useT } from '../../lib/i18n'
import { useCanSave } from '../../simple/ViewerNote'
import { useNav } from '../../state/stores'
import { Button } from '../kit'
import { useAssistantPanel } from './AssistantPanel'

const english = translator('en')

/** One place to hand over work or review it. Opening a tool never sends a request to the model.
 * Keep unfinished bills visible even when none of the proposals is ready for one-click approval. */
export function BookkeeperHome({ simple }: { simple: boolean }): React.JSX.Element | null {
  const local = useT()
  const t = simple ? local : english
  const ready = useAiAffordances()
  const manage = useCanManageAi()
  const capture = useCanEditMasters()
  const bank = useCanSave()
  const nav = useNav()
  const { data } = useQueueList()
  const waiting = data?.waiting ?? 0
  const hasWork = waiting > 0 || (data?.proposals?.length ?? 0) > 0
  if (!ready && !manage && !hasWork) return null

  const chat = (): void => {
    const panel = useAssistantPanel.getState()
    panel.setSimpleView('ai')
    panel.setOpen(true)
  }
  const statement = (): void => nav.go(simple ? { name: 'simple-bank' } : { name: 'banking', tab: 'import' })
  const review = (): void => nav.go(simple ? { name: 'simple-approvals' } : { name: 'ai-queue' })
  const setup = (): void => nav.go(simple ? { name: 'simple-ai' } : { name: 'settings', tab: 'ai' })
  const waitingLabel = simple
    ? t('simple.queue.homeWaiting', { count: waiting })
    : `${waiting} ${waiting === 1 ? 'proposal is' : 'proposals are'} waiting for approval`

  return (
    <section aria-label={t('simple.bookkeeper.title')} data-testid="bookkeeper-home"
      className={`flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-panel px-panel py-3 ${hasWork ? 'border-amber/60' : 'border-line'} ${simple ? 'mb-4' : ''}`}>
      <div className="min-w-0">
        <h2 className="text-detail font-semibold text-ink">{t('simple.bookkeeper.title')}</h2>
        <p className="text-small text-muted">
          {hasWork ? t('simple.bookkeeper.reviewHint') : t(ready ? 'simple.bookkeeper.ready' : 'simple.bookkeeper.optional')}
        </p>
      </div>
      <div className="flex min-w-0 flex-wrap items-center gap-2">
        {ready && <Button size="sm" onClick={chat} data-testid="bookkeeper-chat">{t('simple.bookkeeper.chat')}</Button>}
        {ready && capture && (
          <Button size="sm" onClick={() => nav.go({ name: 'capture' })} data-testid="bookkeeper-bills">
            {t('simple.bookkeeper.bills')}
            {simple && <span className="text-caption text-muted">{t('simple.shell.fullApp')}</span>}
          </Button>
        )}
        {ready && bank && (
          <Button size="sm" onClick={statement} data-testid="bookkeeper-bank">{t('simple.bookkeeper.bank')}</Button>
        )}
        {ready && (
          <Button size="sm" onClick={() => nav.go({ name: 'checks', tab: 'close' })} data-testid="bookkeeper-checks">
            {t('simple.bookkeeper.checks')}
            {simple && <span className="text-caption text-muted">{t('simple.shell.fullApp')}</span>}
          </Button>
        )}
        {!ready && manage && <Button size="sm" onClick={setup} data-testid="bookkeeper-setup">{t('simple.bookkeeper.setup')}</Button>}
        {(ready || hasWork) && (
          <Button size="sm" variant={hasWork ? 'primary' : 'secondary'} className="!whitespace-normal"
            data-testid={hasWork ? (simple ? 'simple-home-approvals' : 'gateway-approvals') : 'bookkeeper-review'} onClick={review}>
            {waiting > 0 ? waitingLabel : t('simple.bookkeeper.review')}
          </Button>
        )}
      </div>
    </section>
  )
}
