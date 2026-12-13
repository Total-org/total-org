// One snapshot for both Ask Total and the optional AI tool. Only dates and counts leave this
// service. Activity is evidence of an entry, never proof that a month or an account is complete.
import type { CompanyInfo } from '@shared/domain'
import type { YearReview, ReviewMonth } from '@shared/assist'
import { addMonths, monthBounds } from '@shared/closeChecklist'
import { fyFromStartYear } from '@shared/dates'
import type { DB } from '../db/connection'
import { bankLedgers } from './banking'
import { statementActivity } from './bankImport'
import { IN_BOOKS } from './vouchers'

/** Last twelve completed calendar months, clipped to the exact opening day of the books. */
export function reviewYear(db: DB, company: CompanyInfo, today: string): YearReview | null {
  const current = today.slice(0, 7)
  const start = monthBounds(addMonths(current, -12)).from
  const opened = company.booksBeginDate ?? fyFromStartYear(company.booksFrom).from
  const from = opened > start ? opened : start
  const to = monthBounds(addMonths(current, -1)).to
  if (from > to) return null

  return db.transaction((): YearReview => {
    // Count bill headers, so neither multiple items nor split payments duplicate a bill.
    const bills = db.prepare(`
      SELECT substr(v.date, 1, 7) AS month,
             SUM(vt.kind = 'sales') AS sales, SUM(vt.kind = 'purchase') AS purchases
      FROM vouchers v JOIN voucher_types vt ON vt.id = v.voucher_type_id
      WHERE v.date BETWEEN ? AND ? AND vt.kind IN ('sales', 'purchase') AND ${IN_BOOKS}
      GROUP BY substr(v.date, 1, 7)
    `).all(from, to) as Pick<ReviewMonth, 'month' | 'sales' | 'purchases'>[]
    const bank = statementActivity(db, from, to)
    const months: ReviewMonth[] = []
    for (let month = from.slice(0, 7); month < current; month = addMonths(month, 1)) {
      const b = bills.find(row => row.month === month)
      const s = bank.find(row => row.month === month)
      months.push({ month, sales: b?.sales ?? 0, purchases: b?.purchases ?? 0, statementRows: s?.statementRows ?? 0, openRows: s?.openRows ?? 0 })
    }
    return { from, to, months, hasBank: bank.length > 0 || bankLedgers(db).length > 0 }
  })()
}
