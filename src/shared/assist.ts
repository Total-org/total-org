// Ask Total (WP 10.1, plan 2026-10-13 §5): the shapes the deterministic assistant (src/main/assist/)
// returns to the renderer. Pure types + Zod for the IPC payloads. Nothing here talks to a model or
// the network: every answer is a templated sentence over figures the EXISTING read services
// computed, and an entry request becomes an `ai_drafts` row (source 'assistant', origin
// 'ask-total') that opens in the simple flow pre-filled — it never posts by itself.
import { z } from 'zod'
import type { AiFigure } from './ai'
import type { MoneyHow } from './simple/intents'
import type { SimpleIntentDraft } from './simple/intents'

/** The origin stored on an Ask Total draft (ai_drafts.origin is free text — the CHECK covers
 *  `source` only, which already allows 'assistant'; no migration). */
export const ASK_TOTAL_ORIGIN = 'ask-total'

/** What the classifier understood (src/main/assist/classify.ts). */
export type AssistMeasure = 'profit' | 'sales' | 'purchases' | 'expenses'
export type AssistPeriodRule = 'today' | 'yesterday' | 'thisMonth' | 'lastMonth' | 'thisQuarter' | 'lastQuarter' | 'fyToDate' | 'lastFy' | 'month'

export interface AssistPeriod {
  rule: AssistPeriodRule
  from: string
  to: string
}

export type AssistHowTo =
  | 'bill' | 'purchase' | 'moneyIn' | 'moneyOut' | 'moveMoney' | 'returnSale' | 'returnPurchase' | 'bank' | 'customer' | 'product'
  | 'stockCount' | 'gst' | 'backup' | 'language' | 'openings' | 'undo' | 'features' | 'reminder'

/** An entry the user asked to record, as typed (names and words — resolved in main). */
export interface AssistEntrySlots {
  action: 'money_out' | 'money_in' | 'sale' | 'purchase'
  /** Paise (parseAmountText), absent = not said. */
  amount?: number
  /** Quantity in thousandths (3 bags = 3000). */
  qtyMilli?: number
  /** The product ("bags"), or what it was for ("rent", "tea"). */
  what?: string
  /** A person / business named ("Ramesh", "Sita"). */
  party?: string
  how?: MoneyHow
  /** ISO (resolveDateText against the working date). */
  date?: string
  /** "Ramesh ko 5000 mila" — read as money in from Ramesh; the answer says so. */
  readAs?: 'koMila'
  /** "3 bags at 300 each" / "@ 300" / "300 per bag": `amount` is the price of ONE, not the total. */
  perUnit?: boolean
}

export type AssistIntent =
  | { kind: 'yearReview' }
  | { kind: 'owed'; side: 'receivable' | 'payable'; party?: string }
  | { kind: 'gst' }
  /** `about` (audit 2 #4): what the question narrows the figure to ("diesel", "office chair") —
   *  the answer resolves it or says it can't split by it; absent = the whole figure.
   *  `aboutLoose`: no connector introduced it ("Tata Namak kitna becha") — it narrows only when it names
   *  a record in the books; otherwise the whole figure is answered as before. */
  | { kind: 'figure'; measure: AssistMeasure; period: AssistPeriod; periodSaid: boolean; about?: string; aboutLoose?: true }
  | { kind: 'money'; which: 'cash' | 'bank' | 'both' }
  /** `loose`: read from "<name> kitna hai" — an unknown name is "not understood", not "no such product". */
  | { kind: 'stock'; item?: string; low?: boolean; loose?: boolean }
  | { kind: 'open'; target: string }
  | { kind: 'howto'; task: AssistHowTo }
  | { kind: 'meaning'; term: string }
  | { kind: 'entry'; entry: AssistEntrySlots }
  /** WP 10.8: "5000 Ramesh" — an amount and a name with no word for which way the money went. */
  | { kind: 'direction'; amount: number; party: string }
  /** "bill 42", "invoice no 42 kiska hai", "supplier bill M-7 paid?" — a bill by its number: a sales
   *  bill by its own number, a purchase by the supplier's bill no.; `side` only when the question
   *  says which (absent = both). The number is lower-case, as typed. */
  | { kind: 'bill'; number: string; side?: 'sale' | 'purchase' }
  /** "TDS kitna dena hai", "how much TCS this month" — the Taxes screen's withholding figures. */
  | { kind: 'withholding'; which: 'tds' | 'tcs' }
  /** "salary kitni gayi is mahine", "payroll last month" — the Payroll screen's pay runs. */
  | { kind: 'payroll'; period: AssistPeriod; periodSaid: boolean }
  /** Phase 3b part 2: a task that becomes a plan of proposals in the approval queue — "remind
   *  everyone 30 days late" (minDays, default 1), "book October's bills" (month 'YYYY-MM';
   *  `monthSaid` false = this month, and the answer says so). */
  | { kind: 'task'; task: 'remind_late'; minDays: number }
  | { kind: 'task'; task: 'book_bills'; month: string; monthSaid: boolean }
  | { kind: 'unknown' }

export type AssistIntentKind = AssistIntent['kind']

/** Where a link / chip goes — a screen name + params the renderer maps through a whitelist
 *  (src/renderer/src/simple/askTargets.ts), never a free-form route. */
export interface AssistTarget {
  screen: string
  params?: Record<string, string | number | boolean>
}

export interface AssistLink {
  label: string
  target: AssistTarget
}

/** A figure in an answer: an AiFigure (the AI panel's chip shape) whose `source` names the
 *  service row / report it came from, plus where the chip opens. Always `sourced` — the number
 *  IS the service's figure, never typed by anyone. */
export interface AssistFigure extends AiFigure {
  target?: AssistTarget
}

/** "Which Ramesh?" — the options re-ask with the pick (never a guess). */
export interface AssistChoice {
  slot: 'party' | 'item' | 'bill'
  question: string
  options: { id: number; label: string; sub?: string }[]
}

/** What the simple flow opens with (the screen's own params). */
export type AssistPrefill =
  | { screen: 'simple-money-out'; who: 'supplier' | 'expense' | 'owner'; party?: number; payee?: number; amount?: number; how?: MoneyHow; date?: string; note?: string }
  | { screen: 'simple-money-in'; who: 'customer' | 'owner'; party?: number; amount?: number; how?: MoneyHow; date?: string; note?: string }
  | { screen: 'simple-sell'; party?: number; itemId?: number; qtyMilli?: number; rate?: number; amount?: number; how?: MoneyHow | 'credit'; date?: string; note?: string }
  | { screen: 'simple-buy'; party?: number; itemId?: number; qtyMilli?: number; rate?: number; amount?: number; how?: MoneyHow | 'credit'; date?: string; note?: string }

export interface AssistEntryOffer {
  /** The intent kind the flow will save (simple:post). */
  kind: 'money_out' | 'money_in' | 'sale' | 'purchase'
  prefill: AssistPrefill
  /** The flow's own intent built from the prefill (what Save would send), when complete. */
  intent: SimpleIntentDraft | null
  /** Plain sentences from simple:preview (rehearsed, nothing saved), when complete. */
  sentences: string[]
  /** Why it can't be saved as it stands (the flow asks) — a plain sentence; null = ready. */
  missing: string | null
  /** The signed-in role may record entries (accountant / owner, or a company without users). */
  canDraft: boolean
}

export interface ReviewMonth {
  month: string
  sales: number
  purchases: number
  statementRows: number
  openRows: number
}

export interface YearReview {
  from: string
  to: string
  hasBank: boolean
  months: ReviewMonth[]
}

export interface AssistAnswer {
  review?: YearReview
  intent: AssistIntentKind
  /** Always 'total': the deterministic assistant answered (the panel says "Total answered this
   *  itself"); model answers come through the AI panel's own events. */
  answeredBy: 'total'
  sentences: string[]
  figures: AssistFigure[]
  links: AssistLink[]
  choice?: AssistChoice
  entry?: AssistEntryOffer
  /** "I can't answer that yet; try these" — 3 questions. */
  suggestions?: string[]
  /** Glossary search (plain words). WP 10.3: the panel also searches the help articles (renderer). */
  help?: { term: string; plain: string; explain: string }[]
  /** "Open X": where the panel goes right away (resolved by the search service / the place words). */
  open?: AssistTarget
  /** Phase 3b part 2: a task the queue can hold as one plan — what it would gather now (Ask Total
   *  reads it; nothing stored) and whether this user may prepare it (assist:plan). */
  task?: { preview: import('./aiPlans').PlanPreview; canPlan: boolean }
  /** Not understood: with AI on, the panel may pass the question to the model. */
  understood: boolean
}

export interface AssistDraftResult {
  draftId: number
  prefill: AssistPrefill
}

const iso = z.string().regex(/^\d{4}-\d{2}-\d{2}$/)
const picks = z
  .object({ party: z.number().int().positive().optional(), item: z.number().int().positive().optional(), bill: z.number().int().positive().optional() })
  .strict()
  .optional()

/** assist:ask (viewer) and assist:draft (accountant+): the question as typed, the working date
 *  and any answers to an earlier "Which …?". */
export const assistAskSchema = z
  .object({
    text: z.string().trim().min(1).max(500),
    today: iso.optional(),
    picks,
    lang: z.enum(['en', 'hi', 'hinglish']).optional()
  })
  .strict()
export type AssistAskInput = z.input<typeof assistAskSchema>

/** assist:draft:discard (accountant+): the flow an Ask Total draft opened was left without saving. */
export const assistDiscardSchema = z.object({ draftId: z.number().int().positive() }).strict()
