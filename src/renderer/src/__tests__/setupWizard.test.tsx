// WP 8.3: the setup wizard — steps in order, each refusing to go on with the problem under its
// field, GSTIN / filing asked only when they apply, "not sure" explained, the start date in plain
// words, and the payload `simple:setup` receives. The first-run company-select IS the wizard, with
// the accountant ways in (full form, sample data in the full app) on the same screen.
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { act, cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { SetupWizard } from '../simple/SetupWizard'
import { CompanySelect } from '../screens/CompanySelect'
import { useNav, useSession } from '../state/stores'
import type { SimpleSetupInput } from '@shared/simple/setup'
import { t } from '@shared/i18n'
import { LANGUAGE_KEY } from '../lib/i18n'

const TODAY = '2026-10-13'
const invoke = vi.fn()

function withClient(ui: React.JSX.Element): React.JSX.Element {
  const client = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return <QueryClientProvider client={client}>{ui}</QueryClientProvider>
}

const click = (id: string): void => {
  fireEvent.click(screen.getByTestId(id))
}
const next = (): void => click('setup-next')
function enterStart(value = TODAY): void {
  const input = screen.getByTestId('setup-start-date')
  fireEvent.change(input, { target: { value: value.split('-').reverse().join('-') } })
  fireEvent.blur(input)
}
const step = (): string | null => screen.getByTestId('setup-wizard').getAttribute('data-step')

function renderWizard(onFinish = vi.fn(async () => {})): { onFinish: typeof onFinish; onFullForm: () => void; onSample: () => void } {
  const onFullForm = vi.fn()
  const onSample = vi.fn()
  render(withClient(<SetupWizard today={TODAY} onFinish={onFinish} onSample={onSample} onSampleFull={vi.fn()} onFullForm={onFullForm} onImportBackup={vi.fn()} />))
  return { onFinish, onFullForm, onSample }
}

beforeEach(() => {
  localStorage.clear()
  invoke.mockReset()
  window.total = { platform: 'test', invoke } as unknown as typeof window.total
})
afterEach(() => cleanup())

describe('setup wizard', () => {
  it('an unregistered kirana: every step checks itself, then one payload with no GST', async () => {
    const { onFinish } = renderWizard()
    expect(step()).toBe('business')
    expect(screen.getByTestId('setup-step-label').textContent).toBe('Step 1 of 5')
    expect(screen.queryByTestId('setup-language')).toBeNull()
    expect(screen.getByRole('textbox', { name: 'Company Name' })).toBe(screen.getByTestId('setup-name'))
    // The displayed names are separate from the state codes saved with the company.
    const options = [...(screen.getByRole('combobox', { name: 'State' }) as HTMLSelectElement).options]
    expect(options.slice(0, 3).map((o) => [o.value, o.text])).toEqual([['01', 'Jammu & Kashmir'], ['02', 'Himachal Pradesh'], ['03', 'Punjab']])
    expect(options.every((o) => !/^\d/.test(o.text))).toBe(true)
    expect(options.find((o) => o.value === '38')?.text).toBe('Ladakh')
    next()
    expect(step()).toBe('business')
    expect(screen.getByText('Enter your company name.')).toBeTruthy()
    fireEvent.change(screen.getByTestId('setup-name'), { target: { value: 'Ramesh Kirana' } })
    fireEvent.change(screen.getByTestId('setup-state'), { target: { value: '38' } })
    expect(screen.queryByText('Enter your company name.')).toBeNull()
    next()
    expect(step()).toBe('type')
    expect(screen.getByRole('heading', { name: 'Nature of Business' })).toBeTruthy()
    expect(screen.getAllByRole('radio').map((choice) => choice.textContent)).toEqual(['Shop', 'Trader', 'Services', 'Manufacturer'])
    next()
    expect(screen.getByTestId('setup-choice-error').textContent).toBe('Pick the kind of business closest to yours.')
    click('setup-type-retail')
    next()
    expect(step()).toBe('gst')
    next()
    expect(screen.getByTestId('setup-choice-error').textContent).toBe('Choose your GST registration.')
    expect(screen.getByRole('heading', { name: 'GST ?' })).toBeTruthy()
    expect(screen.getAllByRole('radio').map((option) => option.textContent)).toEqual(['Regular', 'Composite', 'Not Registered'])
    click('setup-gst-no')
    expect(screen.queryByTestId('setup-gstin')).toBeNull()
    next()
    expect(step()).toBe('start')
    expect(screen.getByRole('textbox', { name: 'Start Day of the Company' })).toBe(screen.getByTestId('setup-start-date'))
    next()
    expect(screen.getByText('Pick the first day to record.')).toBeTruthy()
    enterStart('2026-12-01')
    next()
    expect(screen.getByText('The first day can’t be after today.')).toBeTruthy()
    enterStart()
    enterStart('2026-02-30')
    next()
    expect(screen.getByText('Pick the first day to record.')).toBeTruthy()
    enterStart()
    next()
    expect(step()).toBe('tally')
    expect(screen.getByTestId('setup-summary').textContent).toContain('Shop')
    click('setup-finish')
    await waitFor(() => expect(onFinish).toHaveBeenCalledTimes(1))
    const [payload, opts] = onFinish.mock.calls[0]! as unknown as [SimpleSetupInput, { tally: boolean }]
    expect(payload).toEqual({
      name: 'Ramesh Kirana', stateCode: '38', businessType: 'retail', gst: 'no', gstin: null, filing: null,
      stock: true, startDate: '2026-10-13', fresh: true, mode: 'simple', fromTally: false
    })
    expect(opts).toEqual({ tally: false })
  })

  it('regular GST asks for the GSTIN (checked against the state) and the filing frequency; Tally and Edit preserve answers', async () => {
    const { onFinish } = renderWizard()
    fireEvent.change(screen.getByTestId('setup-name'), { target: { value: 'Asha Design' } })
    next()
    click('setup-type-services')
    next()
    click('setup-gst-regular')
    next()
    expect(screen.getByText('Enter your GSTIN.')).toBeTruthy()
    expect(screen.getByText('Choose how often you file GST returns.')).toBeTruthy()
    fireEvent.change(screen.getByTestId('setup-gstin'), { target: { value: '29AAPFU0939F1ZV' } })
    click('setup-filing-quarterly')
    next()
    expect(screen.getByText(/This doesn’t look like a GSTIN|another state/)).toBeTruthy()
    fireEvent.change(screen.getByTestId('setup-gstin'), { target: { value: '27aapfu0939f1zv' } })
    next()
    expect(step()).toBe('start')
    enterStart('2025-07-01')
    next()
    expect(step()).toBe('tally')
    click('setup-tally-yes')
    expect(screen.queryByTestId('setup-accountant-mode')).toBeNull()
    click('setup-edit')
    expect(step()).toBe('business')
    fireEvent.change(screen.getByTestId('setup-name'), { target: { value: 'Asha Studio' } })
    next()
    next()
    next()
    next()
    expect(screen.getByTestId('setup-summary').textContent).toContain('Asha Studio')
    expect(screen.getByTestId('setup-tally-yes').getAttribute('aria-checked')).toBe('true')
    click('setup-finish')
    await waitFor(() => expect(onFinish).toHaveBeenCalledTimes(1))
    const [payload, opts] = onFinish.mock.calls[0]! as unknown as [SimpleSetupInput, { tally: boolean }]
    expect(payload).toMatchObject({ name: 'Asha Studio', businessType: 'services', gst: 'regular', gstin: '27AAPFU0939F1ZV', filing: 'quarterly', stock: false, startDate: '2025-07-01', fresh: false, mode: 'simple', fromTally: true })
    expect(opts).toEqual({ tally: true })
  })

  it('uses the saved language for the wizard and the new company', async () => {
    localStorage.setItem(LANGUAGE_KEY, 'hi')
    const { onFinish } = renderWizard()
    expect(screen.getByTestId('setup-step-label').textContent).toBe(t('simple.setup.step', { step: 1, total: 5 }, 'hi'))
    expect(screen.getByTestId('setup-next').textContent).toBe(t('common.next', undefined, 'hi'))
    // State names in Hindi, code order and values unchanged.
    const stateOpts = [...(screen.getByTestId('setup-state') as HTMLSelectElement).options]
    expect(stateOpts.find((o) => o.value === '27')?.textContent).toBe('महाराष्ट्र')
    expect(stateOpts.slice(0, 2).map((o) => o.value)).toEqual(['01', '02'])
    fireEvent.change(screen.getByTestId('setup-name'), { target: { value: 'Ramesh Kirana' } })
    next()
    click('setup-type-retail')
    next()
    click('setup-gst-no')
    next()
    enterStart()
    next()
    expect(screen.getByTestId('setup-summary').textContent).toContain('13 अक्तूबर 2026')
    click('setup-finish')
    await waitFor(() => expect(onFinish).toHaveBeenCalledTimes(1))
    const [payload] = onFinish.mock.calls[0]! as unknown as [SimpleSetupInput]
    expect(payload.language).toBe('hi')
  })

  it('WP 10.4: a Hindi OS suggests Hindi when nothing is chosen yet; a stored choice wins', () => {
    const lang = vi.spyOn(window.navigator, 'language', 'get').mockReturnValue('hi-IN')
    try {
      renderWizard()
      expect(screen.getByTestId('setup-step-label').textContent).toBe(t('simple.setup.step', { step: 1, total: 5 }, 'hi'))
      expect(localStorage.getItem(LANGUAGE_KEY)).toBe('hi')
      cleanup()
      localStorage.setItem(LANGUAGE_KEY, 'hinglish')
      renderWizard()
      expect(screen.getByTestId('setup-step-label').textContent).toBe(t('simple.setup.step', { step: 1, total: 5 }, 'hinglish'))
      expect(localStorage.getItem(LANGUAGE_KEY)).toBe('hinglish')
    } finally {
      lang.mockRestore()
    }
  })

  it('Back keeps the selected GST registration', () => {
    renderWizard()
    fireEvent.change(screen.getByTestId('setup-name'), { target: { value: 'X' } })
    next()
    click('setup-type-services')
    next()
    click('setup-gst-no')
    next()
    expect(step()).toBe('start')
    click('setup-back')
    expect(step()).toBe('gst')
    expect(screen.getByTestId('setup-gst-no').getAttribute('aria-checked')).toBe('true')
  })

  it('a failed create shows the reason and lets the user try again', async () => {
    const onFinish = vi.fn(async () => {
      throw new Error('disk full')
    })
    renderWizard(onFinish)
    fireEvent.change(screen.getByTestId('setup-name'), { target: { value: 'X' } })
    next()
    click('setup-type-services')
    next()
    click('setup-gst-no')
    next()
    enterStart()
    next()
    click('setup-finish')
    await waitFor(() => expect(screen.getByTestId('setup-failure').textContent).toContain('disk full'))
    expect((screen.getByTestId('setup-finish') as HTMLButtonElement).disabled).toBe(false)
  })
})

describe('company-select', () => {
  it('Escape leaves first-run setup for the empty company list and Create company opens it again', async () => {
    invoke.mockImplementation(async (channel: string) => (channel === 'company:list' ? { ok: true, data: { companies: [] } } : { ok: false, error: 'x' }))
    render(withClient(<CompanySelect />))
    await screen.findByTestId('setup-wizard')
    fireEvent.keyDown(window, { key: 'Escape' })
    expect(screen.queryByTestId('setup-wizard')).toBeNull()
    click('btn-company-setup')
    expect(screen.getByTestId('setup-wizard')).toBeTruthy()
  })

  it('first run shows the wizard, with the full form and sample data in the full app on the same screen', async () => {
    invoke.mockImplementation(async (channel: string) => {
      if (channel === 'company:list') return { ok: true, data: { companies: [] } }
      if (channel === 'company:createDemo') return { ok: true, data: { slug: 'demo-traders' } }
      if (channel === 'company:open') return { ok: true, data: { slug: 'demo-traders', info: { name: 'Demo Traders' }, integrity: { ok: true }, locked: false, ui: { mode: 'simple' } } }
      return { ok: false, error: `unmocked ${channel}` }
    })
    act(() => useNav.setState({ stack: [{ name: 'gateway' }] }))
    render(withClient(<CompanySelect />))
    await waitFor(() => expect(screen.getByTestId('setup-wizard')).toBeTruthy())
    // Audit A7 / UX-21: the accountant ways in wait behind one line until asked for.
    expect(screen.getByTestId('setup-accountant-ways').hidden).toBe(true)
    expect(screen.getByTestId('btn-setup-accountant-ways').getAttribute('aria-expanded')).toBe('false')
    click('btn-setup-accountant-ways')
    expect(screen.getByTestId('setup-accountant-ways').hidden).toBe(false)
    expect(screen.getByTestId('btn-company-create')).toBeTruthy()
    expect(screen.getByTestId('btn-company-demo-full')).toBeTruthy()
    click('btn-company-demo')
    await waitFor(() => expect(useSession.getState().slug).toBe('demo-traders'))
    expect(invoke.mock.calls.find((c) => c[0] === 'company:createDemo')![1]).toEqual({ mode: 'simple' })
    expect(useSession.getState().ui.mode).toBe('simple')
  })

  it('the full form is still there for accountants', async () => {
    invoke.mockImplementation(async (channel: string) => (channel === 'company:list' ? { ok: true, data: { companies: [] } } : { ok: false, error: 'x' }))
    render(withClient(<CompanySelect />))
    await waitFor(() => expect(screen.getByTestId('setup-wizard')).toBeTruthy())
    click('btn-company-create')
    await waitFor(() => expect(screen.getByTestId('input-company-name')).toBeTruthy())
  })
})

describe('simple Settings → Features (WP 8.3 review)', () => {
  it('"Turn on" cards in plain words — no banned word — and a click saves at once', async () => {
    const { SimpleFeatures } = await import('../simple/SimpleFeatures')
    const { bannedWordsIn } = await import('@shared/simple/bannedWords')
    const { presetFeatures } = await import('@shared/simple/presets')
    let stored = presetFeatures('retail', true)
    invoke.mockImplementation(async (channel: string, payload?: unknown) => {
      if (channel === 'config:features:get') return { ok: true, data: stored }
      if (channel === 'config:features:set') {
        stored = payload as typeof stored
        return { ok: true, data: stored }
      }
      return { ok: false, error: `unmocked ${channel}` }
    })
    act(() => useSession.setState({ user: null }))
    render(withClient(<SimpleFeatures />))
    await waitFor(() => expect(screen.getByTestId('feature-card-tds').getAttribute('data-on')).toBe('false'))
    expect(bannedWordsIn(screen.getByTestId('simple-features').textContent ?? '')).toEqual([])
    expect(screen.getByTestId('feature-card-tds').textContent).toContain('Your CA will tell you')
    click('btn-feature-payroll')
    await waitFor(() => expect(screen.getByTestId('feature-card-payroll').getAttribute('data-on')).toBe('true'))
    expect(stored.payroll).toBe(true)
    // Making goods needs stock: turning it on in a company without stock turns stock on too.
    stored = { ...stored, inventory: false, manufacturing: false }
    cleanup()
    render(withClient(<SimpleFeatures />))
    await waitFor(() => expect(screen.getByTestId('feature-card-inventory').getAttribute('data-on')).toBe('false'))
    click('btn-feature-manufacturing')
    await waitFor(() => expect(stored).toMatchObject({ manufacturing: true, inventory: true }))
  })
})
