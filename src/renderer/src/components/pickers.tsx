import { useCallback, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { pickTaxLedger, type TaxSide } from '@shared/voucherEdit'
import { useQuery, useQueryClient } from '@tanstack/react-query'
import type { Group, Ledger, StockItem } from '@shared/domain'
import { createScanDetector } from '@shared/barcode'
import { nameSearchTerms } from '@shared/search'
import { partyPickerLedgers, type PartySide } from '@shared/voucherEdit/partyList'
import { api } from '../lib/client'
import { inputCls } from './ui'
import { useFieldAria, useInField } from './kit/Field'
import { useMode } from '../lib/mode'
import { useT } from '../lib/i18n'

export function useLedgers(): Ledger[] {
  const { data } = useQuery({ queryKey: ['ledgers'], queryFn: api.ledgers.list })
  return data ?? []
}

export function useGroups(): Group[] {
  const { data } = useQuery({ queryKey: ['groups'], queryFn: api.groups.list })
  return data ?? []
}

export function useStockItems(): StockItem[] {
  const { data } = useQuery({ queryKey: ['stockItems'], queryFn: api.stockItems.list })
  return data ?? []
}

export interface PickerOption {
  id: number
  label: string
  sub?: string
  /** Scannable barcode/SKU — when the typed text matches one exactly, that option ranks first. */
  barcode?: string | null
}

const nameWordKey = (name: string): string => name.trim().toLowerCase().split(/\s+/).sort().join(' ')

/** Generic type-ahead picker with the amber keyboard bar and an optional inline-create hook. */
export function TypeAhead({
  options,
  value,
  onPick,
  placeholder,
  autoFocus,
  openOnArrival = false,
  onCreate,
  className,
  onScan,
  onEnterMiss,
  testId,
  ariaLabel,
  viewportList = false
}: {
  options: PickerOption[]
  value: number | null
  onPick: (id: number | null) => void
  placeholder: string
  autoFocus?: boolean
  /** Open the list on the arrival focus too — for a picker the user just asked for (a search that
   *  replaced the tiles they clicked, a dialog holding nothing but the picker). Default: closed. */
  openOnArrival?: boolean
  onCreate?: (name: string) => void
  className?: string
  /** Fed every keydown for barcode-scan detection; return true to swallow the keystroke. */
  onScan?: (e: React.KeyboardEvent<HTMLInputElement>) => boolean
  /** Enter with nothing matching (A13: the scan box): called with the typed text, which is then
   *  selected so the next scan replaces it. Absent = unchanged (the text stays as typed). */
  onEnterMiss?: (text: string) => void
  /** data-testid for the input (lib/testids.ts — `picker-<what>`). */
  testId?: string
  /** Accessible name (default: the placeholder) — ignored inside a Field, whose label names it. */
  ariaLabel?: string
  viewportList?: boolean
}): React.JSX.Element {
  const listId = useId()
  const inField = useInField()
  // WP 8.5: inside a Field, its error / hint describes the picker and marks it invalid.
  const fieldAria = useFieldAria()
  const selected = options.find((o) => o.id === value) ?? null
  const [text, setText] = useState(selected?.label ?? '')
  const [open, setOpen] = useState(false)
  // Audit UX-7: the focus a picker gets on ARRIVAL (autoFocus) selects its text but leaves the list
  // closed, so it doesn't cover the form the user is about to read. Any later focus (Tab back, a
  // click), typing, ↓ or Enter opens it exactly as before.
  const arrival = useRef(!!autoFocus && !openOnArrival)
  // True while the list is closed only because of the arrival rule: the first ↓ then opens AND
  // moves, so arrival → ↓ → Enter picks the row it always did; a left click opens it.
  const arrivalClosed = useRef(false)
  const [active, setActive] = useState(0)
  // WP 8.4: Enter never creates. The "Create …" row is reached only explicitly — ↓ past the last
  // match (or onto it when nothing matches) or the mouse — and only then does Enter open the
  // create dialog. A typo plus Enter used to become a new record ("Sal" next to "Sales").
  const [onCreateRow, setOnCreateRow] = useState(false)
  // Enter pressed with nothing matching: say how to create (accountant mode shows it only then).
  const [enterMissed, setEnterMissed] = useState(false)
  const simple = useMode() === 'simple'
  const t = useT()
  const wrapRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLDivElement>(null)

  const filtered = useMemo(() => {
    const q = text.trim().toLowerCase()
    if (!q || q === selected?.label.toLowerCase()) {
      // Unfiltered list: the first 50, always including the current value (wherever it sits).
      const head = viewportList ? options : options.slice(0, 50)
      return selected && !head.some((o) => o.id === selected.id) ? [selected, ...head.slice(0, 49)] : head
    }
    const matchesName = nameSearchTerms(q)
    const matches = options.filter((o) => matchesName(o.label) || o.barcode?.toLowerCase().includes(q))
    // Exact barcode match ranks first (scanner input lands here before onScan can even fire).
    matches.sort((a, b) => {
      const aExact = a.barcode && a.barcode.toLowerCase() === q ? 0 : 1
      const bExact = b.barcode && b.barcode.toLowerCase() === q ? 0 : 1
      return aExact - bExact
    })
    return viewportList ? matches : matches.slice(0, 50)
  }, [options, text, selected, viewportList])

  /** Index of the current value in the rendered list (0 when none). */
  const selectedIndex = (): number => Math.max(0, selected ? filtered.findIndex((o) => o.id === selected.id) : 0)

  useEffect(() => {
    setText(selected?.label ?? '')
    // Options can arrive after an autofocused picker opened: keep the highlight on the value.
    if (selected) setActive(selectedIndex())
    // eslint-disable-next-line react-hooks/exhaustive-deps -- re-run only when the value's label changes
  }, [selected?.label])

  // The options can be re-ordered (or the value change id) while the list is open: keep the
  // highlight on the value — but only while the text is the value's label, never over a search.
  useEffect(() => {
    if (selected && text.trim().toLowerCase() === selected.label.toLowerCase()) setActive(selectedIndex())
    // eslint-disable-next-line react-hooks/exhaustive-deps -- deliberately not on every keystroke
  }, [selected?.id, filtered])

  useEffect(() => {
    const onDoc = (e: MouseEvent): void => {
      if (!wrapRef.current?.contains(e.target as Node) && !listRef.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [])

  const pick = (opt: PickerOption | undefined): void => {
    if (!opt) return
    onPick(opt.id)
    setText(opt.label)
    setOpen(false)
  }

  const typedName = nameWordKey(text)
  const showCreate = onCreate && typedName && !options.some((o) => nameWordKey(o.label) === typedName)
  const showList = open && (filtered.length > 0 || !!showCreate)
  useLayoutEffect(() => {
    if (!viewportList || !showList) return
    const position = (): void => {
      const anchor = wrapRef.current?.getBoundingClientRect()
      const list = listRef.current
      if (!anchor || !list) return
      const top = anchor.bottom + 4
      const below = window.innerHeight - top - 8
      const above = anchor.top - 12
      const opensAbove = below < 120 && above > below
      Object.assign(list.style, {
        top: opensAbove ? 'auto' : `${top}px`,
        bottom: opensAbove ? `${window.innerHeight - anchor.top + 4}px` : 'auto',
        left: `${anchor.left}px`, width: `${anchor.width}px`,
        maxHeight: `${Math.max(0, opensAbove ? above : below)}px`
      })
    }
    position()
    window.addEventListener('resize', position)
    window.addEventListener('scroll', position, true)
    return () => {
      window.removeEventListener('resize', position)
      window.removeEventListener('scroll', position, true)
    }
  }, [showList, viewportList])
  useEffect(() => {
    if (viewportList && showList) listRef.current?.querySelector('[data-active="true"]')?.scrollIntoView?.({ block: 'nearest' })
  }, [active, onCreateRow, showList, viewportList])

  const list = (
    <div ref={listRef} id={listId} role="listbox" className={`t-menu-in overflow-auto rounded-lg border border-line bg-raised p-1 shadow-elev-2 ${viewportList ? 'fixed z-50' : 'absolute top-full right-0 left-0 z-30 mt-1 max-h-64'}`}>
      {filtered.map((o, i) => (
        <div
          key={o.id}
          id={`${listId}-${o.id}`}
          role="option"
          aria-selected={!onCreateRow && i === active}
          data-active={!onCreateRow && i === active}

          className="kbar-row cursor-pointer rounded-md px-2.5 py-1.5"
          onMouseEnter={() => {
            setActive(i)
            setOnCreateRow(false)
          }}
          onMouseDown={(e) => {
            e.preventDefault()
            pick(o)
          }}
        >
          <span className="text-detail">{o.label}</span>
          {o.sub && <span className="ml-2 text-caption text-muted">{o.sub}</span>}
        </div>
      ))}
      {showCreate && (
        <div
          id={`${listId}-create`}
          role="option"
          aria-selected={onCreateRow}
          data-create="true"
          data-active={onCreateRow}
          data-testid={testId ? `${testId}-create` : undefined}
          className="kbar-row mt-1 cursor-pointer rounded-md border-t border-line px-2.5 py-1.5 text-detail font-medium text-amber"
          onMouseEnter={() => setOnCreateRow(true)}
          onMouseDown={(e) => {
            e.preventDefault()
            onCreate(text.trim())
            setOpen(false)
            setOnCreateRow(false)
            setText(selected?.label ?? '')
          }}
        >
          {simple ? t('simple.picker.create', { name: text.trim() }) : <>Create “{text.trim()}”</>}
        </div>
      )}
      {showCreate && filtered.length === 0 && !onCreateRow && (simple || enterMissed) && (
        <div className="px-3 pb-1.5 text-caption text-muted" data-testid={testId ? `${testId}-nomatch` : undefined}>
          {simple ? t('simple.picker.noMatch', { name: text.trim() }) : 'No match — ↓ to create'}
        </div>
      )}
    </div>
  )

  return (
    <div ref={wrapRef} className={`relative ${className ?? ''}`}>
      <input
        className={inputCls}
        data-testid={testId}
        value={text}
        placeholder={placeholder}
        role="combobox"
        aria-label={inField ? undefined : (ariaLabel ?? placeholder)}
        aria-describedby={fieldAria['aria-describedby']}
        aria-invalid={fieldAria['aria-invalid']}
        aria-autocomplete="list"
        aria-expanded={open && (filtered.length > 0 || !!showCreate)}
        aria-controls={listId}
        aria-activedescendant={open && onCreateRow && showCreate ? `${listId}-create` : open && filtered[active] ? `${listId}-${filtered[active]!.id}` : undefined}
        autoFocus={autoFocus}
        onFocus={(e) => {
          e.target.select()
          if (arrival.current) {
            arrival.current = false
            arrivalClosed.current = true
          } else {
            arrivalClosed.current = false
            setOpen(true)
          }
          // Highlight the current value, not the first option — a pre-filled line (an AI or
          // GSTR-2B draft) must not change ledger on a stray Enter.
          setActive(selectedIndex())
        }}
        onMouseDown={(e) => {
          // A left click on the arrival-focused box (already focused, so no focus event) opens it;
          // any other click behaves as before.
          arrival.current = false
          if (arrivalClosed.current && e.button === 0) {
            arrivalClosed.current = false
            setOpen(true)
          }
        }}
        onChange={(e) => {
          arrivalClosed.current = false
          setText(e.target.value)
          setOpen(true)
          setActive(0)
          setOnCreateRow(false)
          setEnterMissed(false)
          if (e.target.value.trim() === '') onPick(null)
        }}
        onKeyDown={(e) => {
          if (onScan?.(e)) return
          // ⌘↵ / Ctrl+↵ is the form's save shortcut — never a pick of the highlighted row. But a
          // name typed exactly and not yet picked is kept: pick it, hold this save back, and
          // re-send the shortcut once the form has the value.
          if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
            const typed = text.trim().toLowerCase()
            const exact = typed && typed !== selected?.label.toLowerCase() ? options.find((o) => o.label.toLowerCase() === typed) : undefined
            if (exact) {
              e.preventDefault()
              e.stopPropagation()
              pick(exact)
              const init = { key: 'Enter', metaKey: e.metaKey, ctrlKey: e.ctrlKey, bubbles: true }
              setTimeout(() => window.dispatchEvent(new KeyboardEvent('keydown', init)), 0)
            }
            return
          }
          if (!open && (e.key === 'ArrowDown' || e.key === 'Enter')) {
            const fromArrival = arrivalClosed.current
            arrivalClosed.current = false
            setOpen(true)
            // On arrival the list would have been open already: ↓ also moves, as it always did.
            if (!(fromArrival && e.key === 'ArrowDown')) return
          }
          if (e.key === 'ArrowDown') {
            e.preventDefault()
            if (showCreate && (filtered.length === 0 || active >= filtered.length - 1)) setOnCreateRow(true)
            else setActive((a) => Math.min(filtered.length - 1, a + 1))
          } else if (e.key === 'ArrowUp') {
            e.preventDefault()
            if (onCreateRow) {
              setOnCreateRow(false)
              setActive(Math.max(0, filtered.length - 1))
            } else setActive((a) => Math.max(0, a - 1))
          } else if (e.key === 'Enter') {
            e.preventDefault()
            if (showCreate && onCreateRow) {
              onCreate(text.trim())
              setOpen(false)
              setOnCreateRow(false)
              // The dialog decides what lands here (a new record, or an existing one it offered);
              // until then the field shows its current value, not the typed name.
              setText(selected?.label ?? '')
            } else {
              // Selects the highlighted match; with no match Enter does nothing (never creates).
              if (filtered.length === 0) {
                setEnterMissed(true)
                if (onEnterMiss) {
                  e.currentTarget.select()
                  onEnterMiss(text.trim())
                }
              }
              pick(filtered[active])
            }
          } else if (e.key === 'Escape') {
            setOpen(false)
            setOnCreateRow(false)
            setText(selected?.label ?? '')
          }
        }}
      />
      {showList && (viewportList ? createPortal(list, document.body) : list)}
    </div>
  )
}

export function LedgerPicker({
  value,
  onPick,
  placeholder = 'Ledger',
  filter,
  autoFocus,
  openOnArrival,
  onCreateRequest,
  className,
  testId = 'picker-ledger'
}: {
  value: number | null
  onPick: (id: number | null) => void
  placeholder?: string
  filter?: (l: Ledger, groups: Map<number, Group>) => boolean
  autoFocus?: boolean
  openOnArrival?: boolean
  onCreateRequest?: (name: string) => void
  className?: string
  testId?: string
}): React.JSX.Element {
  const ledgers = useLedgers()
  const groups = useGroups()
  const groupMap = useMemo(() => new Map(groups.map((g) => [g.id, g])), [groups])
  const options = useMemo(
    () =>
      ledgers
        .filter((l) => (filter ? filter(l, groupMap) : true))
        .map((l) => ({ id: l.id, label: l.name, sub: groupMap.get(l.groupId)?.name })),
    [ledgers, filter, groupMap]
  )
  return (
    <TypeAhead
      options={options}
      value={value}
      onPick={onPick}
      placeholder={placeholder}
      autoFocus={autoFocus}
      openOnArrival={openOnArrival}
      onCreate={onCreateRequest}
      className={className}
      testId={testId}
    />
  )
}

/** Audit A8 / UX-3: a bill's party picker — this side's parties first (customers on a sale,
 *  suppliers on a purchase), the ones used most recently on top, then cash / bank, the other side
 *  and other balance-sheet ledgers; never a tax, income or expense ledger (shared/voucherEdit/
 *  partyList.ts). The ledger already picked always stays in the list. */
export function PartyPicker({
  side,
  value,
  onPick,
  placeholder,
  autoFocus,
  onCreateRequest,
  className,
  testId = 'picker-party'
}: {
  side: PartySide
  value: number | null
  onPick: (id: number | null) => void
  placeholder: string
  autoFocus?: boolean
  onCreateRequest?: (name: string) => void
  className?: string
  testId?: string
}): React.JSX.Element {
  const ledgers = useLedgers()
  const groups = useGroups()
  const { data: recent } = useQuery({ queryKey: ['recentParties', side], queryFn: () => api.vouchers.recentParties(side), staleTime: 30_000 })
  const options = useMemo(() => {
    const groupMap = new Map(groups.map((g) => [g.id, g]))
    return partyPickerLedgers(ledgers, groups, side, recent ?? [], value).map((l) => ({ id: l.id, label: l.name, sub: groupMap.get(l.groupId)?.name }))
  }, [ledgers, groups, side, recent, value])
  return (
    <TypeAhead
      options={options}
      value={value}
      onPick={onPick}
      placeholder={placeholder}
      autoFocus={autoFocus}
      onCreate={onCreateRequest}
      className={className}
      testId={testId}
    />
  )
}

export function ItemPicker({
  value,
  onPick,
  onCreateRequest,
  className,
  viewportList,
  testId = 'picker-item'
}: {
  value: number | null
  onPick: (id: number | null) => void
  onCreateRequest?: (name: string) => void
  className?: string
  viewportList?: boolean
  testId?: string
}): React.JSX.Element {
  const items = useStockItems()
  const options = useMemo(
    () =>
      items.map((i) => ({
        id: i.id,
        label: i.name,
        sub: i.gstRate != null ? `${i.gstRate}% GST` : undefined,
        barcode: i.barcode
      })),
    [items]
  )

  // A hardware scanner types the barcode's characters in a fast burst terminated by Enter,
  // distinct from a human typing the item name — see @shared/barcode. On a recognized scan,
  // jump straight to that item instead of leaving it to the type-ahead filter.
  const detectorRef = useRef(createScanDetector())
  const onScan = useCallback(
    (e: React.KeyboardEvent<HTMLInputElement>): boolean => {
      const ch = e.key === 'Enter' ? '\r' : e.key.length === 1 ? e.key : null
      if (!ch) return false
      const code = detectorRef.current.feed(ch, performance.now())
      if (!code) return false
      const match = items.find((i) => i.barcode && i.barcode === code)
      if (!match) return false
      e.preventDefault()
      onPick(match.id)
      return true
    },
    [items, onPick]
  )

  return (
    <TypeAhead
      options={options}
      value={value}
      onPick={onPick}
      placeholder="Stock item"
      onCreate={onCreateRequest}
      className={className}
      onScan={onScan}
      testId={testId}
      viewportList={viewportList}
    />
  )
}

/** Find-or-create the CGST/SGST/IGST/Cess ledgers (under Duties & Taxes) and Round Off. */
export function useTaxLedgers(): {
  /** The component's ledger for the voucher's side (sales → output, purchases → input; see
   *  pickTaxLedger), created when none of that tax type exists. */
  ensure: (taxType: 'cgst' | 'sgst' | 'igst' | 'cess', side?: TaxSide) => Promise<number>
  ensureRoundOff: () => Promise<number>
} {
  const queryClient = useQueryClient()
  const ensure = async (taxType: 'cgst' | 'sgst' | 'igst' | 'cess', side: TaxSide = 'output'): Promise<number> => {
    const ledgers = await api.ledgers.list()
    const existing = pickTaxLedger(ledgers, taxType, side)
    if (existing != null) return existing
    const groups = await api.groups.list()
    const duties = groups.find((g) => g.name === 'Duties & Taxes')
    if (!duties) throw new Error('Duties & Taxes group missing')
    const created = await api.ledgers.create({
      name: taxType.toUpperCase(),
      groupId: duties.id,
      openingBalance: 0,
      gstin: null,
      stateCode: null,
      address: null,
      taxType,
      gstRate: null,
      hsn: null,
      tdsSectionId: null,
      pan: null,
      creditDays: null,
      exportType: null
    })
    await queryClient.invalidateQueries({ queryKey: ['ledgers'] })
    return created.id
  }
  const ensureRoundOff = async (): Promise<number> => {
    const ledgers = await api.ledgers.list()
    const existing = ledgers.find((l) => l.name.toLowerCase() === 'round off')
    if (existing) return existing.id
    const groups = await api.groups.list()
    const indirect = groups.find((g) => g.name === 'Indirect Expenses')
    if (!indirect) throw new Error('Indirect Expenses group missing')
    const created = await api.ledgers.create({
      name: 'Round Off',
      groupId: indirect.id,
      openingBalance: 0,
      gstin: null,
      stateCode: null,
      address: null,
      taxType: null,
      gstRate: null,
      hsn: null,
      tdsSectionId: null,
      pan: null,
      creditDays: null,
      exportType: null
    })
    await queryClient.invalidateQueries({ queryKey: ['ledgers'] })
    return created.id
  }
  return { ensure, ensureRoundOff }
}
