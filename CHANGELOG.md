# Changelog

All notable changes to Total are listed here, newest first. The format follows
[Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Each entry links the pull request that
made the change (`#N` = `https://github.com/IrminFlow/total/pull/N`). The full text of each
release is on the [GitHub releases page](https://github.com/IrminFlow/total/releases).

How to read it: **plain words first** (what a shop owner sees), then **for accountants** (figures
that changed, and why), then **for developers** (migrations, new IPC namespaces). Released
versions are grouped as Added / Changed / Fixed instead.

Things to know about the version numbers:

- 0.6.0 and 0.9.0 were never tagged. The Phase 2 and 3 work shipped together as 0.7.0, and the
  Phase 5 and 6 work shipped together as 0.10.0.
- Versions before 0.5.0 (0.1.0 to 0.4.0, August 2026) are on the releases page and not repeated here.
- 0.12.0 (2026-10-22) is the first release after 0.11.0; it carries Phases 7, 9 and 10 together.
- Anything this file calls "unverified" is marked UNVERIFIED in the code or in the release notes it
  was taken from. The privacy-related ones are in [docs/ai-and-privacy.md](docs/ai-and-privacy.md).

## [Unreleased]

**Ledger balances and manufacturing prices**. Masters shows each ledger’s balance at the end of the working period. Bulk selection starts only when you ask for it. Manufacture suggests the average price paid for the chosen item and shows raw materials’ purchase prices alongside their stock costs. Ledger and item pickers match names in either word order.

**Create company**. The five-step wizard shows state names, four business choices, three GST
choices, and a single start-date field. Review your answers and use Edit to go back to them.
Press Escape to return to the company list. Click a company to select it and double-click to open it.

**AI service changes**. Switching services clears unsaved keys and asks for a fresh approval
before sending queued bills. Turning off AI cancels active work. Bills awaiting AI processing
when Total upgrades return to the queue for approval.

**Website downloads** ([#298](https://github.com/Total-org/total-org/pull/298)). Choose the Apple silicon Mac
installer or the Windows preview on the home page. The version check and downloads work again when
GitHub refuses the site’s optional token.

**Check the last 12 months for gaps** ([#301](https://github.com/Total-org/total-org/pull/301)).
In either view, open Ask Total to compare monthly sales bills, purchase bills and imported
bank rows. See how many bank rows still need matching. This works offline and changes no entries.
The optional AI helper can also request these counts.

**AI bookkeeper on Home** ([#299](https://github.com/Total-org/total-org/pull/299)). Both views bring
AI setup, questions, bills, bank statements, month-end checks and review together. A bill that needs
your attention stays visible even if there’s nothing ready to approve. Opening these tools does not
send a document or post an entry.

## [0.12.7] - 2026-11-19

**The balance sheet says how much of its profit line is earlier years** ([#294](https://github.com/Total-org/total-org/pull/294),
readiness review R7, FIG-B-2). In a year you have not closed, the one "Profit & Loss A/c" line on the
liabilities side held the profit of earlier years and this year's together. It now has two lines under
it, "Opening balance" (earlier years that no closing journal has carried over) and "Current period"
(this financial year). They add up to the line; the line and every total keep their figures; they also
show in the PDF / CSV, the comparative view and the CA pack's balance-sheet file. Once a year is
closed its profit sits in Retained Earnings as before, and its opening part is nil.

**The GST cards show a GSTR-1 date that has gone by** (#293, readiness review R6, UI-1 and UI-2). The
Gateway's Compliance card used to pair a month with the next month's GSTR-1 date ("Oct 2026 —
GSTR-1 in 23 days" on 18 Nov, when October's was due 11 Nov). It now shows October's own date and
says "GSTR-1 7 days late"; a GSTR-1 you marked filed says "GSTR-1 filed". The simple Taxes card
says "this date has passed; file it as soon as you can" beside a due date that has gone by, as the
Taxes screen already did, in English, Hindi and Hinglish. No figure moves. Also fixes e2e scenario
28, which picked the wrong invoice on days when the new invoice's number was a day in an earlier
invoice's date.

**Every release is signed only after the owner approves it** (#292, readiness review R5). A new
version is published only together with its signed check file, and the signing step waits for the
owner's click. The Mac app no longer carries the build machine's file paths (SEC3-3). An Intel Mac
is told there is no download for it (Total for Mac needs Apple silicon); it is never offered the
Apple silicon file (SEC3-7).

**A locked screen stays locked until the passphrase is typed** (#291, readiness review SEC2-6).
In a business with a passphrase and no people with PINs, locking the screen (⌘L, Lock now, or the
idle lock) now holds when you switch business or restart Total: opening it again asks for the
passphrase, even on a computer that remembers it. Typing the passphrase opens the books and ends
the lock. Lock and safety says this before you lock. A business without a passphrase keeps the
plain privacy screen. **An owner's new PIN needs 6 digits** (SEC-13): adding an owner, changing an
owner's PIN, or making someone an owner now asks for at least 6 digits; PINs already set keep
working, and accountants and viewers keep 4. Also fixed: a refused encrypted-backup import no
longer leaves an unlocked copy of the books in the temporary folder (SEC3-2), the bank
bulk-payment file drops every character a spreadsheet would read as the start of a formula, `-` and
tab included (SEC3-5), and recording an MSME bill's day of acceptance is saved together with its
edit-log row, with plain messages when it is refused (SEC3-4).
For developers: `<dataRoot>/screen-locks.json` (`services/screenLocks.ts`), `shared/pinRules.ts`,
error codes `screen_locked_passphrase`, `owner_pin_short`, `owner_pin_needed`, `msme_acceptance_*`.

**GST returns follow the registration of the month you file** (#290, 1.0 readiness review FIG-G-3).
A month in which the business was under the composition scheme no longer shows a GSTR-1 or GSTR-3B
with its sales as nil-rated: the screen says "A composition dealer files CMP-08 and GSTR-4, not this
return", and the file can't be exported. GSTR-2B says there is no GST credit to reconcile (a
composition dealer can't claim it). This goes by the month, not today: a business that moved from
regular to composition (or whose registration was cancelled) still opens, checks and exports the
returns of its regular months — before, today's composition blocked them, and a cancelled
registration hid the GST screens. A month the registration changed in counts as a regular month
(s.39(1) "or part thereof"), and a quarterly filer's month goes by its quarter; the bills of the
other days are listed with a "Check with your CA" warning. A month before a new registration
says when the registration took effect. **An advance from a customer with no GST rate is now
pointed out** (FIG-G-2): GSTR-1 Table 11A leaves such an advance out, and the GSTR-1 checks and
the simple Taxes screen (step 1) now say so and send you to your CA — Total does not add it by
itself. No figure in any return or report changes. Marked "Check with your CA" (Q60, Q61).

## [0.12.6] - 2026-11-18

**A bill uses the advance the customer already paid** (#288, readiness review FIG-G-1). When a
customer pays ahead (Money in → "Is this for a bill you haven't made yet?" → Yes), their next bill
in Make a bill now shows "Use what they paid ahead (₹X)", ticked: the bill takes that money first
and "Paid how?" is only about what is left (a return kept for the next bill counts too). Before, the bill stayed unpaid on Home, People and the
sales list, and Total offered a reminder to a customer who had paid in full. Untick it when the
money was for another order. Record a purchase does the same with money you paid a supplier ahead.
For accountants: the bill is set against the advance by its own bill-wise "against" reference, as
in the full editor, so GSTR-1 Table 11B now shows the advance used for a customer with a GST
rate. Bills saved before keep their figures. Such a bill with products opens in the full invoice
editor, which lists what it is set against.

**TDS: when a contractor's year goes over the limit, the earlier bills are counted too** (#289, 1.0
readiness review FIG-B-1). Five ₹25,000 bills to a 194C contractor take the year to ₹1,25,000 —
over the ₹1,00,000 limit — so all five are liable: ₹1,250. The TDS banner on the fifth bill or
payment now offers ₹1,250 and says ₹1,00,000 of it is for 4 earlier sums; it used to offer ₹250.
The same when the crossing bill is itself over ₹30,000 (four ₹25,000 bills, then ₹40,000: ₹1,400,
not ₹400). If only the bill's own share is deducted, the earlier bills now stay on TDS → Eligible
instead of disappearing. The simple Money out note says the same, and a payment run deducts it. For
accountants, on books that have TDS: the Eligible list, the suggestions and the late-deduction
interest change where a sum crossed the yearly limit with smaller undeducted sums before it, where
a bill that used up an advance was deducted (the advance is no longer counted twice in the year's
total, and an advance that was liable leaves the Eligible list — the bill's deduction covers it,
late, with its interest on the Deducted tab), where a deduction's base was wider than its own sum
(only its own sum counts towards the limit; the tax on the extra covers, late, an earlier bill that
was already liable), and where a payment followed a debit note (the note is no longer taken as
money paid). TCS shares these rules: a sale with TCS collected that uses up an earlier advance
receipt now covers it on the TCS Eligible list. No saved voucher, ledger or return changes. 194Q is
unchanged (only the part above ₹50 lakh). Marked "Check with your CA" (Q59): the proviso to
s.194C(5) could not be read from an official copy.

**Bills print on a 2-inch (58 mm) receipt printer** (#284, audit PROD-11). Settings → Bills &
printing asks "How do you print your bills?" — on A4 paper, or on a receipt printer 3-inch (80 mm)
or 2-inch (58 mm), the small till-roll printer most shops have. Pick one and Make a bill, the
save card, the sales list and the counter print to fit it. The new "Receipt 58mm" print keeps
about 32 characters a line, wraps long product names, prints each tax one line at a time
and puts the UPI pay QR above its words. A bill to a GST-registered buyer, or to another state,
prints as the full A4 tax invoice instead, and so does a bill of ₹50,000 or more to a buyer
without a GSTIN, or one with a delivery address. The print says why in one line, on the counter too.
This applies to the existing 3-inch (80 mm) receipt as well, which now also prints each product's HSN
code under its name, each tax with its rate (CGST 9 %, SGST 9 %, cess) and a signature line, as GST
rule 46 asks of a tax invoice. No figures change. *For developers*: built-in template `receipt-58mm`
(page `Roll58`); the A4 prints are byte-identical; the 80 mm receipt changes only as above; the setting writes through the
existing `template:setDefault` / `counter:setConfig`.

## [0.12.5] - 2026-11-15

**Discounts booked on an account now come off the GST value** (#279, WP 2d, owner's decision
13 Nov). A sales bill, or a credit or debit note, with a discount booked on an income or expense
account (for example "Discount given", or an account under Sales Accounts) whose GST was charged
on the value after the discount now reports that value in GSTR-1, GSTR-3B and GSTR-9 (CGST Act
s.15(3)(a)). *For accountants*: this changes the figures of such bills in every month, including
months already filed. The owner approved this. A bill that charged GST on the value BEFORE the
discount is still reported as charged — the tax collected is paid over — and the GSTR-1 checks
list it. A round-off account is never a discount. A credit note is never netted, and a business that
e-invoices keeps the value before the discount (owner, 14 Nov). The e-invoice and the print still show the value
before the discount; that is question 58 for your CA. Bills with the discount on the item line
were always right and do not change.

**TDS: a purchase return now lowers the supplier's yearly limit** (#280, owner's decision 13 Nov).
When you give a supplier a debit note (goods sent back, short work), Total now takes it off what has
been credited to them for the year. Later bills are tested against the lower total. A return does
not cancel a deduction that was already due before it, and once the year's limit has been crossed
a return lowers nothing (later bills of that year stay liable). A return never turns a payment into
an advance. *For accountants*: this changes which bills
Total lists as "TDS needed", in every year, including years already closed. The owner approved
this. The reading is question 56 for your CA.

**Simple polish** (#282, audit A9): the Taxes page now opens with the GST to pay and both due dates (the
same figure as Home) and one button to the plain GST screen; the full-app returns sit under "For your CA".
⌘K in a simple business says "Try: a customer's name, an amount like 5000, a bill number like 12, or Taxes" instead of filter codes, and is
a named dialog for screen readers in both modes. GSTR-1 / GSTR-3B no longer show the test-portal card
unless you switch it on under Options. The company list, Settings → About, Company details and the agent
mirror name the folder Total really uses (a moved folder too), not always "~/Documents/total" — and the
mirror's path now includes its `companies` folder.

## [0.12.4] - 2026-11-14

**Tally import: a debit note "against" an invoice stays part of that invoice** (#281, second audit COR2-4, owner's answer to Q5):
when a Tally debit note (or journal) to a customer is set Agst Ref invoice S/1, Total now adds it to S/1
(₹11,800 + ₹1,180 = ₹12,980 due on S/1), exactly as Tally shows it, instead of making a separate bill named
after the note. A note against an invoice already paid opens that invoice again for the note's amount.
Bill-wise lists, reminders and "pay this bill" now match Tally. The same holds on the supplier side: a
journal or note crediting a supplier against their bill P/1 (freight, say) adds to P/1.
- For accountants: only imports from now on; books imported before are unchanged. Party totals were already
  right. Debit / credit notes and journals only — invoices keep the old path (GSTR-1 11B). An imported debit note against a B2CL invoice now goes to GSTR-1 9B CDNUR (typ B2CL),
  like a note keyed into Total (it used to fall into B2CS); the added amount ages from the bill's own date
  (MSME s.43B(h), Form 1, rule 37 — the A1 CA point).

**Returning an old SEZ / export bill takes back the GST that bill charged** (#278, second audit COR2-3, owner's answer to Q4):
a bill made before 8 Nov 2026 to a customer marked SEZ or export could carry GST (IGST, or CGST + SGST for
an SEZ unit in your state). A return of such a bill now takes that GST back, in simple Returns and in the
full credit-note editor, so the bill and its return net to nil (before, ₹180 on a ₹1,000 bill stayed owing).
Both say so, with a "check with your CA" badge.
- For accountants: only new credit notes change; every saved note and every return reads as before (CGST Act s.34).

**GST you can't claim back now counts as cost** (#277, WP 2d, owner's decision 13 Nov). When Record a
purchase or Money out's GST bill is answered "No, I can't claim it", Total now also posts a small
entry that moves that GST from your GST accounts into the cost of what you bought. Your profit and
your GST balance are then right. The bill itself still shows the GST, so GSTR-2B still matches and
GSTR-3B shows it availed and reversed, as before. Undo removes both, moving the bill to the bin
takes the entry with it, and a return moves the returned part back out of the cost. For now this
covers expense bills and bills typed as an amount; a bill of products keeps the mark only. *For accountants*: bills
already in your books, and bills marked in the full purchase editor, are unchanged; post the journal
yourself there.

**A warning when a bill's "GST can't be claimed" mark changes after a return was saved** (#276, second audit COR2-1, owner's answer to Q2):
when you tick or untick "GST credit blocked (s.17(5))" on a purchase that already has a debit note
against it, Total now names the notes whose own mark no longer matches, so you can open them and set
it the same way; the GSTR-3B and GSTR-1 screens keep listing such notes until they match. A new debit note
still takes the mark from the bills it returns (as since #263).
- For accountants: nothing is recalculated — every saved note keeps the mark it was saved with, so no
  GSTR-3B / GSTR-9 figure moves. Until the note is fixed, Table 4 is off by its tax (the warning says so).

**The MSME day of acceptance travels with your books** (#275, WP 2d). The day you record on a micro or
small supplier's bill (Payables → MSME → Accepted → Change) is now in the books export, and an import
puts it back. Undoing an import puts back the day the bill had before. *For accountants*: no figure
changes. A Books workbook exported before this version has no days in it, so importing one over your
books with "update" uses the bill dates for those bills again. Imports from Busy, Zoho or Excel never
touch a recorded day, or a bill's "can't claim this GST" mark. A new debit note imported from them that
returns only bills marked "can't claim" now takes that mark, as it would in the purchase editor. If you record a day after an import,
undoing that import keeps it.

## [0.12.3] - 2026-11-13

**Small fixes from the second audit** (#274, second audit #10):
- The setup list's "Add your first customer or supplier" is no longer ticked by the "Cash sale" walk-in customer
  that the first cash bill creates (UX2-2).
- The first-run setup page has a banner and a main part for screen readers (UX2-4).
- The ITC-04, GSTR-9 and IMS CSV files neutralise a name or note that starts with `=`, `+`, `-` or `@`, as every
  other CSV already did, so a spreadsheet never runs it as a formula (SEC-16).
- Six places that wrote today's date in UTC (a day behind in India before 5:30 am) now use the local date: the bulk
  edit date, the transport document date, two export titles, the books export file name and the log file name
  (COR-4); a test keeps it that way. CI runs the unit tests in India's time zone (HEALTH-5).

**Ask Total no longer answers a narrow question with a total** (#273, second audit #4 / UX-14). "How much did I
spend on diesel?" used to get all of the month's costs, and "sales of office chair this year" the whole year's
sales, as if they were the chair's. Now a named account answers with that account's own figure ("Rent: ₹2,000.00
in Sep 2025"); a product, customer or supplier gets "I can't split sales by product yet" with a link to their page;
anything else gets "I can't split costs by “diesel” yet" — never a figure that wasn't asked for. In Hindi and
Hinglish too.

**Home's GST tile says the month and the date for monthly filers** (#272, second audit UX2-1). A business that files
GST every month saw "So far this quarter: ₹90.00" with no date while the month was still running. It now says
"Nov 2026 so far: ₹90.00 — due 20 Dec" (in Hindi and Hinglish too). Quarterly filers see what they saw before. The
figures are unchanged.

**The e-invoice file leaves out bills that are not tax invoices** (#271, second audit #6). The e-invoice export used
to take every bill to a customer with a GSTIN — also a bill of only nil-rated goods, a composition dealer's bill
and an unregistered business's sale (whose file then had no seller GSTIN and failed the official schema). These
are bills of supply and take no e-invoice (rule 48(4) covers tax invoices and notes), so the export now leaves them
out. For accountants: only the e-invoice JSON changes; GSTR-1 / 3B and every report are unchanged.

**Updates downloaded by hand are checked before you open them** (#270, second audit SEC2-2 / SEC2-5). On a Mac (and on
Windows when the built-in updater fails), "Download now" used to open the new installer in your browser. Total now
downloads it itself and keeps it only when it matches the signed release list; then it offers "Open it" and
"Show in folder". A file that does not match is deleted and never opened. The built-in updater
also accepts only the file meant for this computer, not any other signed file of the release.

**Total no longer starts with a remote-debugging switch** (#270, second audit SEC2-3). A program on the same computer
could start Total with `--remote-debugging-port` and drive it from outside. The installed app now refuses to start
with these switches; CI checks every packaged build for it.

**A warning for discounts booked on a Sales account** (#269, WP 2d). A discount shown on an invoice
lowers its taxable value (CGST Act s.15(3)(a)). Total reads only a bill's sales lines, so a discount
debited to an account under Sales Accounts, or to "Discount given", is not taken off in GSTR-1. The GSTR-1 checks now name
these bills. *For accountants*: no figure changes. Whether to take such discounts off is a separate
decision, because it would change months already filed.
The TDS screen also gets a "Check with your CA" badge: a purchase return does not lower a supplier's
yearly TDS limit in Total today (question 56 in the CA list).

**Debit notes to customers under your own group names** (#266, WP 2d). A debit note to a customer
filed under a group such as "Trade Receivables", with no sales line on it, was read as a purchase
return. From now on a debit note records which side its party is on when you save it, and GSTR-1
takes it as an outward note. *For accountants*: debit notes already in your books are read exactly
as before, so no filed month moves, even if you edit them. When an edit does move a debit note between GSTR-1 and the purchase returns, Total says so (also in a bulk edit).
*For developers*: migration "debit-note party side" (`vouchers.snap_party_side`).

**A short user guide and an architecture page** (#267, Phase 6 prep). `docs/guide/` explains Total in
plain words for both ways of using it (simple screens and the full app); `docs/architecture.md`
is a one-page map of how it is built.

**Hindi and Hinglish say "beta"; Windows says "preview"** (#264, Phase 6 prep). The language pickers
(first-run setup, How Total looks in both modes) now show "हिन्दी (beta)" and "Hinglish (beta)" —
in Hindi, "(बीटा)" — because a native speaker has not reviewed the text yet. Windows is called a
preview in its help page, Settings → About (and, on Windows, simple Settings → Backups), the
README and on the website: it is tested automatically on every change, but few people have used it
on real computers yet. The reminder's message-language picker marks Hindi and Hinglish beta too.

**A warning when several lines share one guessed GST rate** (#265, WP 2d). On a bill typed as amounts,
a sales line whose account has no GST rate takes its rate from the GST the bill posts. When several
such lines share one bill, they all get one rate. If they were really at different rates (say 5 % and
18 %), the split by rate in GSTR-1 is wrong, even when the blend happens to land on a standard rate
such as 12 %. The GSTR-1 checks now warn about these bills and name them. *For accountants*: no
figure changes.

**GST you can't claim back (s.17(5))** (#263, WP 2d). The law blocks the GST credit on some
purchases: food and drinks, a car that carries people (and its repairs and insurance), club or gym
fees, staff holidays, building your own premises, personal use, and gifts or free samples. Record a
purchase and Money out's GST bill now ask "Can you claim this GST back?". In the full app the
purchase and debit-note editors have a "GST credit blocked (s.17(5))" box. *For accountants*: a
marked bill keeps its input-tax lines, so GSTR-2B still matches. GSTR-3B shows its credit in 4(A)(5)
and reverses it in 4(B)(1), as it already did for a supplier marked "blocked". Bills already in
your books are not marked and read exactly as before. *For developers*: migration "itc blocked"
(`vouchers.itc_blocked`); voucher payload `itcBlocked` (absent = keep).

**For developers: an upgrade matrix for 1.0** (#262, Phase 6 prep). A manual workflow (Actions → Upgrade
matrix) makes books with 0.10.0, 0.11.0, 0.12.0 and 0.12.1, opens them with the current code and
lists every report figure that differs, in one table. Nothing in the app changes.

**MSME: the 45 / 15 days run from the day you accepted the goods** (#261, WP 2d). Under the MSMED Act
(s.15, with s.2(b)'s Explanation), the time to pay a micro or small supplier runs from the day the goods
were delivered or the services rendered, or from the day the supplier removed a written objection
you raised within 15 days. That is not always the bill date. On Payables → MSME, each bill's
"Accepted" date now has a **Change** button. The pay-by date, s.16 interest, s.43B(h), MSME Form 1
and the cash forecast then count from the date you give. *For accountants*: bills without a recorded
date count from the bill date exactly as before. Nothing changes in existing books until you record
a date. *For developers*: migration "msme acceptance" (table `msme_acceptance`) and channel
`payables:msmeAcceptanceSet`.

## [0.12.2] - 2026-11-13

**A warning for advances on goods** (#259, WP 2d). A regular business pays GST on goods when it
invoices, not when the customer pays in advance (Notification 66/2017-Central Tax). The GSTR-1
checks now warn when an advance in Table 11A comes from a customer you sell goods to, going by the
HSN codes on that customer's earlier bills, or on your own bills if they have none yet. The warning
names the receipts. *For accountants*: Table 11A / 11B and GSTR-3B are unchanged. The warning also
says that clearing the customer's GST rate would take all of their advances out of 11A and 11B in
every month, including months already filed, so check with your CA first.

**The same keys in both modes, and approvals and the GST portal everywhere** (#258, Phase 5 polish).
⌘↵ (Ctrl+Enter on Windows) now saves in every dialog (it presses the dialog's main button) and on
the settings-style screens that have one Save. In the full app, Esc closes the side panel (Ask, the
AI conversation) before it backs out of the screen, as it already did in simple mode. The full
app's Dashboard now says when proposals wait for your approval and opens the approval queue, and
simple Taxes can fetch a month's GSTR-2B from the portal (test mode) right in step 2. No figure
changes.

**"Accountant view" now carries the whole job** (#255, Phase 5 polish). A sale or purchase paid
now, or a return refunded now, used to leave the payment behind when you opened the full editor
("add it under Money in"). Now, once the bill is saved there, Total offers "Record the ₹X received"
and opens the receipt (or payment) already filled in and set against that bill. Changes made in
the full editor for a stock count or for made goods now come back to the simple screen with "Back to
simple", like the other flows. For accountants: no figure changes — the second step is the same
receipt / payment simple:post saves (tested entry for entry).

**Total opens faster, and Home no longer jumps** (#253, Phase 5 speed). On a big business
(100,000 entries) Home is on screen and usable about 0.5 s sooner (launch → Home shown 1.47 →
0.93 s; every figure in 3.05 → 2.60 s in the full app, 2.90 → 2.45 s in simple mode). Opening a
business no longer waits for a page-by-page copy of its books — the automatic backup taken on open
is now an instant copy of the file (on a Mac) or a copy made off the main thread, holding exactly
the same books. The window appears before the app has finished setting up, and two libraries
(the AI service's and the updater's) load only when they are first needed. While Home loads, its
tiles and cards are drawn as grey placeholders of their real size, so nothing moves when the
figures arrive (the full app's dashboard used to jump by a sixth of the screen); simple Home shows
its whole layout at once, and a person's page shows its shape instead of a blank page.
*For accountants:* no figure changes (the report and search fixtures are unchanged).
*For developers:* `snapshotTo` copies the file under a pinned read (`pinnedFileCopy`, `cloneFile`)
and falls back to the online backup; `perf-launch.mjs --trace` prints main's start-up steps
(`src/main/bootTrace.ts`) and the renderer's timings, and reports launch → Home shown;
`DashCard` takes `loadingHeight`; `TOTAL_SOURCEMAP=1` builds renderer source maps for bundle
analysis.

**Updates are checked as genuine before they are offered** (#251, audit A4). Every release now
carries a signed list of its files (`total-manifest.json`, Ed25519). Total offers a new version only
when that list verifies against the key built into the app, installs a downloaded update only when
the file matches it, and a manual download opens that exact installer on GitHub. The updater opens
only https pages of the site or of Total's GitHub releases. New encrypted backups (`.totalbak`) use
a stronger passphrase key (scrypt N = 2^17); older ones still open. A new `.totalbak` opens only in
this version of Total or later — update Total on the other computer first.

**Under the hood: code-health checks, part 4** (#260, audit A11). Nothing changes for users. Unused
code is gone (an old report-columns button, an unused GST summary, 16 unused phrases in each
language, an unused package), the forex maths only the old-books tests still need moved out of the
app, and 25 private copies of "add days" / "days between" now use the one in `dates.ts`.
*For developers:* `daysBetweenISO` in `src/shared/dates.ts`; `src/shared/forexWriters.testutil.ts`;
what was not a pure dedupe (party side by group name, one rounding rule) is listed in to-do.md §6.

**Under the hood: code-health checks, part 3** (#257, audit A11). Nothing changes for users.
The end-to-end tests no longer wait fixed times (86 sleeps): each waits for what it needs, so a
busy test machine can't make them flaky, and a new test fails if a sleep comes back. *For
developers:* `h.frames()`, `h.ipcDrained()`, `until()` in the harness; `scripts/lib/noSleeps.test.ts`.

**Under the hood: code-health checks, part 2** (#256, audit A11). Nothing changes for users. CI
now runs ESLint: the React hook rules on the screens and a check that no promise is left unhandled
by accident. Every place a rule is switched off says why. *For developers:* `npm run lint`,
`eslint.config.mjs`. The Gateway's key handler now lists `features.manufacturing` (the lint's find;
it already re-bound through `shortcuts`, so nothing changed for users — #257 adds the test).

**Under the hood: code-health checks, part 1** (#254, audit A11). Nothing changes for users. A new
test fails when a query reads entries without leaving out the ones in the bin (unless it says why it
may see them), every CI job has a time limit, and pull requests now run a short end-to-end subset.
*For developers:* `notDeletedLint.test.ts`, `sqlStrings.testutil.ts` shared with `movesStockLint`.

**Under the hood: `ipc.ts` split by area** (#252, audit A12). Nothing changes for users. The
3,756-line `src/main/ipc.ts` keeps the company lifecycle, backups, sign-in and security; every other
area's channels now live in their own `src/main/ipc<Area>.ts` (simple flows, vouchers, masters, trade,
inventory, reports, GST, TDS / TCS, bank reconciliation, printing, payroll, import / export, NIC, edit
log, agent bridge), moved, not rewritten. *For developers:* every channel's role / capability gate is
pinned in `src/main/__fixtures__/ipcChannels.json` (`ipcChannels.dbtest.ts`) — a new channel adds its
row; `scripts/ipc-handlers-diff.mjs` compares handlers' source with a git ref.

**The first ten minutes** (#248, audit A7). "Try with sample data" now opens a sample shop that
makes sense: its day-one cash, bank, stock and old bills are entered, every product has a selling
price, stock never goes below zero (restocks come before the sales that need them, so goods sold
cost something), customers pay after their credit days — one of them late — and rent, electricity
and salary go out each month; the profit is real. The simple Stock list now says "Sold more than
recorded" for a product below zero and explains what that does to its worth and to profit.
Settings → Business details is a plain screen in your language: name, address, phone, e-mail,
GST number, PAN, and the logo and bank details printed on your bills (registration, state,
e-invoices and TAN stay in the full form, one click away); Home's "Add your business details"
opens it. A new business's empty Home leads with "Make your first bill". The first screen shows
the wizard and the sample; the accountant ways in wait behind "I'm an accountant, or I have a
backup". "Starting fresh" starts the books today unless you pick another day, and Home no longer
reminds a business that started fresh about GST months before its first entry (the Taxes screen
still lists them). Fixed: the GST tile showed the previous month's due date for the running month
when the month before was skipped, and Home could miss a bill saved a moment before.
*For accountants:* no figure changes — the full app's "Sample data in the full app" is the same
sample as before. *For developers:* new screen `simple-business`; `createDemoCompany('simple')` →
`services/sampleShop.ts`; `homeGstStart` in `services/simpleHome.ts`; e2e 80.

- **Switch company with ⌘O** (A8 part 2). Plain words: in the full app, ⌘O opens a small list of
  your other businesses — the one you opened last first — that you can filter by typing a name,
  GSTIN or state; Enter opens it. The company list screen also puts the business opened last first,
  gets a filter box once there are more than five, and no longer makes "Set up your business" its
  main button when businesses already exist. Nothing about the books changes.

- **Accountant defaults a CA would otherwise change every time** (A8 part 1). Plain words: in the
  full app a sales bill's party list now starts with your customers (the ones you billed last on
  top), then cash and bank, then suppliers — a purchase starts with suppliers — and never offers a
  tax, income or expense account as the buyer. GSTR-1, GSTR-3B and GSTR-2B open on the month being
  filed (the one the Gateway's GST card names) instead of the running month. The trial balance,
  balance sheet and P&L stop at today while the year is still running (the trial balance says so,
  and Options → "Stop at today" reads the year end); the trial balance has a Group-wise switch and
  P&L / balance sheet show "Compare periods" in the header. On a sales bill, Tab reaches Save before
  Cancel and the e-way fields (vehicle, transporter, distance) wait under "GST and dispatch
  details". No figure changes: every report is the same for the same date.

- **CI gets Electron from its own cache** (#247). Plain words: nothing in the app changes. For
  developers: every CI / release job that runs Electron restores the Electron download (and, where it
  packages, electron-builder's tools) from the GitHub Actions cache, keyed by OS and the exact
  versions in package-lock.json, and installs the binary once right after `npm ci`
  (`.github/actions/electron-binary`) — GitHub's release downloads answering 502 / 504 (8 Nov) no
  longer fail `test` / `build-win`, and parallel test workers no longer race to download it.

## [0.12.1] - 2026-11-09

**Interest on overdue bills, the fixed-asset register and payroll PF / ESI / PT removed** (#243, A13b).
Credit control has no Interest tab any more, the ledger form no longer asks for an interest rate or
grace days, and Settings → Receivables drops the interest options. The Fixed assets screen (asset
register, depreciation runs, the disposal wizard, the asset schedule and the income-tax block
statement) is gone too, with its More features card and the year-end close's "depreciation not run"
warning; the month-end checklist's "Depreciation posted" row stays for books that have depreciation
runs, and now points to a plain journal. Payroll no longer deducts or books PF, ESI or professional
tax: the Statutory and Statutory rates tabs, the PF ECR / ESI upload / PT return files, the PT
summary and the employee form's PF / ESI / PT fields are gone, with the "PF, ESI and professional
tax" More features card. Salary TDS stays in full on a new Payroll → Salary TDS tab (TDS by month,
paying it with the BSR code / challan, data for Form 16), with declarations, workings and Form 24Q
as before. PF, ESI or professional tax an older pay run deducted and that is not yet marked paid
shows on that tab under "Left from before", where you can still record its payment (or delete one,
which opens the due again) — only for such old dues; books that never used PF see nothing new.
Home and the Gateway list a month's PF / ESI date only when a pay run in the books deducted PF /
ESI for that month, and the "Why?" next to it says to pay it on the EPFO / ESIC portal. The
month-end "Depreciation posted" check now says what to do when it fails: post the depreciation as
a journal, then mark the check done. *For accountants:* no figure changes in your books — interest debit notes, depreciation
journals, asset-sale entries and pay runs already saved stay as they are in every report and
return (a pay run keeps its PF / ESI / PT lines and payable balances; the cash forecast still
counts unpaid PF / ESI / PT dues of old runs, and stops counting one once you record its payment
under "Left from before"; the cash flow still adds depreciation back, and GSTR-1 / 3B still carry the
extra s.18(6) tax an asset sale posted), can still only be moved to the bin (an asset sale's journal
and its tax invoice go to the bin and come back together), and an opening bill interest charged
still can't be renumbered. A pay run posted from now on has no PF / ESI / PT lines whatever an
employee's old flags say; for an employee on the **old tax regime** the projected salary TDS can be
a little higher than before, because employee PF no longer reduces the taxable income (80C) for the
months still to come (owner decision, 8 Nov). *For developers:* `receivables:interestPreview` /
`postInterest` / `interestCharges`, every `fa:*` channel, `payroll:rates:*`, `payroll:ptStates`,
`payroll:ecr` / `esi` / `ptSummary` / `ptCsv` / `ptReturnCsv` are gone; `payroll:payments:record`
takes kind `pf` / `esi` / `pt` only for a due an old run left outstanding (`oldDuesLeft`, same kind +
month + PT state; anything else is refused) and `payroll:payments:delete` removes any payment as
before; `payroll:dues` / `payments:list` list salary TDS plus those old dues and their payments
(`statutoryDues` itself is unchanged — the forecast reads it); the new viewer read
`payroll:deductionMonths` (`payrollDeductionMonths`) gives the wage months an in-books run deducted
PF / ESI in, and `upcomingDeadlines` takes them as `pfMonths` / `esiMonths` (absent = no PF / ESI
date); the employee schema keeps the PF / ESI / PT fields optional (absent = keep, a
new employee starts with them off); `interest_charges`, the ledger columns, migration 032, the
fixed-asset tables, migration 026, `statutory_rates` / `statutory_payments`, migration 029 and their
audit entities stay; `cutFeaturesRead.dbtest.ts` proves an old book reads exactly as before and
`fixedAssetsLegacy.dbtest.ts` keeps the old journals' guards tested.

**The website is safer and says what it keeps** (#242, audit A6). The changelog page now shows
release notes as plain text and links (only ordinary web links), so a note can no longer slip a
script into the page. Every page sends a strict Content-Security-Policy and the usual security
headers. The waitlist form says exactly what it keeps (your e-mail and when you joined), why (one
e-mail when 1.0 is out), how long (the list is deleted within 30 days after that) and how to be
removed (write to total@irminflow.com); a new Privacy page says it in full. The app's update
check (`/api/latest`, `/api/download`, on both the new and the old address) answers exactly as
before.

**Bills to SEZ units and export buyers get the right GST** (#244, audit 2026-11 Phase 2). A bill to a
customer marked "SEZ" in your own state used to add CGST + SGST; it now adds IGST, as the law says
(IGST Act s.7(5)(b)). A bill to an SEZ unit or an export buyer marked "without payment" (under LUT or
bond) used to add IGST to the customer's bill; it now adds no GST (s.16(3)) — the bill, GSTR-1, GSTR-3B
and the e-invoice now say the same. Bills you already saved are not changed: they open and save back
exactly as saved until you change a line, the date or the customer. A "check with your CA" badge on
the party's Export / SEZ type says what is not confirmed (who may still pay IGST on exports since
October 2023).
- For accountants: new bills only (sales invoices and credit notes, both modes, AI drafts); no report
  reads anything new, so no figure of an existing book moves. Purchases, debit notes, quotations /
  orders / challans and foreign buyers without the flag are unchanged.
- For developers: `src/shared/gst/zeroRated.ts` (`billTaxClass`), `InvoiceContext.ledgers[].exportType`
  (optional), `InvoiceFormState.legacyZeroRated`, `InvoiceComputed.zeroRated` / `zeroTax`; the invoice
  editor now also keeps `legacyGroupTax` from the loaded bill. No migration.

**"Who owes me" was wrong when a debit note or journal was ticked against a bill** (#233, audit A1).
If you raised a debit note to a customer (or a journal adding freight, say) and ticked their invoice,
Total took the note OFF the invoice instead of adding it, so what the customer owed was short by twice
the note. Home, People, reminders, statements, interest and the cash forecast showed the same wrong
figure. The same went for a credit note or journal to a supplier ticked against their bill. Now the
note adds to the bill, as in Tally; a bill already paid opens again for the extra. Ticking one more
bill in a receipt or payment once the whole amount is set against bills no longer adds the whole bill
(Save then failed); Total says the amount is used up instead. *For accountants*: bill-wise figures
(pending, days overdue, advances) move only for parties with such an entry; the trial balance and
GST returns do not change. *For developers*: `shared/outstanding.ts` positive-event `against` rule,
`billHistory` too, `shared/voucherEdit/billTick.ts`.

**Locking leaves nothing on screen** (#238, audit A3). Locking Total (⌘L, the auto-lock or Lock) — or
someone else signing in — now clears everything the last person had open: the figures Total had
kept in memory, the screens (the next person starts on their own Home), half-typed answers kept for
the way back, the Ask / AI panel conversation, messages and open questions. Before, the next person
could see the previous person's screens and figures for a moment, even ones their sign-in may not
see. Someone who may not see profit no longer gets it from the chart of accounts' balances, the
manufacture margin / register, the cost-centre report, the edit log, the owner's old AI
conversations or the AI's "explain this" on P&L figures. A business locked with a passphrase can
no longer be deleted from its lock screen, and deleting it always asks for the passphrase. A wrong
PIN now makes you wait longer each time (30 seconds, then 1, 5 and at most 15 minutes), and the lock screen says how long is left. The lock screen no longer flashes "No users found" while it reloads the list of people (#241). For
developers: `company:open` / `company:forgetRemembered` take only a business on the list
(`companySlugSchema`); the agent mirror is not written for a passphrase-locked business.

**One Checks screen** (#245, A13c). Analysis → Checks brings together what you look at before closing a
month: the month-end close checklist, anomalies (possible duplicates, unusual entries), the
exception reports, stale quotations, orders, challans and GRNs (only while orders and challans are
in use) and the GSTR-2B mismatches (for a business that is or was GST-registered) — one tab each, each with its
own month or date. The sidebar's Assistants and Exceptions rows are one Checks row now, and Stale
documents left the Orders & challans list. Links you had to the old screens (a close-checklist fix,
Stock reports' negative stock button, Home's "Needs attention", an AI answer) open the right tab;
saved table views and options carry over. *For accountants:* same checks, same figures, nothing
recomputed. *For developers:* registry screen `checks` (`tab` close / anomalies / exceptions / stale /
gst2b, `period`), `screens/checks/Checks.tsx`; `assistants` / `exceptions` / `stale-documents` stay in
the Screen union and the registry (no sidebar row; their palette row, "open …" in the Ask panel and help links open the tab — `screen` = the Checks tab) and `lib/checksScreen.ts`
`canonicalScreen` (run by nav.go / tryGo / replace) turns them into their tab; the AI's assistant
sources and the close checklist's fixes name `checks`, `screenFor` still opens saved `assistants` /
`exceptions` sources; DataTable view ids and ScreenOptions keys unchanged; e2e `h.gotoChecks(tab)`.

**One way to make a sale in simple mode** (#240, A13a). Quick bill is folded into Make a bill: with
stock on, Make a bill has a "Scan or type a product" box — scan a barcode or type a name and press
Enter, the same product again adds one more, and the box is ready for the next one at once. Leave the
customer empty for a walk-in (paid now), press F5, F6 or F7 for cash, UPI or card, type the cash the
customer gave to see the change to give back, and ⌘↵ to save. The
separate Quick bill entry is gone; the Counter's hold / recall, day end, the `3*` quantity
multiplier and the ↑ / ↓ quantity keys stay in the full app's Counter billing, and Make a bill says
when bills are still on hold there. *For accountants:* no figure changes; the full app's Counter
billing is unchanged. *For developers:* registry screen `simple-quick-bill` and `simple/sell/QuickBill.tsx`
removed (with the Counter's `title` prop); `shared/simple/sell.ts` `addScannedProduct`; the unused
preset field `homeTask` removed.

**Share a bill, get paid by UPI** (#239, A10). A saved bill now has a Share button (the save card,
the bill's page, the full sales editor): WhatsApp opens a chat with the customer and a ready
message, E-mail opens a draft, and on a Mac "More ways…" opens the share sheet with the PDF. The PDF
is saved and shown so you can attach it; Total itself sends nothing. Add your UPI ID in Settings →
Bills & printing and every bill with money still due prints a "Pay by UPI" QR for exactly that amount
(made on this computer). In the AI settings you can type a US dollar rate so AI costs show in rupees
(display only). *For accountants:* no figure changes; a print without a UPI ID is byte-identical, and
credit notes never get a QR. *For developers:* `invoice:share` / `invoice:shareFacts`, `upi:get` /
`upi:set` (company meta `upi`, no migration), `AiSettings.usdRateMicro`; the UPI link follows NPCI's
linking spec 1.6 (UNVERIFIED points in `shared/upi.ts`).

**One place to ask** (#231, Phase 3b part 3). ⌘J now opens the same "Ask" panel in both modes. Total
answers from your books first (no AI key needed); when the AI helper is on, it answers what Total
can't, or anything you send it with "Ask the AI helper instead". A second tab, "To approve", shows
everything waiting for your approval with its count, an "Add bills" button (when the AI helper is
on) and a link to the full list. In the full app the panel used to open straight on the AI
conversation; it now opens on Ask, one click away from it.

**Ask for a task, approve the plan** (#229, Phase 3b part 2). Ask Total (no AI key needed) or the AI
helper now understands two tasks: "remind everyone 30 days late" and "book October's bills". It says
who and how much, and "Prepare them" puts them together as one group in Things to approve: one
reminder per late customer (in the People page's own words — "Send on WhatsApp" or "Copy the
message", and Total notes it as sent; the app itself sends nothing), or the month's captured bills
to approve one by one. Nothing is sent or recorded until you click.
*For developers:* migration "plans" (`ai_plans`, `ai_plan_items`, audited `ai_plan`), `assist:plan`,
`ai:plan:reminded`, `ai:plan:discard`, the agent tool `plan_task`.

**Security: a locked-down app and portal passwords that stay put** (#225; audit 2026-11 A2 + A5).
Plain words: in the installed app the developer tools can no longer be opened (the View menu has no
"Toggle Developer Tools" or "Reload" any more), a page inside Total cannot ask for the camera,
microphone or location (only copying text to the clipboard is allowed), and nothing on screen can
reach the internet or another file on the computer by itself — only Total's own AI, portal and
update code goes online. The installed app
also refuses to be started as plain Node.js or with a debugger attached. In Settings → NIC live
filing, the addresses must start with `https://`, and the saved API password and client secret go
**only** to the address and NIC public key they were typed for: change either and Total clears them
and asks you to type them again (a plain-http address is refused under its box); if the address was changed outside Total (in the company file or a
restored backup), they are held back and the screen says so. No figure, report or saved book changes.
For developers: `windowPolicy.ts` (`appMenuTemplate`, `pdfWindowWebPreferences` — JavaScript off in
the PDF window, `hardenSession` — `setPermissionRequestHandler` / `setPermissionCheckHandler` allow
only `clipboard-sanitized-write`, `webRequest.onBeforeRequest` lets a page load only data: / blob: /
file: under the renderer folder / the dev server; the macOS menu keeps the OS app / File / Edit /
Window menus), `devTools: !app.isPackaged`, `app.enableSandbox()`; Electron fuses in
`package.json` `build.electronFuses` (RunAsNode, NODE_OPTIONS, --inspect off; embedded asar integrity
and only-from-asar on) — `scripts/fuses.mjs` checks them in CI / release and makes the packaged
smoke's copy (only --inspect back on, for Playwright); `shared/nicEndpoint.ts` (https, http only on
loopback), `nic.ts` `saveNicCredentials` / `readNicState` (secret `nic.boundTo` = both origins + the
PEM's SHA-256; secrets saved before are bound on first read), `redirect: 'error'` on every NIC call,
`nic:save` returns `secretsDropped` and refuses a masked save while secure storage is unavailable
(it used to delete the secrets), `nic:status` `secretsHeldBack`; the GST gateway password is bound
to its provider (`gstGateway.boundTo`; one saved before = the Test GSP's). release-mac also runs
`codesign --verify --deep --strict` on the ad-hoc re-signed .app. Tests: `windowPolicy.test.ts`, `shared/nicEndpoint.test.ts`,
`services/nicBinding.dbtest.ts`, the smoke's main-process probe (packaged: no devtools; a bare page's
request never arrives).

**The website is now irminflow.com** (#224). The app's update check and "Download now" use
`https://irminflow.com`. devjindal.tech pages move to the same page on irminflow.com, but its update
feed (`/api/latest`, `/api/download`) keeps answering directly, so every copy installed before today
still finds updates. For developers: `SITE_URL` in `src/shared/product.ts`, `site/lib/redirects.ts`,
the release check verifies `/api/latest` on both hosts. The site's GitHub lookup now retries without `GITHUB_TOKEN` when GitHub refuses the token (the update feed had been answering "nothing released"). Nothing changes in your books.

**One place to approve what the assistants prepare** (#221, Phase 3b part 1). Everything the AI helper,
Ask Total, a bill you added, your bank statement or the supplier-bill check proposes — and the
things the assistant suggests remembering — now waits in one list: Money → Things to approve in
simple mode (each one in plain words, with Approve / Edit / Discard, and "Approve all" for the ones
prepared together), the Approval queue in the full app (each entry's accounts with Dr / Cr; open it
from the palette or the AI panel). Home says when something is waiting. Nothing is recorded until
you approve it, and approving saves it exactly as if you had saved it yourself — lock dates,
roles, credit holds and the GST rules all apply. Approve records exactly the figures the list shows:
if a price or rate changed since, or a bill the reader flagged (a possible duplicate, GST or total
that differs from the printed one), or a bank line already sorted out elsewhere, or a payment that needs TDS deducted, it asks you
to open it instead. A proposal nobody asked for, and every captured bill, is left out of "Approve all".
*For developers:* `ai:queue` (viewer, a read over open `ai_drafts`, `capture_items` still being
read and `suggested` memories — `main/ai/queue.ts`, shapes in `shared/aiQueue.ts`) and
`ai:queue:approve` (accountant; a draft's stored form state → the editor's shared voucherEdit
payload → voucher:save's own save, factored out as `saveVoucherRequest`; an Ask Total offer →
simple:post's `postIntent`; a memory → active). No migration.

**Releases come by themselves** (#216). Twice a day (about 09:00 and 21:00 India time) GitHub
releases what is new on `main` as the next patch version, but only when every test on `main` passed,
books made by the last release open in the new one with every report unchanged (trial balance, P&L,
balance sheet, outstandings, stock, GSTR-1 / 3B) and the backup restore check passes, and no pull
request is labelled `release-blocker`. A figure change ships only with the owner's
`figures-approved` label. Skipped slots are explained in one GitHub issue. For developers:
`.github/workflows/scheduled-release.yml`, `scripts/release/`; `release.yml` is now also a
`workflow_call` with `tag`, and its release notes are the version's CHANGELOG section.

- **"Check with your CA" badges** (#220; upgrade plan Phase 2b). Plain words: wherever Total shows
  a figure or a date that rests on a tax rule it could not confirm in the official text, a small amber
  **Check with your CA** badge sits beside it; click it to read what is not confirmed and which rule it
  is about. On the simple screens it is in English, Hindi or Hinglish: Taxes (GST collected, GST on
  purchases, cash to pay, the GSTR-1 / GSTR-3B / PMT-06 / CMP-08 / GSTR-4 dates, the quarterly
  filer's 22nd / 24th, preparing the files, the ARN, e-invoicing, TDS / TCS), Home's GST tile, every
  GST rate picker (the slabs from 22 Sep 2025) and Returns' GST. In the full app: GSTR-1, GSTR-3B
  (3.1(a), 4(B)), GSTR-9, ITC-04, ITC reversal, IMS, GSTR-2B, e-invoice list / details, Company
  details (state, registration, e-invoicing), TDS / TCS, Payroll, MSME, Cash forecast, Edit log and
  the Gateway's compliance card. No figure or date changes. Points of hidden or removed features
  (fixed assets, payroll statutory, interest on overdue bills, MSME interest, forex) and the
  sandbox-only GST gateway are listed as closed. For developers: one registry
  `src/shared/caCheck.ts` (id, sentence key `common.caCheck.point.*`, rule, the UNVERIFIED list
  entries and CA questions it stands for, places or why closed), kit `CaCheckBadge` + `components/CaCheck`
  (by place); `src/main/caCheck.test.ts` fails when an UNVERIFIED list entry or a CA question is not
  covered, a place is unused, or docs/owner/09's generated block differs (`TOTAL_WRITE_CA_DOC=1`
  rewrites it).
**HSN / SAC codes you can search** (#219; upgrade plan Phase 2, owner decision D4). Plain words:
the HSN box of a product (Masters → Stock item, and the New product box in simple mode) now searches
the GST portal's own HSN / SAC list — type the code or a word like "rice" and pick from the list. It
says what the code is, notes when a code is not on the list, when 4 digits are only enough up to
₹5 crore turnover (Notification 78/2020-CT) and when a chemical needs all 8 (Notification
90/2020-CT). **Total never suggests or fills a GST rate** for a code — the list has none, so it says
"check the rate with your CA". The list comes with the app (dated April 2026; nothing goes online).
In simple mode a word typed as the code is refused under the field (Hindi / Hinglish too). For
accountants: no stored HSN or rate changes and no figure moves; a captured bill whose HSN is not on
the list gets a note on its draft. For developers: `src/shared/gst/hsnMaster/` (the portal's
`HSN_SAC.xlsx` byte-for-byte + `sources.json` SHA-256, `hsnSac.json` generated by `normalise.ts`,
`TOTAL_HSN_WRITE=1` to regenerate), `shared/gst/hsn.ts` (`searchHsn`, `checkHsn`),
`components/HsnInput.tsx`, lazy loaders `renderer lib/hsnMaster.ts` / `main/hsnMaster.ts` (own
1.5 MB chunk, never in a startup bundle — `hsnLazy.test.ts`), GST_UNVERIFIED `hsn-master-list` /
`hsn-digits`.

- **Short amounts in lakh and crore only** (#237; audit UX-20, owner 7 Nov). Plain words: the
  Gateway's tiles, ageing bars, compliance card and chart axes no longer mix "₹67.3K" with "₹3L".
  Under one lakh the whole rupees show (₹67,282); from a lakh it is lakh / crore (₹3L, ₹1.2Cr).
  Only how short amounts are written changed — no figure.
- **Money in / out: the amount in the Save bar** (#235; audit UX-16, owner 7 Nov). Plain words:
  Money in, Money out and Move money now show the amount beside Save in the bar at the bottom, the
  way Make a bill and Record a purchase show their total — so what you are about to save is always
  in view.
- **People: the credit chip says who holds the credit** (#234; audit UX-13, owner 7 Nov). Plain
  words: on the People list the green chip used to say "₹X credit" for both a customer and a
  supplier, which meant opposite things. It now says "They have ₹X credit" for a customer and "You
  have ₹X credit" for a supplier (Hindi and Hinglish too) — the same credit an advance, a kept
  return or a credit opening leaves.
- **Pickers don't pop open over the form** (#232; audit UX-7, owner 7 Nov). Plain words: when a
  screen opens with the cursor already in a picker (the customer on Make a bill, the party or
  ledger on a voucher), its list no longer covers the next fields. Typing, ↓ or a click opens it;
  ↓ also moves down a row as it always did, so ↓ then Enter picks the same row as before. One
  difference: Enter as the very first key now opens the list instead of picking its first row.
  Pickers you open on purpose (Pay a supplier's search, the Counter's customer box) still show
  their list at once. Also: the approval queue's "Open →" on Home is the ink-and-amber link of the
  new look.
- **Accountant sidebar: the top items stay in view** (#230; audit UX-11, owner 7 Nov). Plain
  words: Gateway, Voucher entry, Manufacture, Counter and Masters no longer scroll away when GST or
  System is open on a smaller window — only the sections below them scroll. Also: the AI panel's
  last blue link is now the ink-and-amber link of the new look.
- **New look, part 3 — the screens** (#227; UI overhaul). Plain words: the remaining screens
  follow the new look. Labels and column heads everywhere are in normal case (no more ALL CAPS),
  links are dark text with an amber underline instead of blue (help articles, "Learn how", register
  months, card links), the accountant voucher-type tabs get the amber underline, and the cards on
  the simple screens share one shape. After a save the confirmation card rises in with a tick that
  draws itself (off with "Reduce motion"). On People the status chips ("₹2,33,920.00 late · 23
  days") are no longer cut off. No figure, word or step changed.
- **New look, part 2 — the shells** (#226; UI overhaul). Plain words: both sidebars get small
  icons and show the open screen as a raised item with the amber bar; the accountant sidebar's
  sections are in normal case. The top bar is quieter: Search looks like a search box, the simple
  light / dark switch is a sun / moon icon, and the dates chip is hidden while you are making a bill
  or recording money (it meant nothing there). Home's four buttons have icons and "+ Sale" is the one
  solid button; Cash and bank is the big tile with a bar per account; the profit sentence spans its
  row. The Gateway's card titles are in normal case and its charts use slate and amber instead of
  blue and brown. The command palette and the simple section pages are restyled. No figure, word or
  step changed.
- **New look, part 1 — the foundation** (#223; UI overhaul, plan Phase 5). Plain words: Total
  gets a calmer, sharper look in both modes and both themes. Amounts are in a clean typeface with
  even-width digits instead of the typewriter face, titles and labels are in normal sentence case,
  links are dark text with an amber underline instead of blue, the main button is solid ink (amber
  in dark mode), fields are white with a clear amber edge when you type, and dialogs, menus, side
  panels and messages slide in gently (about a fifth of a second; off when "Reduce motion" is on).
  Messages are dark chips with a tick or warning sign. Hindi screens use Noto Sans Devanagari. No
  figure, word or step changed. A message no longer covers the Save button on a short form. For
  developers: tokens and the motion classes in `app.css` (`t-pop-in`, `t-menu-in`, `t-toast-in`,
  `t-rise`, `t-tick`, `t-skeleton`, `t-tab`, `t-btn`), the kit README, `docs/ui/2026-11-ui-overhaul.md`;
  the accountant-dialog snapshot test now compares structure without CSS classes (owner decision).
- Site (#218): the landing page at devjindal.tech is rebuilt — one big headline (with a Hindi line),
  real screenshots of the app (simple Home, Make a bill, Taxes, GSTR-1, the accountant view, Home in
  Hindi; captured from the built app by `scripts/shots-site.mjs`), a Shop owner / Accountant switch,
  light and dark. The main action is a 1.0 waitlist (e-mail, server-side checks, rate limit,
  honeypot, CSV export at `/api/waitlist/export` for the owner); it stays switched off ("opens soon")
  until a store is connected in Vercel. The current builds stay one click away. /docs, /api/latest
  and /api/download are unchanged.
- Fix (#217): e2e scenarios 39 / 41 / 43 / 44 / 45 turn the AI assistant on through the new harness
  `h.enableAi()` — notice, switch, then Test connection, which picks the model from the mock's list —
  since #210 there is no built-in model id. Tests only; no app change.

**GST gateway on screen, test mode** (#211; upgrade plan Phase 4, part 2). Plain words: the
e-Invoice & e-way bill screen has a **Portal (test)** button per document, and the GSTR-1 / GSTR-3B
screens a **Send to the portal (test mode)** panel. It signs in with a code, sends the return,
checks it, sets off the liability (GSTR-3B) and files it with the EVC code. The GSTR-2B screen can
**Fetch from the portal (test mode)**. The simple Taxes screen's step 3 offers "Or send it to the GST
portal from here", in plain words (Hindi and Hinglish too, machine-drafted). Every one of these says
**test mode — nothing is sent to the GST portal**: the built-in Test GSP answers (its test code is
shown), a simulated IRN / e-way bill never appears on the bill or its print, and a test filing is
shown on Taxes as "Test filing only (not on the portal)", never as filed. A quarterly filer is told
sending a quarter is not ready yet. For developers: `screens/gst/GatewayPanel.tsx`
(`GatewayReturnPanel`, `Gateway2bFetch`), `screens/edocs/GatewayEdoc.tsx`,
`simple/taxes/PortalSend.tsx`, `api.gateway` in the client, `SimpleTaxes.testFiled`, keys
`simple.taxes.portal.*`; e2e 75; `__tests__/gatewayUi.test.tsx`.

**Plain words** (#210 — AI service choice, upgrade plan Phase 3a). The AI helper can now use any
service that works like OpenAI, with your own key — OpenRouter, Groq, Google Gemini, or a custom
address — or a model running on this computer with **Ollama** or **LM Studio** (no key, nothing
sent over the internet). Pick it in Settings → AI (or Settings → AI helper in simple mode). Total
picks the model from the service's own list (or you type one when a local server lists none); it
no longer assumes a model name. When a service can't do something — use Total's tools, read bills
or bank lines, read photos or scanned PDFs — Total says so in plain words instead of failing.
If you already use OpenAI nothing changes: same key, same models, same requests.

- For developers: `shared/aiProviders.ts` (presets, capabilities, base-URL rule, `pickModels` moved
  here), `main/ai/providerConfig.ts` (choice in `app-settings.json` → `aiProvider`, one key per
  preset in the secret store — OpenAI keeps `openai_api_key` — headers under `ai_headers:<preset>`),
  `provider.ts` gains a Chat Completions path, `createProvider` and capability refusals; new IPC
  `ai:provider:set` (owner, the shared-key rule); `ai:testConnection` now saves a model picked from
  the list when none is set or the set one is not offered (audited). No migration; no figure changes.

- **GST golden fixtures and official schema checks** (#207, Phase 2a of the upgrade plan). Plain
  words: nothing changes on screen. 63 bills worked out by hand (intra / inter-state, B2B, B2C small /
  large by date, SEZ and exports with / without tax, reverse charge, imports, blocked credit,
  composition and unregistered businesses, credit / debit notes incl. CDNUR by the original bill,
  advances, discounts, cess, amount-only bills, mixed rates, round off) are entered through the real
  save path and each one's bill, GSTR-1 row, GSTR-3B boxes and e-invoice are checked against the hand
  figures; every GSTR-1, GSTR-3B and e-invoice JSON is checked against the official GSTN / NIC
  schemas (vendored, no network). For accountants: two export-format fixes the official GSTR-1
  schema showed — an export invoice no longer sends empty (`null`) shipping-bill / port fields, and a
  credit / debit note on an export (CDNUR EXPWP / EXPWOP) no longer sends a place of supply; no
  figure changes. Disagreements between the app and the hand figures are listed for the owner
  (to-do §2) and pinned as known: a rounded-DOWN bill's GSTR-1 / e-invoice value is its unrounded
  total; tax typed rounded to the rupee on an amount-only bill is reported recomputed; the invoice
  editor charges CGST + SGST to a same-state SEZ unit and IGST on LUT exports / SEZ supplies; GSTR-3B
  leaves advances' tax out (UNVERIFIED rule); the e-invoice export also takes nil-rated bills of supply,
  composition dealers' bills and an unregistered business's sales (it checks only the buyer's GSTIN). The app's GSTR-1 JSON still has Table 13 and 11A / 11B
  in the v4.1 shape; GSTN's v5.0 (Feb 2026) reshaped them. For developers:
  `src/main/services/gstGolden/` (fixtures + `gstGolden.dbtest.ts`, schemas + `schemas.test.ts`),
  devDependency `ajv`.

**Plain words** (#208). Total now runs on Electron 45 (from 37), with the newer security fixes of
its Chromium and Node. **It needs macOS 13 Ventura or later** (Electron dropped macOS 11 and 12).
Books, backups and passphrase-locked books open exactly as before — nothing in them changes.
For developers: the SQLite driver is better-sqlite3-multiple-ciphers 13 (Node-API, prebuilt per
platform — no `@electron/rebuild` step; SQLite 3.53.4); electron-builder 26.18; the packaged app
carries only its own platform's driver binary. Two small changes come with Electron: file-open
pickers start in Downloads instead of the last folder used, and macOS shows the deadline
notifications only for a code-signed app (ours is not signed yet — the deadlines are still on Home
and Taxes).

**GST gateway, test mode** (#209; upgrade plan Phase 4, provider-neutral). Plain words: nothing
changes on any screen yet and nothing is sent anywhere. Underneath, Total now has ONE way to the GST
portals — the e-invoice (IRN) and e-way bill systems and the GST returns (GSTR-1, GSTR-3B, GSTR-2B) —
and a built-in **Test GSP** that answers like the portals do (including their refusals: wrong login,
duplicate IRN, validation codes, too many requests, OTP needed) without a network. No GSP has been
chosen yet, so **live filing stays off and cannot be turned on in this version**; the Test GSP is the
only choice. Settings → NIC live filing works exactly as before. For accountants: no figure changes.
A filing made through the gateway puts its ARN and date into the same "I've filed" record the Taxes
screen keeps; a Test GSP filing is kept there labelled as a test and never counts as filed (Home's GST
tile, deadlines and the month-end checklist ignore it). A GSTR-2B fetched through the gateway is stored
like an imported one, marked as fetched. A simulated (test) 2B — built from your own purchase bills,
so it always agrees with them — is shown only on the GSTR-2B screen's matcher: Home, Taxes and the 2B
assistant never take it for the portal's, it never replaces a real 2B (imported or fetched), and a
file imported later replaces it. A quarterly (QRMP) filer can't file through the gateway yet. A simulated IRN or e-way bill is kept apart from the voucher: it never appears on
a print and never locks the bill. For developers: `src/main/gstGateway/` (adapter contract
`types.ts`, `testGsp.ts`, `nicAdapter.ts` — the NIC client folded behind it, `edocFlow.ts` — the
IRN / e-way flows moved out of `services/nic.ts` unchanged, `returnsFlow.ts`, `sources.ts` with every
call's official source and the UNVERIFIED list — the GSTN returns API pages are behind sign-in, so
all GSTR-1 / 3B / 2B shapes are UNVERIFIED), `gateway:*` IPC (`ipcGateway.ts`, owner-only for portal
calls, mapped in auditCoverage; audit entities `gst_gateway` (settings), `gst_gateway_return`,
`gst_gateway_edoc`), migration "GST gateway" (last: `gst_gateway_test_edocs`, `gst_gateway_returns`,
`gst2b_statements.source`; `getStatement` skips `gateway-test` unless asked; the Test GSP keeps its
simulated portal memory in memory per company, never in the company file),
meta `gstGateway` (no secret; the password in the secret store under `companyScope(slug)`), `gstFiled`
entries gain an optional `via` (`readGstFiled` = real filings only, `readGstFiledAll` = all). One
contract suite (`contract.testutil.ts`) runs against the Test GSP and the NIC client over the fake NIC
sandbox, and against a real GSP sandbox from the manual workflow `.github/workflows/gsp-sandbox.yml`
once an adapter exists. The UI (e-Documents, the GST returns screens, simple Taxes step 3) and the
end-to-end scenario come in the follow-up PR.

**Plain words** (#194). Total is smaller. Seven rarely used tools are gone, and seven more stay out of
sight until a business actually uses them. Nothing already in your books changes.

- **Removed:** group consolidation (and the "Combined view" of several companies), the report
  builder with saved and pinned reports and scheduled report packs (Assistants → "Report from a
  question" with it), budgets and budget-versus-actual, the Loans screen (EMI schedules, Post EMI,
  Record the disbursement), the MCP server for AI clients with `total-cli mcp` / `total-cli inbox`
  and the agent inbox folder, the year-end "Check earlier closes" repair, and the developer AI
  evaluation suite (`npm run ai:evals`).
- **The Day book screen is gone** (owner decision): its list of every entry is now **Registers →
  All entries**, with the same filters, bulk edit, files, links and PDF. Everything that opened the
  Day book opens it on the same day or period — Home's "money in / out today → Why?" (now worded
  "Open today’s entries in the list of all entries"), a register's month, a cash-flow line, the
  Gateway's books card and recent entries, the month-end checklist and the AI assistant's links.
  The CA pack's `daybook.csv` is now `all-entries.csv`. Saved table views of the Day book carry over;
  its "Show" choice (in books / all / optional / post-dated) starts again at "In books".
- **Hidden until used:** cost centres, cheque books / post-dated cheques / bulk bank payment files, interest on overdue bills,
  the fixed-asset register, quotations / orders / delivery challans / goods receipt notes, and
  PF / ESI / PT in payroll. A business that has any of their data sees them exactly as before; one
  that has none no longer sees them in the sidebar, the search palette, the simple screens, their
  tabs or Settings → Features. They appear by themselves once their first data arrives (an import,
  a post-dated cheque …), and an owner can start one any time from Settings → Features → **More
  features** (collapsed, in the simple Features screen too): Turn on shows its screens; Turn off
  hides it again while it has no data.
- **Forex and new foreign-currency entries are gone** (#195; owner decision, upgrade plan PR #186).
  Plain words: the Forex screen (closing rates, revaluation, bill-wise settlement, foreign
  openings), Masters → Currencies, the "Foreign currency" feature card and the currency picker on
  NEW invoices are gone. Books that already hold foreign-currency data read exactly as before: a
  saved foreign invoice still opens with its currency and rate (and round-trips), statements still
  show a foreign opening, revaluation / settlement entries stay bin-only and bin / restore as before,
  and the AI helper still prices in rupees from a dollar rate already stored (else in US dollars). A
  revaluation posted without its next-day reversal can still be reversed: open its journal and
  press **Reverse…** (by hand it would throw Outstandings off the books). Editing the rupee opening of
  an account whose opening was entered in a foreign currency says the foreign amount stays as it was
  (nothing can change it now). The year-end close no longer warns about balances "not revalued".
  Still possible on purpose: the Excel data import and the books export / import keep their
  Currency / Exchange rate columns, so a file can still bring foreign-currency vouchers in (the
  books round trip needs them). For accountants: no figure changes — every reader
  (`NOT_FX_REVALUATION` ageing, `foreignOpening`, the restore guards) is unchanged. For developers:
  the `forex` screen, `fx:*` write channels except `fx:reverse`, `currency:create` / `currency:delete`
  and `yearEnd:cashFinanceWarnings` are removed; `fx:rates`, `currency:list` and the new reads
  `fx:revaluationOf` / `fx:foreignOpening` stay. `forex` is no longer a hidden-until-used feature (a
  stored `turnedOn: ['forex']` is dropped on read). The old write code lives on only as
  `services/forexLegacy.testutil.ts` for dbtests of books an older version wrote. No migration, no
  table dropped; the stored `multiCurrency` flag is kept but read by nothing.
- **Forex follow-ups** (#196). Plain words: when you change an account's opening so it changes side
  (or becomes zero), a foreign-currency opening entered on the old Forex screen is cleared instead
  of being left on the wrong side — the ledger form says so before you save; on the same side the
  foreign amount stays and its implied rate follows. A saved foreign-currency invoice's currency
  picker offers only that currency and ₹, and the price-list slab table shows its Currency column
  only when a slab is in another currency. For accountants: the clear is audited
  (`fx_ledger_currency` update, whole before / after), and an import whose opening change cleared
  it puts it back on undo (only while it is still cleared and fits the opening again). The clear
  does not look at earlier revaluations or settlements that named that opening bill: their entries
  keep their rupee figures, so the rupee side stays consistent; only the foreign-currency reading
  of that opening (the statement's foreign opening, its open foreign bill) goes. No other figure
  changes.

**For accountants.** One figure changes, on purpose: **the cash-flow forecast no longer counts loan
EMIs.** It read the instalments of the old Loans screen's schedules; with that screen gone a paid
instalment can no longer be marked posted (nor a loan closed), so the forecast would pay it twice or
for ever. The forecast is now the remaining sources (open bills, orders, challans / GRNs, statutory
dues, post-dated cheques, known items — add an EMI there as a monthly known item; the "Loan
EMIs" switch and column are gone); its opening is still the trial balance's cash and bank. Every other remaining report is unchanged. Loan instalment
and disbursement vouchers posted from the old Loans screen are ordinary vouchers now (they can be
edited like any other). Deleting a ledger, group or cost centre that an old budget line or loan
record points at now removes those leftover rows (each audited with its whole before-image); a
loan's bank or interest account with no entries of its own can go (the loan record just forgets
it), and a loan's own account stays while it has entries (in the books or the bin) or its loan has
entries in the books (an import undo that keeps one names the loan and says which). Ratios and
comparative P&L / balance sheet stay (without the budget column). The year-end close preview no longer warns about over-budget lines or unposted EMIs, and the Gateway no
longer shows the over-budget chip or loan EMI reminders. Settings → Agent access keeps the read-only
CSV / JSON mirror ("Refresh after each save" is the old inbox switch); any drafts the MCP server or
the inbox made are still listed there until saved or discarded.

**For developers.** No migration, and no table dropped: old books open and read as before, and the
books export still carries every table. Removed IPC namespaces: `consol:*`, `consolGroup:*`,
`consolMapping:*`, `rb:*`, `pack:*`, `assist:nlReport`, `agent:mcp:*`, `budget:*`,
`report:budgetAmounts`, `loan:*`, `dashboard:financeReminders`, `yearEnd:repair*`; the `daybook` screen (Registers `tab: 'entries'`
takes its params; `report:dayBook` stays as its data); AI tools
`build_report` and `budget_variance`; the `@modelcontextprotocol/sdk` devDependency.
`config:features:get` now also returns `unused` (services/featureUsage.ts); the renderer gates on
`screenFeatures`. Ask Total's period reading moved verbatim to `shared/questionPeriod.ts`, the
comparatives' period maths to `shared/reportPeriod.ts`, `mulDivRound` / `instalmentDate` to
`shared/intMath.ts`. The bundled AGENTS.md documents the mirror and the CLI only.

### Fixed

- **Tally import keeps returns, stock journals and bill-wise details** (#191). Plain words: books
  brought over from Tally now have their sales / purchase returns, their stock and manufacturing
  journals and which bill each payment settled — so stock and "who owes me" match Tally.
  For accountants — figures that change after an import:
  - A custom voucher type made from Credit Note / Debit Note in Tally (its VOUCHERTYPE master's
    PARENT, followed up the chain) — "Sales Return", "Purchase Return" — imports as a credit / debit
    note with goods coming back / going back; before, it became a sale / purchase and moved stock the
    wrong way. Without the masters, the name decides (Sales Return / Return Inward → credit note,
    Purchase Return / Return Outward → debit note, Manufacturing Journal → stock journal).
  - Stock and manufacturing journals (no ledger entries) are imported as stock journals, each line
    in or out as in Tally (INVENTORYENTRIESIN / OUT, or INVENTORYENTRIES with ISDEEMEDPOSITIVE); item
    lines exported as INVENTORYENTRIES.LIST (voucher mode) are read too. Before, both were dropped,
    so closing stock differed from Tally's.
  - Bill-wise allocations (BILLALLOCATIONS.LIST) on the party's entry become bill references: New
    Ref and Advance open a bill / credit (due date from the credit period), Agst Ref settles one.
    An On Account part, or allocations that don't add up to the party's amount, leave the voucher
    without references (as before) with a warning — Outstandings then settles it oldest first.
  - Opening bill-wise details on a party's ledger master (BILLALLOCATIONS.LIST under LEDGER: bill
    date, name, credit period from the bill date) become its opening bills (the one writer,
    `replaceOpeningBills` — they add up to the opening), so a receipt "Agst Ref INV/24-25/88" settles
    that opening bill instead of sitting as unapplied credit next to an overdue "Opening". Details
    that can't be held (an advance in the opening, names that repeat, a total that differs) leave the
    single opening, with a warning.
  - An Agst Ref naming no open bill of the party as of this import (a bill in a file not imported
    yet, or one something before settled) is rerouted on its own, the way the voucher reads without
    references, and the voucher's other refs (a real Advance included) stay: money in / out settles
    the open bills oldest first (written as Agst refs to them); what they can't take rides on the
    voucher's last Agst ref, which the engine settles oldest first and then holds on account — never
    a New ref on a receipt, so GSTR-1 11A shows exactly Tally's advances. With no Agst ref to carry
    it — or on a refund drawing on an advance that isn't there — the voucher keeps no refs (as
    before). A bill drawing on a missing advance opens under the entry's number, made unique as
    simple mode does (FY suffix, then a counter). Each reroute is one warning in the import summary
    saying what the voucher ended up with. Each party's open bills are kept in memory through the
    import (the bill engine is now incremental, `billAllocator`; a permanent differential test
    checks it against origin/main's engine on 50,000 generated cases), so checking refs costs
    ~1.15× the import without them.
  - A Physical Stock voucher (or a custom type made from it) imports as a count, as the Physical
    Stock editor saves it; before, a count of 10 was saved as 10 going out. Tally counts per godown
    and Total counts the whole item, so the godown counts are joined into one count when they cover
    every godown holding the item that day (stock without a godown is Tally's Main Location; after
    an earlier count, the godowns it found); a count that leaves out a godown still holding stock is
    skipped with a warning naming the item and the godown — it would have lost that stock. A godown
    counted at 0 is kept (that godown is empty); a count naming an item that isn't in the masters is
    skipped (never saved without it); a refused count creates none of the godowns it names. Known
    limitation: a count over several godowns is one count line for the whole item (the valuation
    pins the item's whole quantity on every count line, so godown lines would undo each other), so
    godown-wise stock keeps each godown's pre-count figure — the import says so for each such count.
    Earlier-dated vouchers imported in a LATER file, after a count is in the books, are not
    re-checked against that count.
  - Item lines keep their godown (BATCHALLOCATIONS GODOWNNAME); a godown Total doesn't have yet is
    created. A line split over godowns becomes one line per godown with Tally's own quantities and
    amounts (batches without amounts share the line's by quantity, to the paisa); a split that
    doesn't add up to the line keeps one line without a godown, with a warning; a part with no
    quantity and no amount is left out. Before, every
    imported line had no godown.
  - Type names read the same with any separators or case ("Sales-Return", "PURCHASE_RETURN",
    "Physical-Stock", a "Stock-Journal" without masters). An existing voucher type whose stored
    kind differs from what Tally says (a VOUCHERTYPE master for it, or a name that means a kind — a
    "Sales Return" made here as a sale) is corrected when no voucher uses it yet (audited, with a
    warning) and kept, with a warning, when one does; a name that says nothing ("Cash Sale", "Tax
    Invoice" without a master) keeps its stored kind silently; a custom type made
    from Rejections Out / In saves as a rejection (purpose from the type it was made from).
  - Vouchers are imported in date order (same-day ones in the file's order) — the order Outstandings
    and the stock pass replay them in — and a party's entries already in the books count from their
    own dates, so an Agst Ref never relies on a bill dated after it.
  - An existing party ledger that already has Tally's opening (and no opening bills) takes Tally's
    bill-wise details too. Bill allocations on a ledger other than the voucher's party, and a bill
    type Total doesn't know, are reported instead of dropped silently; a single godown allocation
    that doesn't match its line leaves the line without a godown, with a warning; a voucher listing
    its goods both as IN / OUT lists and as ALLINVENTORYENTRIES moves them once (blank IN / OUT tags,
    which TallyPrime / ERP 9 write beside a sale's item lines, don't count as lists).
  For developers: `TallyImport.voucherTypes`, `TallyInventoryLine.direction` / `godown`,
  `TallyVoucherLine.bills`, `TallyLedger.bills`; fixtures
  `src/shared/fixtures/tally/daybook-returns-stock-bills.xml` and `opening-bills-physical-stock.xml`.
- **Tally import: two rare bill-wise slips** (#203). Plain words: after bringing books over from
  Tally, "who owes me" could show a bill as still open (and a "bill is not open" warning) when one
  receipt or payment named the same bill twice with another bill between them; and a bill could get
  the name of an advance that had already been used up. For accountants: a voucher's bill
  references are kept in Tally's order — two Agst references to the same bill are joined only when they
  are next to each other (a reference joined to an earlier one settled, and spilled its excess
  oldest first, before the references between them); a bill the import opens under the entry's
  number never reuses a name the party has had — a paid bill's, or any named credit's, used up or
  not (FY added, as simple mode does) — and is one bill however many missing advances the entry
  names (New references of one name are joined wherever they are). For
  developers: `BillAllocator.creditNames()` (a live view of the names `result()` already returned).
- **Quantities with commas are read right in the full app** (#192). Plain words: typing "1,500" as a
  quantity in an invoice, stock note, stock journal, manufacture, physical stock count, order, the
  counter, an item's opening stock / reorder level or a recipe now means one thousand five hundred —
  it used to be read as 1. For accountants: every editor reads quantities through ONE parser
  (`shared/qty.ts` `parseQtyText`: Indian or western grouping, integer thousandths, no floats — the
  same rule simple mode's `readQty` now uses); the three-way-match amount tolerance is read with
  `parseAmountText`. Text that is not a quantity ("1,5", "2 Nos") is no quantity, as a blank row.
- **GST returns agree with the books** (#187). Plain words: a bill's GST in the returns, on Home,
  in Taxes and in Ask Total is now the GST the bill actually charged, to the paisa.
  For accountants — figures that change:
  - A "just an amount" (ledger-line) sale, credit note or outward debit note whose sales account
    carries a GST rate that does not explain the tax the voucher posts (a ₹1,000 bill charged at 5 %
    on an 18 % Sales account) is reported in GSTR-1 / GSTR-3B / GSTR-9 / HSN, the e-invoice / e-way
    bill, prints and the Home / Taxes / Ask Total GST figures at the slab the posted tax implies
    (5 %, CGST 25 + SGST 25), no longer at the account's rate (18 %, 90 + 90). Only when the bill's
    value ties (the party is charged the sales line + the posted tax, so no discount or other line
    sits outside it), it has ONE sales line that is not a declared 0 %, and one slab explains the
    whole posted tax; otherwise the account's rate stays (the value check flags it).
    Every other document is reported exactly as before (the posted-rate parity fixture is unchanged).
  - The invoice editor (and everything built on it: Make a bill, Record a purchase, returns, the
    counter, AI / capture drafts) rounds GST per LINE, as GSTR-1 / 3B and the e-invoice do: 3 × ₹100.50
    at 18 % now posts CGST / SGST ₹27.15 each (was ₹27.14 + round off ₹0.22). Only new saves and
    edited bills change; an old bill re-opened and saved without changing a line keeps its saved
    (per rate group) tax. Quotations and sales / purchase orders store no totals — they are computed when shown, through
    the same editor — so an existing quotation or order with several lines at one rate can show a
    total a few paise different from before (and equal to the invoice it turns into).
  - GSTR-1 Table 9B (CDNUR): a credit / debit note to an unregistered buyer goes there when its
    ORIGINAL invoice was B2C Large (by its return link, else the bill it is set against or its
    reference = the invoice number — only when that name can mean exactly one bill of the party, an
    invoice: numbers restart every year and opening bills carry names too, so a name shared by two
    bills is never guessed; a reference looks only at the note's year and the one before; a note
    linked as a return to two invoices has none), judged by the invoice's own place of supply, buyer
    and date, as GSTN's CDNUR help says. An original made to a registered buyer is never B2C Large;
    a note on an export invoice is CDNUR with that export type. A note whose original is not found
    is judged by its own value, as before.
  - The B2CL limit is the one in force on the invoice's date: ₹2,50,000 for invoices dated before
    1 Aug 2024, ₹1,00,000 from then (Notification No. 12/2024–Central Tax). GSTR-1 for periods
    before August 2024 changes: an inter-state invoice to an unregistered buyer of more than
    ₹1,00,000 and up to ₹2,50,000 moves from B2CL (Table 5) to B2CS (Table 7), and so do notes on
    such invoices (from CDNUR to the B2CS netting); the "near the B2CL limit" warning uses the dated
    limit too.
  - A cash bill with no party ledger is checked against its cash / bank lines, so a ₹1,000 cash
    sale charged 5 % on an 18 % Sales account is reported at 5 % too.
- **A bill returned in parts now clears to the paisa** (#190). Plain words: return everything on a
  bill a few items at a time — in any order, one line or several, with or without GST — and the
  customer (or supplier) no longer ends up owing a rupee or three, and the GST never goes a paisa
  below zero. For accountants — figures that change: in simple Returns each return is worked out
  from the RUNNING total: its discount is the share of everything returned of that line so far less
  what earlier returns took, and its tax per head and rupee round off are those of everything
  returned so far less what the earlier notes posted; the return that empties the bill takes exactly
  what the bill still holds. 3 × ₹100.50 less ₹1 at 18 % on credit (₹355), returned one at a time:
  notes of ₹118, ₹118, **₹119** (were ₹118 × 3 — ₹1 left owing, CGST −₹0.01 in GSTR-3B); with no GST
  (₹301): ₹100, ₹100, **₹101**; 9 × ₹1.11 less ₹0.05 (₹12) returned one at a time now gives back ₹12
  (was ₹9, CGST / SGST −₹0.01); a "just an amount" bill (₹119 returned as 33.50 × 3): ₹40, **₹39**,
  **₹40** (were ₹40 × 3 — ₹1 over-refunded). A return of the whole bill, and the first return of any
  bill, are unchanged; such a note opens in the full invoice editor showing the tax it posted and
  saves back unchanged (`fixedTax`, kept only while its lines are unchanged). GSTR-1 and GSTR-3B
  report the tax a note made by simple Returns POSTED (spread over its lines, never below zero), so
  for these notes books = GSTR-1 = GSTR-3B; every other document — an accountant's note included — is
  reported exactly as before (line by line), so a bill entered by hand can still differ from its
  return by a paisa there. A return after an accountant's note that returned goods of two bills at
  once — or, on a "just an amount" bill, after an accountant's note with another account on it or at
  another rate — is computed on its own, as before. A return opened in the full editor before it is
  saved ("Accountant view") is computed there on its own, per line, as before (only returns saved
  from the simple screen take the running total).
- **Turning the passphrase lock on or off is faster on Windows** (#197). Plain words: locking or
  unlocking a business re-encrypts every backup; each one is now written once instead of twice and
  without a stop to flush the disk at every step. For developers: `rekeyFile(…, 'scratch')` (in-memory
  journal, `synchronous = OFF`) is used only for throwaway copies that are re-checked and fsynced
  before they replace anything (`convertBackups`' `.converting`, `copyWithKey`'s VACUUM INTO target,
  the restore's `.restore-tmp`); the default stays durable. The Windows CI passphrase-lock dbtests no
  longer stall past their 30 s timeout; `security.dbtest` imports `./ipc` at collection.
- **A restored backup is on the disk before it replaces the books** (#197). Plain words: if the power
  goes right after "Restore", the books are now either the old ones or the restored ones, never an
  empty file. For developers: `swapInPlace` (db/backup.ts) fsyncs the swap copy before the rename and
  the folder after (it never did — found in #197's review); the scratch rekey checks that
  `journal_mode = MEMORY` took effect; a failed rekey of the restore's temp copy removes it; a swap that fails (copy / fsync / rename) removes its copy and
  reopens the untouched books instead of leaving a closed handle.
- **GSTR-1's B2C (Large) row names the old limit for months before August 2024** (#204). Plain words:
  the GSTR-1 screen said "inter-state > ₹1,00,000" even for months before 1 Aug 2024, when the
  limit was ₹2,50,000 (Total already sorted those invoices by the old limit — only the label was
  wrong). The screen now says "> ₹2,50,000" for those months. For developers: the label is chosen
  on the screen (`b2clLabelForPeriod`, shared/gst/returns.ts); `buildGstr1`'s summary keeps
  `B2CL_SUMMARY_LABEL` for every period, so exports, the CA pack's CSV and every pinned hash /
  fixture (reportEquality's May 2024 GSTR-1, gstPostedRateParity, tradeLegacy) are unchanged.
- **Bills to pay: a bill with no due date is not "due this week"** (#200). Plain words: on People →
  Bills to pay, a supplier's bill with no due date (the row says "no due date") was still added to
  "due this week" / "due this month" by its bill date. The totals, their "Why?" and the Due column
  (here and on a person's page, now blank) now agree with the row. For developers:
  `billsToPayTotals` / `billsToPayWhy` skip `dueDate == null`; opening bills keep their date as the due
  date (`dueDateOf`), as before.
- **A question for your CA about the old B2C Large limit** (#198). Docs only: `docs/owner/09-questions-for-your-ca.md`
  Q33 asks whether the portal applies the ₹2.5 lakh B2C Large limit (before 1 Aug 2024) by invoice
  date or by tax period, and how a note follows its original (the later questions move down by one).
- **A bill for someone with no days to pay is no longer late the next day** (#202). Plain words: in
  the simple screens, a bill on credit to a customer (or from a supplier) with no "days to pay" said
  "no due date set" but was saved as due on the bill's own date, so the next day it counted as late.
  New bills like that are now saved without a due date, so they are never late until you give the
  person days to pay or the bill a date. Bills already saved keep their due date. For accountants:
  such a bill's bill-wise "new" reference has no due date (as an invoice saved without one in the
  full editor); Outstandings ages it from its bill date as before, but its overdue days now follow
  the ledger's credit days if some are set later (none = from the bill date, unchanged). For
  developers: `mapTrade` (shared/simple/intents.ts) stores `dueDate: null` / `billDueDate: ''` when
  no due date is given and the party has no credit days set; days to pay of 0 now store AND say the
  bill's own day (it said "no due date set" though the engine dated it so); `facts.dueDate` follows
  what is stored. The accountant invoice editor still pre-fills the bill date (unchanged).
- **An old opening balance no longer looks new every April** (#199). Plain words: a customer's
  opening balance that isn't split into bills used to start counting its days late again every
  1 April — on 1 April it was "not late" and a reminder was refused. It now counts from the day the
  books begin, like an opening bill without a date always did. For accountants: Outstandings,
  statements, the cash forecast's collection history, People, Home and reminders date the unnamed
  "Opening" bill (and an "Opening (balance)" remainder) on the books-begin day — the setup's chosen
  day, else the first financial year's start — instead of the start of the as-on date's financial
  year, so its age, overdue days and ageing bucket in any later year grow by the years since the
  books began (a ₹800 opening from 1 Apr 2025 is 404 days old on 10 May 2026, not 39). Receivables
  interest already ran from that day; opening bills with their own dates are unchanged.
- **CI runs its macOS jobs on macOS 15** (#206). Plain words: nothing in the app changes. For
  developers: GitHub retired the `macos-14` runner image on 2 November 2026, so `smoke-mac` and
  `e2e-mac` failed before starting on every branch; both now use `macos-15` (Apple silicon, like
  macos-14). The release workflow uses `macos-latest`, which GitHub now maps to macOS 26 — so
  tag builds run on a newer image than these checks (left as is; noted in #206).

- **Long imports and big runs no longer run out of memory** (#215). Plain words: since the
  Electron 45 upgrade (#208), a very long job done in one go — a large Tally or books import, a big
  bulk edit — could make Total use more and more memory until it crashed; it now stays flat. Nothing
  in the books changes. For developers: the SQLite driver 13 (Node-API) frees a prepared statement
  only in a finalizer Node runs once the event loop turns, and never reports its native memory to
  V8, so a synchronous run preparing the same SQL repeatedly grew without bound — CI's 100k perf
  seed died (SIGTRAP at ~1.5 GB after 40k entries; red on main since #199 forced a fresh seed). Every
  connection (`openDb`, and the dbtest helpers) now reuses one prepared statement per SQL text
  (`installStatementCache`, LRU 500; SQL with > 50 parameters not kept); `pluck` / `raw` / `expand`
  / `safeIntegers` / `bind` / `iterate` on a shared statement run on a private copy, so a shared one
  never changes mode — callers must use those methods' RESULT (a TypeScript-AST lint in
  `statementCache.dbtest.ts` enforces it). The seed now peaks at ~460 MB and is faster. The perf
  profiler wraps each statement once.

### Security

- **Dependency patch updates** (#201). Plain words: nothing you see changes; two libraries used to
  build and test Total got their security fixes. For developers: lockfile only, both dev-time —
  `vite` 7.3.6 → 7.3.7 (dev server) and `undici` 8.12.1 → 8.12.4 (jsdom, renderer tests). The other
  two bumps this PR first carried, `fast-uri` 3.1.9 and `undici` 6.29.1 (node-gyp), arrived with
  #208's electron-builder update. Replaces Dependabot #179, #182 and #183.
- **Test runner: Vitest 3 → 5** (#205). Plain words: nothing in the app changes; the tool that
  runs Total's automated checks is updated, which clears the two critical tinypool alerts (90, 91)
  and the medium vitest / `@vitest/mocker` ones (39, 49, 108). For developers: `vitest` ^3.2 → ^5.1 (tinypool is gone; Vitest 5
  needs Node ≥ 22.12 — CI's Node 22 and Electron 37's Node 22.21 both qualify).
  `vitest.db.config.ts` drops the removed `poolOptions.forks.singleFork` for `maxWorkers: 1` +
  `isolate: true`: still one file at a time under Electron-as-Node (scripts/test-db.mjs unchanged),
  now each in its own process, so one file's `vi.mock('electron', …)` can never reach another (the
  cost: Windows CI's test:db 8.5 → 13.6 min; Linux unchanged). The
  engine and renderer configs needed no change; Vitest 5's new defaults (`clearMocks: true`,
  1-based worker ids, `vi.mock` only at top level) needed no test change. Replaces Dependabot #14
  and #181.
- **Validation library: Zod 3 → 4** (#212). Plain words: nothing you see changes — every screen,
  message and AI answer works as before. The library that checks every request between the screens
  and the books moves to its current major version, which clears the high-severity "oversized
  collections" memory alert against Zod 3 (Dependabot alert 138). For developers: `zod@^4.6.7`, no
  `zod/v3` compat import. Object defaults that must fill in their own fields (`.default({})`) are
  `.prefault({})` — Zod 4's `.default()` returns the value without parsing it; `invoiceConfigPartialSchema`
  drops `showEnteredBy`'s default (Zod 4 applies a default inside `.partial()`, which would have
  turned an omitted field into `false` over the saved config); three `z.unknown()` keys are
  `.optional()` (Zod 4 refuses an absent one; Zod 3 passed it on — `template:import` would otherwise
  have read the wrapper as a template). Messages: `src/shared/zodMessages.ts` (a global error map imported by
  main, the renderer, the CLI, the check worker and the vitest setups) words every default message
  as Zod 3.25 did — "name: Required", "String must contain at least 4 character(s)", "Invalid enum
  value. Expected 'a' | 'b', received 'c'", "Unrecognized key(s) in object: 'x'", a record key's
  own message … — so the accountant screens' fallback text, the e-invoice checks, import errors and
  what the AI tools quote read as before (`zodMessages.test.ts` pins each template to Zod 3's
  output). Every place that lists a Zod failure — `handle()`'s error and issues, the e-invoice
  checks, price / template import, the AI tools' "Invalid arguments", bill capture and memory — goes
  through `zod3Issues`, which gives Zod 3's issue LIST: a union whose value fit one branch's
  type reports that branch's issues (Zod 3's rule — an int-or-text amount given 1.5 says "Expected
  integer, received float", not "Invalid input"), a size check beside a type failure on the same
  field is dropped, a repeated issue is listed once. Error mapping (WP 8.5): issue codes are Zod 4's
  (`zod.invalid_format`, `zod.invalid_value` …, all still "field invalid" as their Zod 3 names
  were); an enum value that is missing or of the wrong type — Zod 4's invalid_value, Zod 3's
  invalid_type — is reported as `zod.invalid_type`, so the plain message under a field is
  unchanged. Still different, all harmless: an `.int().min()` given 1.5 reports one issue instead of
  two; an array's own size issue is listed after its items' issues instead of before. The AI
  tool-schema walker (`ai/jsonSchema.ts`) and the CLI's voucher schema doc (`cli/schemaDoc.ts`) read Zod 4's `_zod.def`:
  the tool schemas sent to the model are pinned to a fixture generated with Zod 3
  (`toolSchemas.dbtest.ts`, every tool plus a schema of the walker's edge cases) and
  `agent-skill/voucher.schema.json` is unchanged byte for byte. Every exported schema in `src/shared`
  (315) and every AI tool input was parsed under both versions (a differential fuzz of ~11.6k
  payloads): the same payloads pass and fail, with the same output. Stricter in Zod 4 and harmless:
  `.int()` refuses numbers past ±2^53, `z.number()` refuses Infinity.

## [0.12.0] - 2026-10-22

Everything merged after v0.11.0 (2026-10-13), 143 pull requests: Phase 9 (simple screens for the daily jobs), the
Phase 10 simple-mode work (Ask Total, "Why?", help, Hindi, keyboard and accessibility, the plain AI
helper, the beginner-study fixes), the Phase 7 work (performance, security, Windows, end-to-end
tests, documentation) and several correctness fixes.

- Changing how Total updates (the automatic check, Download now, Skip this version) now follows the same rule as the shared AI key: only the owner when a business has sign-ins; in a business with none it is refused while another business on this computer has sign-ins, and otherwise asks you to confirm first. The settings say so before you click.

### For shop owners (simple mode)

Every simple screen below also has an **Accountant view** button that opens the full editor with
what you typed, and a **Back to simple** button.

- The AI key box now tells you before you paste anything if you can't change the key (only the owner can, or another business on this computer has sign-ins), in the simple AI helper and in Settings → AI.
- Ask Total no longer guesses when you say "pay 5000 to" one of your own accounts: your own bank or cash is a move of money (with a link to Move money), your capital is drawings, and income or loan accounts are asked about by name.

- **Accountant view on People and the reports.** People opens the Outstandings of the side you are looking at, a person's page opens their statement, "How is my business doing" opens the profit and loss for the days shown, "By month" the registers for the busiest month, and Taxes for a business with no GST return opens Company details. Back to simple returns to the same screen. [#173](https://github.com/IrminFlow/total/pull/173)
- **A gentle reminder before a bill is due.** A customer's page offers "Send a gentle reminder" when a bill falls due within 7 days (nothing late yet), in English, Hindi or Hinglish, by WhatsApp, SMS or copy. [#173](https://github.com/IrminFlow/total/pull/173)
- **A cash expense in Record a purchase needs no supplier.** An expense (or just an amount) that you pay in full right now is saved with no supplier, exactly like the same expense in Money out ("Paid ₹850.00 for Electricity from Cash."). "Not yet" or "Partly" still asks "Who do you owe? Add the supplier, or pay it now."; a bill with GST you want to claim, and products, still need the supplier. It is a payment, so it shows in Money, not in the purchase list.
- **Opening a business no longer waits for the backup check; older backups are cleared only after
  the new one is checked OK.** The copy is still made before the business opens. If the check
  finds a problem, or Total closes before it ends, nothing older is removed and Home shows the
  red backup card. [#175](https://github.com/IrminFlow/total/pull/175)
- **Help covers the recent simple-mode features.** Recipes and labour, "Remember on this computer", moving the books folder, "Back to simple" keeping your changes, Bank's Skipped for now / Not this / GST on charges, Money out refunds and "Record a purchase instead", low-stock warnings, and quarterly GST files, in English, Hindi and Hinglish (five more articles now have a Hinglish version).
- **Make a bill** (Sell). Pick a customer (or leave it empty for a cash customer), add products or
  just an amount, say how it was paid (cash, UPI, card, bank transfer, on credit, partly paid), and
  save. A part payment leaves the rest due. [#86](https://github.com/IrminFlow/total/pull/86)
- **Record a purchase** (Buy). The supplier's bill number and date, products or just an amount,
  and whether you paid now. The same supplier and bill number twice in a year is refused.
  A business that cannot claim GST books the GST as part of the cost.
  [#87](https://github.com/IrminFlow/total/pull/87)
- **Money in, Money out, Move money**. Choose who paid you or whom you paid; the open bills are
  listed oldest first and ticked as far as the amount goes. Advances, owner's money, loans and
  other income are plain choices. [#88](https://github.com/IrminFlow/total/pull/88)
- **Return a sale / Return a purchase**. Pick the bill, say what came back, and say whether to
  give the money back or keep it for the next bill. [#89](https://github.com/IrminFlow/total/pull/89)
- **Bank**. Drop a statement file; each line asks "What is this?" with plain choices. A one-sentence
  reconciliation. PDF statements cannot be read yet. [#90](https://github.com/IrminFlow/total/pull/90)
- **Stock and Made goods**. Products with on hand, worth, selling price and a "Running low" flag; a
  product page; count your stock; make goods from materials. [#91](https://github.com/IrminFlow/total/pull/91)
- **People**. Every customer and supplier with what they owe or are owed, late bills, a person
  page, reminders, and "bills to pay". [#92](https://github.com/IrminFlow/total/pull/92)
- **Reports and Taxes**. "How is my business doing" as one column with the change from the
  previous period; cash in the next 30 days; who owes me and whom I owe; sales and purchases by
  month; a "For your CA" list. Taxes shows three separate GST figures (collected, on purchases,
  to pay in cash), the due dates, five steps to file, and an "I've filed" mark where you record the
  ARN and date. Total prepares the figures; you file on gst.gov.in.
  [#94](https://github.com/IrminFlow/total/pull/94)
- **Accountant-view hand-off on every simple screen**: what you typed and have not saved goes to
  the full editor. [#96](https://github.com/IrminFlow/total/pull/96)
- **Hand-off polish.** Cancel or "Back to simple" from that editor brings back the answers you
  typed. If your answers can't be carried over, the empty editor opens without asking you to
  discard them. A sale to a walk-in customer shows "Cash sale", and GST / round-off accounts
  show their names. These are added when you save, as the full app does the first time.
  Reports and Taxes have the "Always open the full app for this" menu. People and the Reports page
  have their own Accountant view. ⌘K results say Accounts / Products / Entries.
  [#122](https://github.com/IrminFlow/total/pull/122)
- **Changes made in the full editor come back.** If you open the full editor from a simple form,
  change something there (a quantity, the customer, the note, which bill a payment is for) and
  press "Back to simple" without saving, the simple form now shows your changes instead of your
  earlier answers, and it no longer asks you to discard them. Anything the simple form has no
  place for, such as an entry number, TDS or transport details, is listed in a note that stays
  until you close it or save, so you know to save it in the full app. Prices you typed with GST
  stay as you typed them.
  [#157](https://github.com/IrminFlow/total/pull/157)
- **Ask Total** (no key needed). Type a question or a short entry ("who owes me?", "paid 2,500 rent
  in cash") and Total answers from the same figures the screens show, or opens the right form
  pre-filled. It also understands some Hinglish and Hindi words. It does not guess a name: it asks
  "Which Ramesh do you mean?". [#98](https://github.com/IrminFlow/total/pull/98)
- **Ask Total knows more.** Ask about a bill by its number ("bill 42 paid?", "invoice no 42 kiska
  hai", "supplier bill M-7") and it says who it is for, the date, the total and what is still due,
  with a link to the bill. "TDS kitna dena hai" gives the TDS you deducted this month, what is
  still to pay and what is late (the Taxes screen's figures); "salary kitni gayi is mahine" gives
  the month's pay run (Payroll's net pay). An entry Ask Total opened and you left without saving
  no longer stays behind in Settings → AI drafts, and opening one from there in simple mode goes
  to the simple form, not the accountant one. [#125](https://github.com/IrminFlow/total/pull/125)
- **"Why?" for every figure and date** on Home, Reports and Taxes: one sentence built from the
  returned figures, with a link to the exact report. [#99](https://github.com/IrminFlow/total/pull/99)
- **First-run tour, empty states that teach, and an offline help panel** with 16 English articles
  (press `?` or `Cmd+/`). [#100](https://github.com/IrminFlow/total/pull/100)
- **The AI helper in plain words** (Settings, "AI helper"). Optional. A three-point summary of what
  is sent, what is hidden and where it goes comes first; you paste your own OpenAI key and press
  "Check it". Spend is shown in rupees only when the business has a dollar rate recorded (Forex); otherwise in US dollars.
  [#101](https://github.com/IrminFlow/total/pull/101)
- **Keyboard, screen readers and small windows**: icon-only sidebar under 1200 px wide; the help,
  Ask Total and AI panels overlay instead of docking under 1600 px.
  [#103](https://github.com/IrminFlow/total/pull/103)
- **Hindi and Hinglish**: every simple-mode message has a Hindi (Devanagari) and a Hinglish
  (Latin script) version; the help articles are in Hindi (all 16) and Hinglish (the six most used);
  for a simple-mode company set to Hindi or Hinglish, bills, receipts and statements print their
  labels in that language (legal titles such as TAX INVOICE and BILL OF SUPPLY stay English);
  amount in words uses lakh and crore. The
  translations are machine-drafted and **pending native-speaker review**; the catalogue headers
  say so. Accountant screens stay in English. [#105](https://github.com/IrminFlow/total/pull/105)
- **First-run polish**: Ask Total answers "Tata Namak kitna bacha hai" with the stock left (not
  the sales), adds this month's GST so far, and explains a term in the language you asked in; a
  bill's round-off is its own "Rounding" line instead of a negative running cost; opening stock can
  take what you sell each product for; Backups no longer show a file path (Show in Finder instead)
  and are named in local time; the leave-without-saving question and table words follow your
  language. [#114](https://github.com/IrminFlow/total/pull/114)
- **Fixes from a trial with first-time users** (six scripted "shop owners" drove the app; the real
  study with people is still to be done). A regular business's opening products now ask their GST
  rate, so the first bill is not silently sent out without GST; Make a bill and Record a purchase
  warn when a product has no rate. GST periods start with your books (no "overdue" month from
  before you began). The bank sentence compares the bank's own closing balance with your books. A
  sign-in that cannot save sees a note instead of a Save button. Plainer words: "a credit of ₹X to
  use on the next bill", "no due date set", "Loss ₹X", "This year: Apr 2026 – Mar 2027". Backups is
  a plain screen. Selling more than you have says the profit will be wrong, and Home flags stock
  below zero. A customer page says why there is no reminder when nothing is late. "5000 Ramesh" in
  Ask Total asks which way the money went. "Did you mean ...?" sees through "ji" and a plural s.
  [#111](https://github.com/IrminFlow/total/pull/111)
- **Lock your books with a passphrase** (opt-in, owner only: Settings, "Lock and safety"). The
  books file and every backup are encrypted, Total asks for the passphrase each time you open the
  business, and **a lost passphrase means lost books**; a recovery copy is offered right after
  locking. Also: after each backup Total opens a copy in a scratch folder and checks it (Home says
  "Last backup ... checked OK", or shows a red card), per-person switches in People and roles (post
  entries, see profit, export, manage the AI helper), and Ctrl/Cmd+L or an idle timeout to sign out.
  [#112](https://github.com/IrminFlow/total/pull/112)
- **Per-person switches hold everywhere.** Someone the owner set to "can't see profit" no longer
  sees it in the trial balance (the income and expense accounts and the totals are left out, and
  the screen says why), a custom report, a report pack, the AI assistant or Ask Total ("Profit is
  not shown to your sign-in"). Someone who can't export or can't record entries sees those buttons
  greyed out with the reason, instead of finding out after pressing them. Nothing changes for the
  owner or for anyone whose switches were never touched. [#127](https://github.com/IrminFlow/total/pull/127)
- **Files you attach are locked too.** With the passphrase lock on, the bills, photos and
  documents attached to entries, parties and products, and the bills waiting in Capture, are stored
  encrypted with the same lock; they open as before. Files you drop into the capture folder stay as
  you put them until Total takes them in. [#152](https://github.com/IrminFlow/total/pull/152)
- **Lock the screen without setting up people.** Ctrl/Cmd+L and the idle timeout now work in a
  business with no sign-ins: with a passphrase lock it asks for the passphrase, otherwise it is a
  privacy screen that anyone can unlock (it says so, and points to People and roles for a real
  lock). [#127](https://github.com/IrminFlow/total/pull/127)
- **Remember the passphrase on this computer** (opt-in, never ticked for you). The passphrase box
  has "Remember on this computer": ticked, the books open on this computer without the passphrase
  (Total keeps the books' key in the computer's keychain, never the passphrase itself). Anyone who
  can sign in to this computer can then open the books, so tick it only on a computer that only you
  use. In a business with people it is kept only once the owner signs in. "Remembered on this
  computer" shows in Lock and safety, beside the business in the list and on the screen lock, each
  with Forget; taking the passphrase off forgets it too. [#142](https://github.com/IrminFlow/total/pull/142)
- **Updates ask first.** Total never downloads or installs an update without a click ("Download
  now", "Later", "Skip this version"; "Install when I quit" is a choice). Settings, "How Total
  looks" (in the full app: Settings, About), has "Check for updates automatically" (on by default);
  turned off, Total makes no request at launch. [#108](https://github.com/IrminFlow/total/pull/108)
- **Faster on big books.** Reports, lists, search and opening a business are faster with 100,000
  or more entries (for example the profit and loss for a year in about 0.2 s on a 100,000-entry
  test company). Nothing you see changes except the speed. [#104](https://github.com/IrminFlow/total/pull/104)
- **Stock figures on big books use less memory, and the accountant Home counts your stock once.**
  Total now reads the stock entries one at a time while it values your stock instead of loading
  them all first: on a 1,00,000-entry test company (1,32,539 stock lines) the memory held while
  valuing drops from about 47 MB to about 17 MB, and it no longer grows with the size of your
  books. The accountant Home (Gateway) valued all the stock twice when it opened and now does it
  once; the Balance sheet reads the returns' links once instead of twice. Every figure is exactly
  the same as before. [#169](https://github.com/IrminFlow/total/pull/169)
- **Searching for a word or a bill number is quicker on big books.** Words from a narration, a
  reference or part of a number ("bill 4", "1/25") are found through a text index instead of
  reading every entry; the results are exactly the same as before. [#153](https://github.com/IrminFlow/total/pull/153)
- **Windows.** Updating on Windows works again (see Developers), Tally and bank files saved by
  Windows programs (UTF-16 or with a byte-order mark) import, and shortcuts show as Ctrl and Alt.
  [#109](https://github.com/IrminFlow/total/pull/109)
- **Period lock and Bin in a business with no sign-ins** no longer say "Only owners can change
  this"; the closing entry of a year has a **Move to Bin** button; stock age counts from today,
  not from the end of the year. See the accountant notes below.
  [#107](https://github.com/IrminFlow/total/pull/107)

- **A safe copy before an upgrade, and no opening books from a newer Total.** When a new version
  of Total has to upgrade your books, it first keeps a copy of them as they were in Backups
  ("Before upgrade to …"; the newest two are kept — it is not counted as a backup you took, so
  Home's backup reminder is unchanged). If the copy can't be made — a full disk — the
  books are not upgraded and Total says so. Books last opened with a newer Total are refused with
  "Update Total to open it" instead of being opened and misread. This protects books from 1.0 on:
  0.11.0 and earlier, already installed, can't be changed. [#116](https://github.com/IrminFlow/total/pull/116)
- **Small fixes from the screenshots.** Once you note a GST return as filed (Taxes, "I've filed"),
  Home's GST figure and the dashboard's GSTR-3B date move on to the next period. A Print that fails
  now says so. Switching "Prices include GST" on Make a bill or Record a purchase converts the
  prices already typed, so the bill stays the same. In dark mode, a choice that is already made and
  can't be changed is readable. Someone who can only look (a viewer) is told so at
  the top of every bill, purchase, return and money form, and sees a short note instead of
  "Back up now". [#119](https://github.com/IrminFlow/total/pull/119)
- **More "Why?" answers.** A composition business's GST tile on Home explains the CMP-08 and
  GSTR-4 dates, and a quarterly filer's tile explains the PMT-06 dates. Both open Taxes. People →
  Bills to pay explains "due this week" and "due this month" (which bills, from how many suppliers,
  and how much is already late). Reports → by month has a "Why?" for every month that opens the
  sales and purchase lists on that month. [#120](https://github.com/IrminFlow/total/pull/120)
- **Bank, Returns and Money list fixes.** On Bank, "Skip for now" is remembered on this computer,
  and skipped lines wait under "Skipped for now" with "Bring back". A line marked Done has "Not
  this": the line goes back to the lines to answer and the entry stays in your books. After "Pick
  the bills yourself", "Back to Bank" takes you back to the same bank. Returns shows the bill's own
  note on its card. If no bill falls in the last 12 months but older ones exist, the picker says so
  and offers "Search older bills". Money in and out also lists entries dated up to 30 days ahead,
  with a "Dated ahead" label. Help links that point to a screen view that doesn't exist now just
  open the screen. [#121](https://github.com/IrminFlow/total/pull/121)
- **More of Total in Hindi.** The setup wizard lists the states by their Hindi names. A Hindi
  bill, statement or reminder says "पृष्ठ 1 / 1" at the foot of the page (Hinglish: "Page 1 / 1").
  "Entries up to … are locked" and "this date is after the first day you record" write their date
  in your language, and on the Bank screen "already recorded on …" follows the language you picked,
  not the business's. Prints in English and every full-app screen are unchanged.
  [#123](https://github.com/IrminFlow/total/pull/123)
- **Stock: a few gaps closed.** On a product's page you can now say "Tell me when it runs low"
  (below how many, in its unit; blank or 0 = only when it runs out). A line in its History opens
  that entry: the bill, the purchase, the return, or the stock count. A reopened count shows how
  many Total had before it, what you counted and what that did to the stock's worth (it used to
  read "Matches"). Undo of a count or of goods made is refused when some of that stock has been sold
  or used since and undoing would leave it below zero. Edit the entry instead.
  [#124](https://github.com/IrminFlow/total/pull/124)
- **Recipes on a product's page.** With Made goods on, a product's page has a Recipe part: "To
  make 1 Bread you use …". "Add a recipe" or "Change recipe" lists each material (pick the product,
  say how much one uses, in its unit) and, if you like, the labour for each one. A changed recipe is
  used from the day you are working on; what you made before keeps the old recipe. A product can't
  go into itself, and two products can't go into each other. Made goods fills in the labour for the
  number you make (you can still change it). People who can only look see the recipe but can't
  change it. "Accountant view" opens the product in the full app with every earlier recipe. No
  figure changed. [#141](https://github.com/IrminFlow/total/pull/141)
- **Small screen fixes.** A message that pops up at the bottom right no longer covers the Save
  button (even when the Save bar takes two rows on a small window) or the question box of Ask Total
  open beside the screen. Lists keep at least about 16 letters of a customer's or product's name on
  a 1024-pixel window: the money columns get narrower first, and only then does the list scroll
  sideways; a longer name shows in full when you point at it. "Switch company" with something not
  saved asks first: "Stay" keeps you where you were, and if you leave, the next business opens on
  its own Home, never on the last one's screens. On "What you had on day one", a new product's GST
  rate is picked from today's rates (the ones its next bill will use); an older rate such as 12 %
  is still there under "Custom rate (check with your CA)". No figure changed.
  [#130](https://github.com/IrminFlow/total/pull/130)
- **Home opens sooner on big books.** After you open a business, Total checks that its fresh
  backup can be restored. On a business with 100,000 entries that check ran while Home was still
  loading, and Home waited for it. Now it runs once Home has loaded. The full app's dashboard also
  gets its figures in one request instead of four. Measured on a busy laptop with 100,000 entries,
  from starting Total to a ready Home: the full app's dashboard went from 22.2 s to 12.0 s, simple
  Home from 24.9 s to 11.3 s. No figure changed. [#131](https://github.com/IrminFlow/total/pull/131)
- **Total no longer freezes while it checks a backup.** After a backup Total checks that it could
  be restored. On a business with 100,000 entries that check froze the app for 9 to 13 seconds on a
  busy laptop; now it runs in the background and the app keeps answering (the longest pause
  measured: under a third of a second). It checks the same things and gives the same answer.
  [#136](https://github.com/IrminFlow/total/pull/136)
- **A backup of a business with more than one year of entries is no longer reported as "the
  entries do not balance".** The backup check compared figures that count only this year for
  income and expense accounts but every year for the rest, so any business with entries in an
  earlier year and no year-end closing entry got a red "backup check failed" card on Home. It now
  adds up every entry of every year. This changes the check's verdict only — no figure in your
  books or reports changed. [#136](https://github.com/IrminFlow/total/pull/136)
- **The tour of Home no longer hides what it points at.** Its card sits below, above or beside the
  button or tile it is about, inside the window, on small screens too. And Home's "entries added
  for an earlier, closed date" now counts only entries that really went into a closed month or the
  locked period after you closed or locked it, not every entry you typed in a few weeks late.
  [#128](https://github.com/IrminFlow/total/pull/128)
- **Move your books to another folder** (useful when Windows keeps Documents in OneDrive). Settings →
  Backups (and the full app's Settings → About) shows where Total keeps your books, warns in plain
  words when that folder is in OneDrive or another cloud-sync folder, and has **Move to another
  folder…**: pick an empty folder, and Total copies your books, backups and settings there, checks
  the copy, and restarts. The old folder is never deleted; it keeps a note saying where the books
  went. Picking a folder that already has Total books opens those instead. Total never switches back to that
  old copy (its books are older) and warns at start if it finds itself opening one. Owner only where the
  business has sign-ins. [#133](https://github.com/IrminFlow/total/pull/133)
- **Total starts drawing sooner.** Total used to load every screen it has before showing the list
  of businesses. Now it loads only what the first screen needs (the start code went from 5.7 MB to
  2.7 MB) and fetches each other screen the first time you open it — after Home has loaded, it
  quietly gets the screens in the sidebar ready, so clicking them is as quick as before. Measured on
  a busy laptop, the window's own start-up went from 0.90 s to 0.67 s (a reload from 0.27 s to
  0.21 s); the rest of starting Total (the app itself starting up) is unchanged. Nothing you see
  changed. [#135](https://github.com/IrminFlow/total/pull/135)
- **Total starts a little sooner again, in every language.** The Hindi and Hinglish words used to
  be loaded at every start, even for someone using Total in English. Now Total loads only the
  language you use: a Hindi or Hinglish user's words are loaded before the first screen shows
  (about 5 ms — you never see English first), and picking another language in Settings says
  "Loading the language…" for a moment the first time. The start code is another 0.55 MB
  smaller. A reminder written in a language other than yours (People → Send a reminder) waits for
  that language's words the same way, instead of showing the English message under the Hinglish
  or Hindi choice. [#143](https://github.com/IrminFlow/total/pull/143), [#145](https://github.com/IrminFlow/total/pull/145)
- **The help in Hindi and Hinglish is loaded when you open it.** The translated help articles
  are no longer part of the start code (another 69 kB smaller); they load the first time the help
  panel opens in Hindi or Hinglish, or when you search the help. Until then — a moment — the
  English article shows, never an empty panel. [#148](https://github.com/IrminFlow/total/pull/148)
- **A reminder sent on WhatsApp or by SMS is listed as WhatsApp or SMS.** People → Send a
  reminder used to record both as "phone" in the reminder list (Credit control). Reminders sent
  before this change keep "phone". [#148](https://github.com/IrminFlow/total/pull/148)

- **Quarterly GST filers prepare their files on the Taxes screen.** If you file GST every
  quarter, step 3 no longer sends you to the full app: "Prepare the GSTR-1 files for the quarter"
  (and GSTR-3B) makes the quarter's three monthly files — the same files the full app makes month
  by month — and puts them in one folder. Check with your CA how to upload them for your quarterly
  return. The "Open GSTR-1 / GSTR-3B" links of a quarter now open its last month (the month the
  return is filed for) and say so, not its first. No figure changed. [#134](https://github.com/IrminFlow/total/pull/134)

- **People: a viewer can save a customer's or supplier's Statement too**, not only see History. And
  sending a reminder inside your "don't remind again within N days" window now asks first: "You
  reminded them 3 days ago. Send again?" (Send again / Not now) — it never stops you.
  [#140](https://github.com/IrminFlow/total/pull/140)
- **Money in / out and Bank: refunds and GST bills.** Money in from a supplier who owes you nothing
  back is no longer saved as a refund: Total says so and offers "Record it as other money in" (or
  tick "They are paying us for something else"). Money out can now pay a customer back the money
  of theirs you hold (an advance, a return kept for the next bill) with "A customer (refund)". Money
  out's expense list no longer offers Purchases, Raw material purchases or Discount given — "Buying
  goods? Record a purchase instead" opens Record a purchase with what you typed. On Bank, money
  paid out for an expense asks "Do you have a GST bill?" as Money out does, and "Bank charges" can
  say "The charge includes GST" so the GST on it counts toward what you claim back.
  [#139](https://github.com/IrminFlow/total/pull/139)
- **The app window is locked down further.** Nothing changes in what you see or do. [#161](https://github.com/IrminFlow/total/pull/161)
- **Purchases, Money list and bill ticks: three small fixes.** Record a purchase: an amount typed
  with GST is now the bill's printed total to the paisa (₹1,180.50 stays ₹1,180.50; the paisa left
  over after GST is its round off), as Money out's GST bill already was. The Money list now says
  what a GST bill was for: "Electricity (Bharat Power)" with an Expense tag, read from the bill the
  payment settled. In Money in / out, two open bills with the same number (one from each year) are
  ticked one at a time; ticking the newer one ticks the older too, because a payment always settles
  the older bill of that number first (the newer one says so). A new bill never takes the number of
  an advance or kept credit that has been used up; it gets the year added ("ADV1/25-26").
  [#171](https://github.com/IrminFlow/total/pull/171)

### For accountants (figures that changed)

- **Repair a year closed on 0.4.0 — figures change only when you run it.** Year-end → **Check
  earlier closes** compares every closed year's closing entry with the one Total posts today
  (the year's ledger profit, `pnlLedgerAmounts`; stock profit stays a balance-sheet line) and
  shows, per year, what the entry left in the trial balance's "Profit & Loss A/c (opening)" row
  and the exact lines a corrected entry would post. A 0.4.0 close moved each income / expense
  ledger's movements for the year but not their stored opening balances in the books' first
  year, so those openings sat in the "(opening)" row for ever and Retained Earnings was short by
  them. **Repair** (owner) moves each differing closing entry to the Bin and posts the corrected
  one on the same 31 March, oldest year first, in one step, then puts the lock date back where it
  was; a later year can't be repaired before an earlier one. Afterwards the "(opening)" row is
  gone (for closed years) and Retained Earnings carries the difference; each year's own profit,
  this year's figures, Home and Assistants are unchanged except that row. A correct close is
  reported as matching and Repair does nothing. A 0.4.0 close made on a group whose nature
  migration 018 later repaired is re-closed too (the missed income / expense ledger closed, a
  zeroed balance-sheet ledger given its balance back); when such an entry carries amounts to
  several capital / reserve ledgers and none is named Retained Earnings, Total can't tell which
  took the profit and leaves the year for you to re-close by hand. [#168](https://github.com/IrminFlow/total/pull/168)

Read these before filing from the next release.

- **Bills saved from now on keep their own tax facts** (to-do §4 GST), [#172](https://github.com/IrminFlow/total/pull/172).
  When a sales or purchase bill, note or challan is saved, the GST rate, cess and HSN of each line
  and the party's GSTIN, state, SEZ / export type and reverse-charge flag are stored with it.
  GSTR-1, GSTR-3B, GSTR-9, the HSN summary, e-invoice / e-way JSON, prints and interest notes use
  those stored facts, so changing an item's rate or HSN, or a party's registration, later no longer
  rewrites a return or a print already made. **Bills saved before this release are not frozen:**
  they keep following the masters, exactly as before, until they are opened and saved again. Not
  covered yet: the party's ITC eligibility, advances (11A / 11B), RCM self-invoices and ITC
  reversal still read the masters. GSTR-2B matching keeps reading the supplier's LIVE ledger
  GSTIN (a GSTIN typo fixed on the ledger heals every earlier bill's match at once); only the
  returns, e-documents and prints use the stored facts. Altering a bill after its party changed
  GSTIN, state or SEZ / export type (or a line's master HSN / rate moved) re-freezes it on today's
  facts and says so in a warning — nothing is changed silently.
- **GSTR-1, GSTR-3B, GSTR-9, HSN, e-invoice and interest notes now take the rate the posted tax
  implies** for "amount only" (ledger-line) sales, credit notes and outward debit notes whose
  Sales ledger has no GST rate. Before, such a document was reported as nil-rated even though Output
  CGST/SGST was in the books. A voucher whose posted tax fits no slab of its date is reported at the
  implied rate with an `off_slab_rate` warning. Item-mode invoices, ledgers that carry a rate,
  composition and unregistered companies are meant to be unchanged: in a 28-document test corpus the 19
  documents the fix does not touch come out identical to the old code, and the 9 that change were
  worked out by hand.
  **If you billed through ledger lines with tax on 0.11.0 or earlier and filed from Total's GSTR-1
  or 3B, those sales may have been filed as nil-rated; check the returns for the months concerned.**
  Known limits: several rate-less lines at different true rates in one voucher get one blended
  rate, and the 2025/2026 slab tables are partly UNVERIFIED (`src/shared/gst/rateTable.ts`).
  [#93](https://github.com/IrminFlow/total/pull/93)
- **Outstandings engine sign fix** (`src/shared/outstanding.ts`). A bill reference now follows the
  sign of its entry: a `new` reference on a settling entry (an advance received or paid, or a
  credit note's own bill) is a named credit counted as unapplied credit, and a later entry's
  `against` reference uses that credit by name. Entries without references, `new` on positive
  entries and `against` on negative ones behave as before. GSTR-1 11A/11B read bill references
  directly and are not affected. **After upgrading, advances and credit notes with bill references
  can move between "open bills" and "unapplied credit". Outstandings, ageing and everything built
  on the same allocation change with it (Home and People totals, statements, reminders and interest,
  payment runs, the cash forecast, the month-end checklist); re-check customers and suppliers who
  paid in advance.** [#85](https://github.com/IrminFlow/total/pull/85)
- **Due dates corrected** (`src/shared/gst/filing.ts`, cited in the code). Quarterly GSTR-3B is the
  22nd or 24th by state per the rule 61(1)(ii) table (a state in neither entry, such as 97, gets the
  22nd and is flagged). PMT-06 is the 25th (rule 61(3)). CMP-08 is the 18th and GSTR-4 is 30 June
  from FY 2024-25 (rule 62). The TDS deposit for **March deductions is 30 April**, not 7 April
  (rule 30(2)). **After upgrading, the deadlines shown for these returns (Home, Taxes, the Gateway) use these
  dates instead of the older ones.** [#94](https://github.com/IrminFlow/total/pull/94)
- **New bill names never collide.** A new bill, advance or note bill whose name the party still has
  open gets the financial year added (`1/25-26`, then ` (2)`), because numbering restarts each year
  and a settlement by name applies to the oldest open bill of that name.
  [#85](https://github.com/IrminFlow/total/pull/85)
- **Dates are stricter on simple screens than in the voucher editor**: inside the lock date, in a
  closed year, before the books begin, or more than 30 days after today are refused. The voucher
  editor is unchanged. [#85](https://github.com/IrminFlow/total/pull/85)
- **Moving a year-end closing journal to the bin moves the period lock.** The close locks the books
  up to its own date, so the editor's new **Move to Bin** button first asks, then sets the lock back
  to the day before that financial year starts (owner only, audited) and bins the entry; if the
  bin is refused the lock is put back. If the lock is later than the entry (a later year is
  closed, or you set it by hand) nothing is changed and you are told to move the lock in Settings,
  About first. After upgrading, reopening a closed year this way moves your lock date; check it.
  [#107](https://github.com/IrminFlow/total/pull/107)
- **Other #107 fixes that change what you see.** The duplicate-number warning now looks only at the
  financial year of the voucher's date when the series restarts each year (continuous series still
  clash across years); a cost centre's Net follows the P&L (profit = Cr, loss = Dr), where a loss
  used to read "Cr"; stock ageing (and the Stock summary's analysis panel) runs as on today, capped
  at the period end, instead of the period's end date, which had put stock bought today in "90+
  days"; undoing an import that left a used ledger or item now clears its opening instead of
  leaving the openings off by that amount. [#107](https://github.com/IrminFlow/total/pull/107)
- **New database driver (SQLite Multiple Ciphers).** Books files are read and written by
  `better-sqlite3-multiple-ciphers`, the same SQLite engine with encryption support. An existing
  business opens exactly as before, with no prompt and no change to any figure; only a business you
  lock gets an encrypted file. Do take a backup before upgrading, as for any release.
  [#112](https://github.com/IrminFlow/total/pull/112)
- **Round Off is its own line in "How is my business doing".** It no longer shows as a negative
  running cost; profit is unchanged (sales - cost + other income + rounding - running costs =
  the P&L's net profit). [#114](https://github.com/IrminFlow/total/pull/114)
- **Performance work left every figure unchanged**: each budgeted report, list and search was
  hashed against the previous code on a demo and a 10,000-entry company and matches exactly.
  [#104](https://github.com/IrminFlow/total/pull/104)
- **Simple Taxes and Home skip periods before the books begin** (a month before your books or GST
  registration began is not asked for); a running month's files wait for its month end. The
  accountant GST screens are unchanged. [#111](https://github.com/IrminFlow/total/pull/111)
- **No figure changed in these fixes** [#120](https://github.com/IrminFlow/total/pull/120):
  - A credit or debit note's e-invoice "preceding document" is now its own party's bill of that
    number, from the note's FY first. Before, it could be another party's newer bill once numbers
    restart each year.
  - ITC-reversal "apply to GSTR-3B" and "post" each leave an edit-log row of their own
    (`itc_reversal`).
  - The Stock summary's ageing and reorder panel shows its as-on date and says when the summary
    runs to a later date. The panel still runs to today.
  - Report-pack folders are named after the pack ("Con" becomes `_Con/`, not `con-company/`).
    Folders that already exist keep being used.
- **Credit hold, ledger form, TDS interest, PDCs in the forecast — no figure changed**
  [#126](https://github.com/IrminFlow/total/pull/126):
  - Restoring a binned sales invoice or delivery challan to a party on credit hold is refused like
    a new invoice; an owner can override it with a reason (audited `credit_override`). A post-dated
    invoice to a held party stays post-dated when its date comes ("Mature now" needs the owner's
    reason) and the PDC register says "party on credit hold" beside it. Post-dated cheques never
    create credit and mature as before.
  - The ledger form of a customer has the credit-hold switch and reason for the owner (read-only
    for everyone else).
  - The TDS Deducted tab shows the s.201(1A)(i) late-deduction interest (1 % a month or part) on a
    deduction made on payment for bills that were already liable, as its own column in the export.
    Indicative, never posted; what it assumes is listed as UNVERIFIED in `shared/tdsInterest.ts`.
  - The Cash forecast can include pending post-dated cheques (Options → Include, off by default),
    in place of the bills they settle.
- **Exports ask where to save; e-invoice dates; fresh item lists; anomaly refs — no figure changed**
  [#137](https://github.com/IrminFlow/total/pull/137):
  - Barcode labels (PDF), the CA pack and the e-invoice JSON open a save dialog that starts in the
    company's `exports/` folder with the name they always had; Cancel writes nothing. The CA pack
    is still a folder (the name you give is the folder's).
  - The e-Invoice screen has From / To dates for the e-invoice JSON: only the documents dated
    within them are written (they must lie inside the period). Blank = the whole period, the same
    file as before.
  - A stock item, ledger, unit, godown, group or price list created or changed elsewhere (another
    screen, an import, the MCP inbox) shows up in an open screen's lists, such as the Barcode
    labels tab, without reopening it.
  - The AI assistant's `find_anomalies` gives every finding a short letters-only ref that masking
    leaves alone, so it can name a finding again (and look it up by ref). The stored keys and
    dismissals are unchanged.
- The UNVERIFIED items listed under 0.11.0 (QRMP details, GSTR-1 amendment notifications, the
  2025/2026 slab sources) still apply.

- **Cash flow statement drill-down.** Each line now opens the Day book on the vouchers it was
  computed from (a chip names the line; ✕ shows the whole period again), and ▸ lists the ledgers
  behind it, each opening its statement. A depreciation run sits behind the depreciation add-back
  only; the stock change has no drill (it is the valuation engine's). No figure changed — pinned to
  the previous code's output on a 1,500-voucher seed. [#140](https://github.com/IrminFlow/total/pull/140)
- **e-invoice number warning.** For a company that e-invoices (NIC live filing set up for
  e-invoices, an IRN in the books, or an e-invoice JSON exported), a sales invoice or credit note
  number longer than 16 characters, with characters other than letters, digits, `/` and `-`, or
  starting with 0, `/` or `-` is warned about in the GST issues panel (`einvoice_doc_no`; B2B and
  export documents only — B2C bills get no IRN) and under the number in the sales / credit note
  editor — never refused. Source: NIC e-invoice schema, Generate IRN v1.03, `DocDtls.No`
  (read 2026-10-17). [#140](https://github.com/IrminFlow/total/pull/140)
- **E-invoice applicability from the business profile** (to-do §4). Company details → GST takes the
  PAN-level aggregate turnover per financial year (every GSTIN of the PAN together, owner-entered,
  from 2017-18), an "the same PAN has other GSTINs" note and, if it applies, the registrant type
  Notification 13/2020-CT leaves out (SEZ unit, government department, local authority, insurer /
  bank / FI incl. NBFC, GTA, passenger transport, multiplex cinema — 61/2020-CT, 23/2021-CT,
  rule 54(2)/(3)/(4)/(4A)). From it Total works out whether rule 48(4) e-invoicing applies and
  from when: aggregate turnover in ANY preceding FY from 2017-18 (70/2020-CT) exceeding the
  threshold in force — ₹500 cr from 1 Oct 2020 (13/2020 as amended by 61/2020), ₹100 cr from
  1 Jan 2021 (88/2020), ₹50 cr from 1 Apr 2021 (05/2021), ₹20 cr from 1 Apr 2022 (01/2022),
  ₹10 cr from 1 Oct 2022 (17/2022), ₹5 cr from 1 Aug 2023 (10/2023); "exceeds" is strict and a
  year counts from the next 1 April. When it applies and the e-invoicing switch is off, Company
  details, the Gateway's Compliance card and the simple Taxes screen say "E-invoicing applies to
  you from <date> — turn it on" — nothing is switched on by itself. With the switch on and AATO of
  ₹10 cr and above for the FY before the invoice (GSTN advisory, 5 Nov 2024, from 1 Apr 2025), the
  e-Invoice list shows a "Report to the IRP in N days" chip on B2B invoices / notes without an IRN
  (dated 1 April → last day 30 April). The e-invoice number warning above also fires while the
  profile says e-invoicing is required. No figure changed. Every notification is quoted in
  `src/shared/gst/einvoiceApplicability.ts`; UNVERIFIED: amendments after 10/2023-CT, which year's
  AATO the IRP window reads, the earlier ₹100 cr window (13 Sep 2023 advisory), OIDAR / rule 14
  classes — `EINVOICE_APPLICABILITY_UNVERIFIED`. [#165](https://github.com/IrminFlow/total/pull/165)
- **Cheque register: fill it from earlier entries** (Banking → Cheques). Payments saved before
  the bank had a cheque book carry their cheque number on the voucher but were never in the
  register, so after an upgrade the register was empty and "Leaves left" / the next leaf were
  wrong. The new panel lists every payment (post-dated ones included — their leaf has left the
  book too) whose cheque number field, a digits-only reference (not one that is a voucher number —
  a bounced cheque's charges entry carries the original's there), or a "chq no. …" in the narration
  falls inside one of the bank's cheque books and is not yet in the register — read with the same
  rule Print cheque uses. Optionally, a 6-digit number outside a book (off by default) — from the
  cheque number field or the narration only, never a bare reference (UTRs, bill numbers). The
  owner records the ticked ones in one step: each becomes an issued cheque against its voucher,
  exactly as Print cheque would have recorded it, audited per leaf plus one summary row. Vouchers
  and figures are not changed (a voucher typed "458" keeps "458"; the register shows 000458). A
  leaf already used by another entry, or cancelled / stopped as a blank leaf, is listed as skipped
  and never overwritten; running it again finds nothing. Receipts are not read (their cheque is the
  payer's leaf). **Upgrading:** if you used cheque numbers before adding a cheque book, open
  Banking → Cheques on each bank and run "Fill the register from earlier entries" once.
  [#146](https://github.com/IrminFlow/total/pull/146)
- **Challans and GRNs lists, and "Convert to invoice / bill".** Orders & challans now has a
  Delivery challans list and a Goods receipt notes list (tabs beside Pending challans / Pending
  GRNs, and in ⌘K): date, number, party, items, quantity, what is still pending, status (not
  invoiced / partly invoiced / invoiced / short-closed) and the invoices or bills drawing on each.
  "Pending" lists every note still to invoice whatever its date; "Done / closed" and "All" list the
  period. "Convert to invoice" (a challan) or "Convert to bill" (a GRN) opens the sales / purchase
  editor with every pending line drawn and linked, as "Add from…" would; tick several notes of one
  party to put them on one invoice. Only supply / on-approval challans and purchase GRNs convert.
  No figure changed: the pending quantity and value are the Pending challans / GRNs report's, and so
  GDNI / GRNI's, to the paisa. [#149](https://github.com/IrminFlow/total/pull/149)

- **Import undo and opening bills.** Undoing an import whose opening bill now has one of your
  receipts or payments against it keeps every opening that import brought in (ledger and stock
  openings, opening bills), so Dr still equals Cr and the receipt keeps its bill. The rest of the
  import is undone, and the kept rows name the bill and the entry. An opening the import changed
  on an existing ledger also stays at the imported figure until then. Remove that link, then undo
  again. Receipts the same import brought against its opening bills don't count (the undo removes
  them). Before this, the party kept its opening while its contra was removed. [#150](https://github.com/IrminFlow/total/pull/150)
- **Report-pack file names** use the report's own name, made safe the same way as the folder
  (`02-Con.csv`, not `02-con-company.csv`; "Trial balance" is `01-Trial balance.csv`). Files that
  earlier runs wrote keep their old names. Running a period again writes the new names beside
  them, and later runs overwrite the new names. [#150](https://github.com/IrminFlow/total/pull/150)
- **Applying the ITC reversal again with nothing changed, or saving the GSTR-3B adjustments
  unchanged, no longer adds an audit row** (the same rule as other settings). No figure changed.
  [#150](https://github.com/IrminFlow/total/pull/150)
- **Fixed assets: partial disposals.** Dispose of a part of an asset — a quantity of identical
  units ("1 of 4") or a share of the cost (₹20,000 of ₹60,000). The part is split off as its own
  register record with that share of the cost, of every addition, of the opening accumulated
  depreciation and of every depreciation line booked so far (each rounded once to the paisa, the
  rest left on the asset; run and ledger totals unchanged), then disposed of in one journal:
  proceeds, the part's accumulated depreciation written back, its cost out, catch-up depreciation
  to the day before the sale (Schedule II Note 2) and profit / loss on sale. The rest keeps
  depreciating on its own cost. In the income-tax block the part's sale price reduces the block
  (2025 Act s.41(1)(c); the 1961 Act's s.43(6)(c) was not re-read); the block goes on while assets remain. Binning the journal puts
  the part back as its own record. Assets without a partial disposal are unchanged. Readings and
  UNVERIFIED points: `src/shared/fixedAssetSources.ts`. [#158](https://github.com/IrminFlow/total/pull/158)
- **Fixed assets: GST on the sale of a capital good** (CGST Act s.18(6)). Tick "Charge GST" on a
  disposal (regular registration on the sale date only): the proceeds are the value before GST, a
  tax invoice goes to the buyer in the sales series (Dr buyer, Cr "Sale of Fixed Assets", Cr output
  GST — it is in GSTR-1, GSTR-3B 3.1(a), prints and e-invoices like any ledger-line sale) and the
  disposal journal clears "Sale of Fixed Assets" instead of the buyer. Where input tax credit was
  taken (read from the purchase voucher's input tax in the asset's share, or entered by hand), the
  credit is reduced both ways the rules prescribe — rule 40(2), five points per quarter or part from
  the invoice date, and rule 44(6), the whole months left of a five-year life (a part month counts
  as used, as the rule's own illustration does) — and the higher of the two is compared with the
  tax on the value. When the credit-based amount is higher, the difference is extra output tax
  (rule 44(6) proviso, "furnished in FORM GSTR-1"): Dr "GST on Sale of Capital Goods (s.18(6))",
  Cr output GST in the disposal journal, and reported on the tax invoice's own GSTR-1 entry (taxable
  value and rate unchanged, tax raised) so GSTR-1, GSTR-3B 3.1(a), GSTR-9 and the HSN summary agree
  with the books. The working (credit, both reductions, tax on the value, the amount paid) is in
  both narrations and on the review step. The s.18(6) scrap proviso (refractory bricks, moulds and
  dies, jigs and fixtures) pays the tax on the value only. The invoice can't be edited on its own;
  invoice and journal bin as a pair and the journal restores with its invoice. Returns without such
  a sale are unchanged. UNVERIFIED: which rule governs (both computed, the higher used), quarter
  counting, the comparison on the GST total, whether the portal takes a B2B tax amount above rate ×
  value, the credit share — `src/shared/fixedAssetSources.ts`.
  [#158](https://github.com/IrminFlow/total/pull/158)
- **Fixed assets: the rule 25(2) 40 % cap on income-tax depreciation.** The Income-tax tab has a
  "Concessional tax regime" switch for the persons in the Income-tax Rules, 2026 rule 25(2) Table (a
  domestic company under s.199(3) / 200(5) / 201(2), an individual / HUF / AOP / BOI / AJP taxed
  under s.202(1), a co-operative society under s.203(5) / 204(2)). With it on, each block's rate is
  capped at 40 % of WDV (the Rate column marks a capped rate) and no additional depreciation is
  shown (s.202(2)(a)(vi), s.205(1)(a): no deduction under s.33(8)). FY 2026-27 onwards only — the
  1961 Act's equivalent was not re-read (UNVERIFIED, `src/shared/fixedAssetSources.ts`). Off = the
  statement as before. [#158](https://github.com/IrminFlow/total/pull/158)
- **Fixed assets: extra-shift depreciation** (Schedule II Notes para 6). A depreciation run can take
  double- and triple-shift days per asset: the charge for those days rises by 50 % / 100 % (the
  period's single-shift charge × (½ × double + 1 × triple days) ÷ days depreciated). Refused for
  the seeded classes marked NESD in Part C (every seeded class except general plant and machinery)
  and for more shift days than the asset is depreciated in the period. The days are in the journal's
  narration and the run's audit row. A run without shift days is unchanged. UNVERIFIED: the formula
  with several cost layers; classes you add (or a group without a class) are not checked — the
  preview says so — `src/shared/fixedAssetSources.ts`.
  [#158](https://github.com/IrminFlow/total/pull/158)
- **Fixed assets: component lives** (Schedule II Notes para 4). "Split off a component…" on an asset
  with no depreciation booked yet makes a significant part (a machine's motor, say) its own record
  with its own cost and useful life; the asset keeps the rest of the cost and both stay on the same
  ledger, so the books don't change — only the depreciation each is charged. After the first run a
  different life is a change of estimate on the asset form. UNVERIFIED / not modelled: splitting
  after depreciation is booked, a stored link between the two records —
  `src/shared/fixedAssetSources.ts`. [#158](https://github.com/IrminFlow/total/pull/158)

- **Cash forecast: MSME suppliers' bills on their s.15 deadline** (Options → Include, off by
  default; off, every figure is as before, and the simple "Cash in the next 30 days" and the AI
  forecast keep the default). On, each open bill of a registered micro / small supplier (accepted
  on or after its registration date) falls due on the EARLIER of its own due date and its MSMED
  Act s.15 pay-by date (the agreed period in writing, at most 45 days, else 15 days, counted from
  the bill date — the MSME report's date): s.15 caps the terms, exactly as the Payables plan's
  pay-by date does. Payables keep their 100 % weight. Pinned: with the option off the forecast, the
  simple screen and the AI tool equal a fixture generated from the pre-option code. A bill already past that date is expected now (first period), and its
  indicative s.16 interest (three times the bank rate, monthly rests, up to today — the Payables
  plan's figure) is listed separately under the table: it is in no total and is never posted. With
  post-dated cheques on as well, a cheque takes its amount off the supplier's bills first and its
  own date wins, so a bill counts once; only what the cheque leaves stays on the s.15 date, with its
  share of the interest. [#156](https://github.com/IrminFlow/total/pull/156)
- **Barcode labels** are now priced and dated as on the working date, not the end of the working period. [#170](https://github.com/IrminFlow/total/pull/170)
- **Loans: Record the disbursement.** A loan can now put its disbursement in the books from the
  Loans screen: a Receipt Dr the bank / Cr the loan ledger, dated the disbursement date, for the
  principal — the same entry as a hand-entered receipt, so the loan ledger agrees with the
  schedule from day one. Like the instalments it is bin-only (edit refused; restore refused once
  the disbursement was recorded again or the loan's principal / date / ledger changed), and a
  schedule regeneration (prepayment) keeps it. A loan taken BEFORE the books began gets no voucher:
  the loan ledger's opening balance becomes what the schedule says was still owed on the
  books-begin day, and the instalments that fell due before then are part of that opening (Post
  EMI refuses them and no longer waits for them; while one of them is already posted — from
  before this rule — setting the opening is refused until that voucher is binned). Existing loans and figures are unchanged until
  the button is used. [#162](https://github.com/IrminFlow/total/pull/162)
- **Forex: foreign-currency openings in their currency.** Forex → foreign-currency ledgers → "Set
  the rupee opening": a customer's, supplier's or bank's opening entered as a foreign amount
  becomes the rupee opening at the rate on the books-begin day (typed, else the closing rate
  stored for that day), through the ledger itself (audited; WP 8.7 opening bills that no longer add
  up are cleared, or the change is refused when a bill already has a payment against it). The
  revaluation counts that opening first, so e.g. USD 1,000 at ₹82 plus a USD 500 invoice at ₹84
  revalued at ₹83 gives a ₹500 gain. A foreign party's opening bills each carry their share of the
  foreign amount at that one rate, so a settlement relieves them bill by bill under the names
  Outstandings uses; the ledger statement shows the opening in both currencies. A ledger without a
  foreign opening is unchanged (every report hash and forex test as before); the simple opening
  setup stays rupees only. [#162](https://github.com/IrminFlow/total/pull/162)

- **TCS: s.206C(1G) overseas tour packages — the 20 % slab** (to-do §4). For FY 2025-26 the seller
  collects 5 % on a buyer's aggregate for the year up to ₹10 lakh and 20 % on the excess (FA 2023
  s.94, FA 2025 s.72(b); the 2025 Act Table Sl. 8 restates it). One sale that crosses ₹10 lakh is
  collected in two parts and rounded once (₹6,30,000 already + ₹4,20,000 now: ₹3,70,000 × 5 % +
  ₹50,000 × 20 % = ₹28,500); no PAN: each part the higher of twice its rate and 5 %, at most 20 %.
  Before, every tour collection was 5 % and the 20 % had to be entered as a manual amount — a sale
  above the limit saved at 5 % is now refused (re-apply TCS or mark it manual); one already in the
  books keeps its recorded figure when edited without changing the collection (same party, date,
  base and amount) and 27EQ flags it "recorded …, the slab now gives …". Applies only while
  the rate row in force is the seeded, cited one (a row you added yourself is used as it stands);
  FY 2026-27 is unchanged, a flat 2 % (FA 2026 s.85(f)). Form 27EQ: such a collection is written as
  two rows of the one entry (5 % / 20 %, code O), flagged in a trailing Note column the CSV adds only
  to a quarter that has such a row (every other quarter's file is unchanged). The slab is counted
  per buyer ledger — keep one ledger per buyer.
  LRS remittances (s.206C(1G)(a)) are not modelled — only an authorised dealer (a bank) collects
  them. UNVERIFIED (the 1961 text could not be opened; the 27EQ split; Form 143 code 1089):
  `src/shared/tcsSources.ts`, listed on TCS → Sections. [#163](https://github.com/IrminFlow/total/pull/163)
- **TCS: s.206C(1C) parking lot / toll plaza / mine or quarry** (to-do §4). TCS → Sections →
  Statutory sections → Add (owner) creates three sections — 206C(1C) PARKING / TOLL / MINE, 2 % of
  the amount payable by the licensee or lessee, collected at debit or receipt whichever is earlier,
  no PAN 5 % — with cited rows from 1 Apr 2025 (27EQ codes F / G / H) and from 1 Apr 2026 (2025 Act
  s.394(1) Sl. 9, Form 143 codes 1090 / 1091 / 1092). Flag the licensee with the section (or give
  the licence-fee ledger a default section): the banner, the Eligible list, the TCS payable ledger
  and the returns work as for any TCS section. Not applied by itself: a PSU licensee and mineral-oil
  mining are excluded by the Act — mark those "Not applicable". UNVERIFIED (1961 wording read via a
  search index; GST in the base): `src/shared/tcsSources.ts`. [#163](https://github.com/IrminFlow/total/pull/163)

- **e-Invoice / e-way bill: signed copies, cancellation, extension, and a frozen IRN** (experimental —
  the live NIC client has never run against the real portal). Generate IRN now keeps the IRP's
  signed invoice and signed QR code; the printed invoice's QR is the signed QR ("e-Invoice QR
  (signed by the IRP)") instead of Total's own Verification QR. e-Documents → **IRN details** shows
  the IRN, ack no. / date and the signed copies (Copy, Save JSON), and lets the owner **Cancel IRN**
  (reason + remark, within 24 hours of the ack, not while an e-way bill is live), **cancel the e-way
  bill** (within 24 hours) or **extend its validity** (from 8 hours before to 8 hours after expiry,
  with the reason, where the goods are and the distance left); every e-way bill event is kept. **While
  an invoice's IRN is live, its date, party, amounts, tax and items can't be altered and it can't go
  to the bin** — cancel the IRN first, or issue a credit / debit note; after the cancel the invoice
  can be corrected (under a new number: NIC never issues a second IRN for the same number). A
  cancelled IRN no longer prints. What is not confirmed against the portal is listed on the screen.
  [#164](https://github.com/IrminFlow/total/pull/164)

### For developers

- **Simple mode small batch** (to-do §4 Simple mode), [#171](https://github.com/IrminFlow/total/pull/171): Buy's
  `purchaseIntentFrom` sends the WP 9.1 amount line's `billTotal` when the amount is typed with GST
  (claim / paid) and `buyTotals` / carry-back follow it. `MoneyRow.forWhat` (optional) comes from
  the purchase a payment's `against` ref settles (its ONE expense account outside Purchase Accounts, a round off aside — a bill split over two, or bills of different expenses, name none);
  key `simple.money.whoFor`. Money ticks are keyed by `billKey` (`v:<voucher>:<name>` /
  `o:<name>`, names still read); `bills[].billId` (optional, additive) picks one of two open bills
  of a name; `allocateToBills` reaches same-named bills in turn (oldest in full, then the next —
  bill refs settle by name, so a newer namesake alone is refused, `simple_bill_older_first`);
  `allocateBillsWithCredits` adds `creditNames` (stripped from `allocateBills` /
  `partyAllocation`, figures unchanged) and simple:post's taken names include them. No migration.
- Guided re-close: `services/yearEndRepair.ts` (`repairPreview`, `repairCloses`), pure diff in
  `shared/yearEnd.ts` (`expectedCloseNets`, `diffCloseNets`, `CloseRepairPreview`). New channels
  `yearEnd:repairPreview` (accountant+, read, `canSeeProfit`) and `yearEnd:repair` (owner,
  Zod-strict `{ fingerprint, fyStartYears? }` — the preview's SHA-256; `fyStartYears` must be the
  oldest years needing repair), audited `year_end` / `voucher` / `company` (lock) / `ledger`.
  The old journal goes through `deleteVoucher`, the corrected one through `postClose` (new
  optional `transferLedgerId`, so a renamed Retained Earnings stays the one ledger), all in one
  transaction that re-checks the result. No migration. Tests: `yearEndRepair.dbtest.ts` (a
  hand-built 0.4.0 journal from `git show v0.4.0:src/main/services/yearEnd.ts`; review cases:
  two 0.4.0 years in one run, a migration-018 misnatured group with a renamed Retained Earnings,
  an ambiguous transfer ledger, a voucher booked after the preview), `yearEndRepairIpc.dbtest.ts`
  (roles, `canSeeProfit`, strict payloads),
  `__tests__/yearEndRecheck.test.tsx`, e2e 67 step 8. [#168](https://github.com/IrminFlow/total/pull/168)

- **Tax-fact snapshots** (to-do §4 GST), [#TBD](https://github.com/IrminFlow/total/pull/TBD): migration "tax-fact
- **Tax-fact snapshots** (to-do §4 GST), [#172](https://github.com/IrminFlow/total/pull/172): migration "tax-fact
  snapshots" (appended last) adds nullable `vouchers.snap_tax_facts` / `snap_party_gstin` /
  `snap_party_state` / `snap_party_export_type` / `snap_party_rcm` and `snap_gst_rate` /
  `snap_cess_rate` / `snap_hsn` on `voucher_lines` and `inventory_lines` — no backfill, rates in the
  masters' REAL percent (lossless; basis points would round an imported 12.345 %). Place of supply
  is not stored: readers derive it from `pos_override` + the snapshotted state as before.
  `services/taxFacts.ts`: `snapshotTaxFacts` (saveVoucher, inside its transaction), `writeTaxFacts`
  / `readTaxFacts`, and the SQL helpers `snapOr` / `partySnapSql` / `lineSnapSql` the readers use
  (`extractOutwardDocs`, `rcmInwardByVoucher`, `bookedItcByVoucher`, `extractPurchaseDocs`,
  `extractEdocInvoices`, `listSalesInvoices`, GSTR-9 `itcDocsFor` / `hsnInward`, receivables'
  interest class). New `SaveVoucherHooks.taxFacts` (exact facts, or null); a `historicImport`
  without it stores none. The books workbook carries the voucher columns in its JSON cell and the
  line ones in each line's JSON cell; import / bulk-edit undo images and the voucher audit row
  carry `taxFacts`. `taxFacts.dbtest.ts` proves a saved invoice's GSTR-1 / 3B / 9 HSN / e-invoice
  JSON / print unchanged after its item, ledger and party masters change, and a NULL-snapshot voucher
  still following them; `gstPostedRateParity`, `reportEquality`, `printLocale`, `booksFidelity` and
  `voucherEdit` pass unchanged. Review: `extractPurchaseDocs` (GSTR-2B matching only) reads the
  live ledger GSTIN, not the snapshot; the plain voucher print (`printTemplates.ts` — purchases,
  receipts, payments, journals) now shows the voucher's snapshotted party GSTIN too (it read the
  ledger live; the twin corpus caught it); `SaveVoucherWarnings.taxFactsChanged` (`taxFactsDiff`, trade
  kinds only, on an update of a snapshotted voucher) names the party / line facts that moved; the
  dbtest adds a twin corpus (two rates + cess + discount, posted-rate rule on a rate-less ledger
  with and without tax, SEZ WOP, export WP, POS override, a party without a state, RCM item /
  amount purchases — 3.1(d) = ISRC —, booked input IGST, a credit note) read with the snapshot,
  with it cleared on the same masters, after the masters moved and with the snapshot written back
  (A = B = E, D differs) for a regular, a composition and an unregistered company.
- **company:open waits for the snapshot only** (to-do §4 Performance, PR #118 review),
  [#175](https://github.com/IrminFlow/total/pull/175): the open backup is split
  (`services/backupOpen.ts`): `snapshotOnOpen` (the copy, its attachments stashed, the audit row,
  listed in meta `backup.openUnverified`) is awaited; `settleOpenBackup` runs after the reply —
  the copy's quick_check in the check worker (tracked under the backup), then the prune of older
  backups ONLY on ok, and the bin purge + attachment sweep only on ok too. Damaged → removed +
  `backup_runs` failure (red card); the check could not finish → kept + flagged; stopped / closed
  → nothing written. A copy left unverified (the app quit first) is re-checked by the next open,
  whose own prune / purge rest on its own backup. backup:restore, company:delete, the passphrase
  change and a new open cancel the pending check first (`stopChecks`). The snapshot itself stays
  unbounded (an online backup / VACUUM INTO given up half way is no backup). No migration;
  `backupCompany` (manual, every 30 min, pre-import, quit) is unchanged.
- **Electron hardening (D7)** (to-do §4 Security), [#161](https://github.com/IrminFlow/total/pull/161): every IPC
  call is checked against its sender before anything else (`main/ipcSender.ts`, in `handle()`): only
  the main frame (`senderFrame` is the sender's `mainFrame`, no parent) of the app's own renderer
  page — `out/renderer/index.html` over file:// (query / hash ignored), or the dev server's origin in
  dev — is answered; any other page, a child frame or a frame-less event gets `not_permitted`
  before the payload is Zod-parsed, logged once per sender (`ipc-sender-refused`, scheme + host
  only). The trusted page is set by `main/index.ts` (`configureTrustedRenderer`) before any window
  loads; unset = everything refused. dbtests that call handlers directly pass `TRUSTED_EVENT` from
  `main/ipcSender.testutil.ts` (never `{}`); `ipcSender.dbtest.ts` drives every registered channel
  with foreign / child / frame-less events. The renderer now runs **sandboxed** (`sandbox: true`,
  `webSecurity: true` explicit, `webviewTag: false`, no Node in sub-frames / workers): the preload
  already used only `electron` and the sandbox's `process.platform` / `process.argv`;
  `src/preload/preloadBoundary.test.ts` keeps it so (sources and the built `out/preload/index.js`
  require only `electron`). `main/windowPolicy.ts` holds the window rules in one place — the
  webPreferences, `setWindowOpenHandler` (always deny; only `shared/externalLinks.ts` URLs reach the
  OS), `will-navigate` / `will-redirect` (refused except the dev server's origin) and
  `will-attach-webview` (refused) — applied to EVERY web contents through `web-contents-created`
  (the hidden PDF window too); `windowPolicy.test.ts`.
- **E-invoice applicability** (to-do §4), [#165](https://github.com/IrminFlow/total/pull/165): no migration —
  company meta `gstProfile` gains optional `turnover: { years: [{ fy, paise }], otherGstins? }` and
  `einvoiceExemption`; `gstProfile:set` now takes a Zod-strict PATCH (`gstProfilePatchSchema`:
  absent = keep, null = clear; audited company update with the whole before / after), so the
  filing picker never wipes the turnover. Pure `einvoiceApplicability(profile, today)` →
  `{ required, since?, reason, reportingWindowDays?: 30 }` in `shared/gst/einvoiceApplicability.ts`,
  `einvoiceTurnOnNotice` + `EinvoiceStatus` in `shared/compliance.ts`, new read channel
  `gst:einvoiceStatus` (viewer; services/gst.ts `einvoiceStatus`). `einvoicingOn` unchanged;
  `gstValidate` passes `einvoicing: einvoicingOn || required on the period's last day`.
- **NIC e-document columns** (migration after 054, last), [#164](https://github.com/IrminFlow/total/pull/164):
  `vouchers.irn_signed_invoice` / `irn_signed_qr` / `irn_cancelled_at` / `irn_cancel_reason` /
  `irn_cancel_remark` / `ewb_date` / `ewb_history` (appended, no rebuild). A live IRN = `irn` set and
  `irn_cancelled_at` NULL (`vouchers.liveIrnOf`); cancel keeps the IRN, cancelling an e-way bill
  clears the live EWB columns and appends to `ewb_history`. IPC `nic:record` (QUERY),
  `nic:signedCopyExport` (EXPORT, `canExport`), `nic:cancelIrn` / `nic:cancelEwb` / `nic:extendEwb`
  (owner, audited `voucher`). Windows and the UNVERIFIED list are pure in `shared/gst/nicRecord.ts`.
  `saveVoucher` / `deleteVoucher` raise `irn_frozen` / `irn_live` (ERROR_MAP). The books workbook
  carries the columns (`irn_cancelled_at` is exempt from the export's `_at` skip).
- **Loan disbursement link + foreign openings** (to-do §4, WP 4.4), [#162](https://github.com/IrminFlow/total/pull/162):
  migration 055 "loan disbursement" (last, after #153's 054) rebuilds `loan_vouchers` so its kind
  CHECK accepts `'disbursement'` (seq 0; every row kept, `migrationLoanDisbursement.dbtest.ts`).
  New IPC `loan:recordDisbursement` (audited `loan` + `voucher` / `ledger`) and
  `fx:setForeignOpening` (audited `fx_ledger_currency` + `ledger` / `opening_bills`); no column for
  the opening rate — it is implied by `opening_fc` and the rupee opening. `LoanSummary` gains
  `disbursement` / `beforeBooks` / `disbursementAmount` / `booksBegin`; `LedgerStatement` an
  optional `foreignOpening`. Tests: `loanDisbursement.dbtest.ts`, `forexOpening.dbtest.ts`.

- **TCS after WP 3.3** ([#163](https://github.com/IrminFlow/total/pull/163)), no migration:
  `src/shared/tcsSources.ts` (quoted sources with URL / where read / access date, `TCS_SLABS`,
  `TCS_STATUTORY_SECTIONS`, `TCS_NOT_MODELLED`, `TCS_UNVERIFIED`); `slabbedTcs` / `tcsSlabOn` in
  `shared/tcs.ts`, applied in `tds.resolveTds` (so suggestion, save-time check, Eligible and Move to
  TCS share it; `ResolvedTds.slab` and `TcsSuggestion.slab` are additive); IPC `tcs:statutory`
  (viewer) and `tcs:statutoryAdd` (owner, Zod-strict `{ codes? }`, audited `tdsSection` / `tdsRate`
  creates, idempotent); `Form26qDeducteeRow.note` (optional). Tests: `shared/tcsSlab.test.ts`,
  `services/tcs206c.dbtest.ts`, `__tests__/tcs206c.test.tsx`; the WP 3.3 tests are unchanged.

- **Export gate sweep covers every role.** `securityReview.dbtest` now scans every IPC handler under `src/main` that writes a file or audits an `export` (directly or through a helper in its file; viewer-role ones included, which the audit-coverage registry does not list), plus every channel whose name says file / print / export, and requires each in `EXPORT_CHANNELS`, `NOT_EXPORTS` or a listed read / input; review: the bank reconciliation PDF (`banking:brsPdf`, written with no gate and no audit row) is now a `canExport` channel with an export audit row, and report packs (`pack:runNow`, `pack:save`) are `canExport` channels; Form 16 / 16A / 27D, self-invoice, barcode-label prints and the template export are listed as non-exports with reasons. The data-folder-move locked case no longer sleeps 1.7 s, and the e-invoicing Company details test waits for the loaded switch (Windows flake). [#155](https://github.com/IrminFlow/total/pull/155)

- **Streamed valuation pass** (to-do §4), [#169](https://github.com/IrminFlow/total/pull/169):
  `InventoryPassInput.movements` may be any iterable — an array is ordered as before, any other
  iterable is a stream that must arrive in pass order (else it throws; closed on early stop).
  `stockAnalysis` feeds `stockSummary` / `stockValue` / `stockValuesAt` / `periodConsumption` /
  `countLineEffects` / `stockMovements` (company-wide) from `stmt.raw(true).iterate()`.
  `withStockPass(db, fn)` remembers closing positions per (as-on, godown) and the `line_links`
  costing for ONE read-only call (never across IPC calls; never wrap a write) — used by
  `dashboard:all`, `balanceSheet`, `reorderPlan` and the simple product view.
  `stockPassStream.dbtest.ts` compares every streamed reader with the old array input
  (`setStreamedPassInput(false)`, test only) on the stock fixture, the demo and a 10k seed.
  Numbers in `docs/perf-budgets.md`.

- **Voucher text index** (to-do §4), [#153](https://github.com/IrminFlow/total/pull/153): migration
  054 "voucher text index" (last, after #148's 053) — `voucher_fts`, an external-content FTS5 table (trigram tokenizer,
  `detail = 'full'`, `columnsize = 0`) over vouchers' number / narration / reference with the view
  `voucher_fts_source` (not binned) as content, three triggers on `vouchers` and a `'rebuild'` for
  existing files. `services/search.ts` narrows a term of 3+ characters through it and keeps the
  same `LIKE`, so results are unchanged (`searchFts.dbtest.ts` against a fixture generated from
  origin/main; `migrationVoucherFts.dbtest.ts` checks FTS5's integrity-check after save / edit / bin
  / restore / purge and in a backup copy). Id lists are literal SQL lists and a narrow lookup
  drives the query from its indexes (`Driving`). ~2.6 MB on the 100k seed; out of the books export.
  Numbers in `docs/perf-budgets.md`. `perf/bench.ts runPerf` yields to the event loop before each timed call, so a
  budgets run past 60 s no longer ends in vitest's unhandled `Timeout calling "onTaskUpdate"`.
- New banking channels `cheques:backfillPreview` (accountant+, read) and `cheques:backfill`
  (owner, Zod-strict `{ bankLedgerId?, includeOutside?, voucherIds? }`, audited `cheque`) in
  `services/cheques.ts`; the number reader is `chequeNumberOf` in `shared/chequeRegister.ts`
  (over `leafValue`). No migration. [#146](https://github.com/IrminFlow/total/pull/146)
- WP 2.5b lists: new viewer read `trade:noteList` (`services/tradeLists.ts`, Zod
  `tradeNoteListSchema`) — documents + live links at query time, batched in chunks of 500, nothing
  stored. Screens `challans` / `grns` (`screens/TradeNoteList.tsx`, `navSection: null` — the
  accountant sidebar snapshot is unchanged; reached by the shared `trade/noteTabs.tsx` tabs and the
  palette). The voucher-entry draft gained `fromVoucherIds` beside `fromTradeDocId`; both go through
  the pure `shared/tradeCycle/convert.ts` `convertPicks` (the drawer's own picks) into
  `rowsFromSourcePicks`, and the editor saves through `voucher:save` (links written by the target's
  save, I1–I7 unchanged). `GDNI_PURPOSES` / `GRNI_PURPOSES` moved there (re-exported by
  tradeAnalysis.ts). A conversion (order → challan / GRN in `useAddFrom` too) draws only from open
  lines read after the editor opened — a cached list could miss a note / order saved since. No
  migration. [#149](https://github.com/IrminFlow/total/pull/149)
- **Files under the passphrase lock.** `db/fileCrypto.ts` (pure): `TLF1` | nonce | GCM tag |
  AES-256-GCM body under HKDF-SHA256(data key, `total-file-v1` + content hash); stores keep their
  plaintext-hash names. The folder-key map moved to `db/folderKeys.ts` (re-exported by
  `db/encryption.ts`). `services/dbEncryption.ts` gained `companyFileStores`, `convertCompanyFiles`,
  `markFileConversion` / `resumeFileConversion` (marker `.files-converting`, resumed on every open);
  `security:passphrase:on` / `off` return `filesConverted` / `filesFailed` (additive).
  `attachments.addAttachmentBytes` (capture → attachment reads the decrypted bytes). Review:
  `security:passphrase:on` reuses a leftover key file's key when the passphrase opens it and refuses
  `security_files_pending` while a file still waits on one it does not; a same-key backup copy is the
  ciphertext as is. No migration.
  [#152](https://github.com/IrminFlow/total/pull/152)
- `receivables:statementPdf` is a viewer read, governed by `canExport` (in `EXPORT_CHANNELS`, like
  `report:pdf`). New viewer read `gst:einvoicing`
  (`services/gst.ts einvoicingOn`). `CashFlowRow` gained optional `parts` (ledger id, name, cash
  effect — they add up to the line) and `voucherIds`; the `daybook` screen takes optional
  `voucherIds` + `source`. [#140](https://github.com/IrminFlow/total/pull/140)
- Review follow-ups. `receivables:statementsBulk`, `payroll:ecr`, `payroll:esi` and `bulkPay:export`
  are in `EXPORT_CHANNELS` (`canExport`); every channel audited as an export must be in it or in
  `NOT_EXPORTS` (prints, templates — capabilities.ts, checked by securityReview.dbtest). E-invoicing
  is an explicit company setting, meta `einvoicing: { enabled }`: until the owner chooses, #140's
  heuristic (`einvoicingFromHistory`) answers live — a read never stores. The new channel `einvoicing:set` is owner-only
  and audited as a company update. `gst:einvoicing` now returns `{ enabled }`, and Company details has
  the checkbox. `simple:money:setup` takes `{ customerCredits: true }` (Zod-strict) and runs the
  receivables allocation only then (Money out). `GroupRunResult.lockedMembers` (optional) drives the
  consolidation screen's "Unlock <member> for this run" prompt, which re-runs with
  `memberPassphrases`; the passphrase is held in memory only. encryption-at-rest.md says prints are
  not exports. [#144](https://github.com/IrminFlow/total/pull/144)
- Every export button follows `canExport` (PR #144 gap): payroll's PF ECR / ESI CSV links (the
  reason in their place), the PT summary's state returns (hidden) and PT CSV, the statutory dues'
  ECR / ESI / PT links, the edit log's CSV / PDF, Outstandings' bulk statements, the statement of
  account's Save PDF / Email, e-invoice / EWB exports (and the per-bill EWB JSON), GSTR-1 / 3B /
  9 / ITC-04 / IMS exports, Form 24Q / 26Q / 27EQ files, budgets, price lists (button and menu),
  the payment run and MSME Form 1 CSVs, the bank bulk-payment file, the report builder's
  "Share as JSON", the P&L / balance sheet / cash flow / ratios header PDF / CSV (`HeaderExport`)
  and the import wizard's error report are disabled with "Your sign-in can’t export — ask the owner" (or hidden), and
  the simple Taxes screen's "prepare the files" step says the owner turned it off
  (`simple.taxes.step3.exportRefused`, en / hi / hinglish). Owners and users without flags see no
  change; main still refuses. Owner-only exports (encrypted backup, recovery copy) are unchanged.
  `exportGating.test.tsx`. [#148](https://github.com/IrminFlow/total/pull/148)
- Migration 053 (`-- @foreign-keys-off` table rebuild, every row and id kept, the
  AUTOINCREMENT high-water mark kept like migration 024 — a deleted reminder's id is never reissued, its audit row names it — index
  recreated): `reminder_log.channel` accepts `whatsapp` and `sms`. `REMINDER_LOG_CHANNELS` /
  `ReminderLogChannel` (shared/receivables/config.ts) type the log; the letter's
  `REMINDER_CHANNELS` (what `receivables:remind` accepts) is unchanged. `REMINDER_LOG_CHANNEL` maps
  WhatsApp → `whatsapp`, SMS → `sms`, copied → `other`; the audit row's `via` / `forced` are
  unchanged and the cadence reads every channel as before. `migrationReminderChannels.dbtest.ts`.
  The help articles' lazy chunks: `help/hiFiles.ts` / `hinglishFiles.ts`, `loadHelpLanguage`,
  `useHelpLanguage` (help/useHelp.ts); `HELP_FILES` now holds `en` only.
  [#148](https://github.com/IrminFlow/total/pull/148)
- **Locked businesses from `total-cli`, MCP and consolidation.** Every `--company` command
  (including `mcp` and `inbox`) opens a business locked with a passphrase from the environment
  variable `TOTAL_PASSPHRASE` — never a flag (command lines are visible in `ps`) — through the app's
  own throttled unlock (`companyKeys.unlockCompanyKey`, the wrong-passphrase counter now one shared
  map); missing / wrong / throttled → the app's message and exit code 2; the key is forgotten when
  the command ends. Settings → Agent access puts a `TOTAL_PASSPHRASE` placeholder in the MCP client
  snippets for a locked business. `consolGroup:run` takes an optional `memberPassphrases` (for that
  run only, never stored or logged); a locked member without a key is still skipped as "locked".
  [#132](https://github.com/IrminFlow/total/pull/132)
- **Simple recipe editor** (`simple/stock/RecipeEditor.tsx`, pure half `shared/simple/stock.ts`
  `planRecipe` / `recipeFormErrors` / `recipeInputFrom`, `services/simpleStock.ts` `saveRecipe`):
  new channel `simple:stock:setRecipe` (accountant+, as `bom:saveVersion`; audited `bom`). Save is
  ONE new version through `bom.saveBomVersion` — the first recipe is in force always, a change from
  the working date (open-ended, default; `pickBomVersion` takes the latest start), scrap on a
  material that stays is kept, unchanged answers write nothing. Labour per unit is kept per version
  in meta `simpleRecipeLabour` (no migration; nothing posts from it — Made goods only prefills
  labour). Refusals `simple_recipe_*` (self / twice / qty / empty / cycle / unknown) on the row;
  `simple_recipe_later` when the product already has a recipe starting after the working date
  (the new one would lose to it from that start). Like BOMs themselves, the labour meta is not in
  the books export (a backup keeps both).
  [#141](https://github.com/IrminFlow/total/pull/141)
- **Remember on this computer** (WP 7.2 follow-up), [#142](https://github.com/IrminFlow/total/pull/142):
  `company:open` takes `remember` (stored at once without people, else on the first OWNER sign-in
  of that open; result `remember: 'saved' | 'pending' | 'unavailable'`, `openedWith`); the DATA KEY
  goes to the secret store (`company:<slug>` / `rememberedDataKey`, safeStorage), tried before the
  prompt and used only once it opens the file — a stale one is dropped (`remembered_key_stale`). New
  channels `security:remember:forget` (owner), `company:remembered` / `company:forgetRemembered`
  (ungated: the picker and the screen lock); `SecurityView.remembered` / `rememberPending`; audited
  as `security` rows (no key). Dropped on lock off / on; kept through a passphrase change (same key);
  `company:delete` never uses it. `total-cli` / MCP do not read it. Review: the key goes only to
  storage bound to this login — `SecretStore.strong()` (`SecretCipher.isStrong`; Linux safeStorage's
  `basic_text` / `unknown` backend is refused with `remember_unavailable`, NIC / AI secrets unchanged).
- **DataTable widths (both modes).** A flexible text column with `hideable: false` is the row's
  name column: it starts at 152 px (`NAME_MIN_WIDTH`) and takes a double share of spare room; when
  the columns don't fit, money / quantity / enum columns on their kind default shrink to 128 / 112 /
  104 px (`KIND_SHRINK_WIDTH`, never under the header label or `minWidth`) before the table scrolls
  sideways; text cells over 16 characters get a `title`. The simple shell's toast stack reads
  `--t-save-bar-h` / `--t-docked-w` (`kit/toastClearance.ts`); the full app's toasts are unchanged.
  `switchCompany(close)` in stores.ts asks the unsaved question before closing, and any slug change
  resets the nav stack to `gateway`. [#130](https://github.com/IrminFlow/total/pull/130)
- **Quarterly GST export, Outstandings width.** `gst:exportGstr1` / `gst:exportGstr3b` take an
  optional `quarter: true` (from / to = the whole quarter, period = its last month's MMYYYY): every
  month's export gate is checked, then the full app's monthly export runs for each month (factored
  out of the handlers, unchanged: JSON, GSTR-1 summary CSV, GSTR-9 snapshot, one export audit row
  per month) and the files are copied into `<exports>/<form>-<MMYYYY>-quarter/`
  (`simpleTaxes.bundleQuarterFiles`, `shared/simple/taxes.ts` `quarterExportMonths`); without the
  flag the output is byte-identical. Taxes' "prepared" for a quarter = all three months exported.
  `gstReturnMonth` is the one rule for the month a GSTR-1 / 3B link opens (a period's last month; a
  running one, the month it has reached). Outstandings: party column on the 152 px name floor,
  actions 160 px — the table is 1002 px in the 1022 px panel (was 1030 px with the tick-box column).
  e2e 12 ran 5 / 5 green (16 Oct 2026), so the #103 "mid-fade" note stands as its diagnosis. [#134](https://github.com/IrminFlow/total/pull/134)
- **Migrations.** Two more migrations are appended after 050, each the last in its turn (numbered
  by position): migration 051, WP 7.1's six covering indexes (`CREATE INDEX IF NOT EXISTS` only,
  [#104](https://github.com/IrminFlow/total/pull/104)) and migration 052, WP 7.2's `backup_runs` table plus
  `users.capabilities_json` (NULL = the role exactly, [#112](https://github.com/IrminFlow/total/pull/112)).
- **Migration 050** `simple_posts` (the 50th entry, numbered by position): the idempotency record
  for `simple:post`. [#85](https://github.com/IrminFlow/total/pull/85) Migrations 046 to 049 shipped
  in 0.11.0 (below). WP 9.2 to 9.10 and 10.1 to 10.6 added no migration.
- **IPC.** `simple:post` (accountant+, audited as `simple_intent`), `simple:preview` (viewer,
  rehearsed and rolled back), `simple:intentForm` (the hand-off), `simple:handoffTarget`,
  `simple:carryBack` (viewer: the unsaved editor's changes back into the simple form, rolled back;
  [#157](https://github.com/IrminFlow/total/pull/157)); per
  section: `simple:sell:setup`, `simple:sales`, `simple:sale`, `simple:buy:setup`,
  `simple:purchases`, `simple:purchase`, `simple:money:setup|bills|list|entry`,
  `simple:returns:bills|bill`, `simple:bank:setup|lines|accept`,
  `simple:stock:list|product|madeSetup|setPrice`,
  `simple:people:list|person|billsToPay|update|reminded`, `simple:reports:doing|cash|owed|byMonth`,
  `simple:taxes`, `simple:taxes:filed`. The complete list is `src/main/auditCoverage.ts`.
- **New modules**: `src/shared/simple/` (`intents.ts` and one file per section, `explain*.ts` for the
  "Why?" sentences), `src/main/assist/` (Ask Total: deterministic, no model, no network) and
  `src/shared/gst/postedRate.ts` ([#93](https://github.com/IrminFlow/total/pull/93)).
- Ask Total: new intents `bill` / `withholding` / `payroll` (`src/shared/assist.ts`, `picks.bill`);
  new IPC `assist:draft:discard` (accountant+, audited `ai_draft`); an Ask Total draft records
  `payload.simple.askedBy`. [#125](https://github.com/IrminFlow/total/pull/125)
- Launch to Home: new IPC `dashboard:all` (viewer, Zod-strict `{ today, from, to, parties? }`, one
  read transaction; each part = `report:dashboardSeries` / `report:dashboard` / `payables:msmeDue` /
  `report:dashboardPromised`, which stay) used by the accountant Gateway; PERF_CASE `gatewayAll`
  (2 s at 100k); the deferred backup restore check waits for 2 s without IPC (`quietWait.ts`, at
  most 60 s). [#131](https://github.com/IrminFlow/total/pull/131)
- Lazy screens: every screen App.tsx renders except CompanySelect / the setup wizard, Gateway,
  SimpleHome, Shell and the lock screens is a dynamic import (`src/renderer/src/lazyScreens.ts`,
  `lib/lazyScreen.tsx` — not React.lazy, whose Suspense reveal throttle costs up to 300 ms per first
  visit); `<main data-loading>` stays "true" while a chunk loads (`lib/chunkLoading.ts`); the
  sidebar's chunks are prefetched once Home is idle (`components/HomePrefetch.tsx`; simple companies only their simple screens); `vendor`
  chunk via `manualChunks`; `scripts/perf-launch.mjs --boot` times the renderer alone.
  `FOCUS_SEARCH_EVENT` moved to `lib/searchEvents.ts` (re-exported). [#135](https://github.com/IrminFlow/total/pull/135)
- The backup restore check (`services/backupVerify.ts`) runs as a `verify` job in the check worker
  (`db/checkWorker.ts`; `checkHost.runCheckJob`, tracked under the backup it reads only — a
  `backup:restore` neither stops nor waits for it; company delete / passphrase change stop it with
  `stopChecksUnder(folder)`); `checkBackupIfDue` is async and takes the audit user; a dead worker
  is a failed check with the reason; scratch removal retries and never fails a check. The worker
  zeroes its copy of the key. `out/main/checkWorker.js` is no longer a rollup input: it is bundled
  standalone by `scripts/build-check-worker.mjs` (no Electron, AI or MCP code; Electron's exports
  are getters that throw — `checkWorkerBundle.test.ts`); the smoke's main-process probe runs a
  quick_check and a whole restore check through the built (on Windows CI: packaged) worker. The
  restore check's balance step is `backupVerify.entryTotals` (Σ Dr = Σ Cr of in-books voucher lines
  up to the as-on date, every year), no longer `trialBalance`'s movement totals (FY-only for P&L
  ledgers); openings stay outside the verdict as before (a difference in opening balances is a
  legitimate state). [#136](https://github.com/IrminFlow/total/pull/136)
- Lazy catalogues: `@shared/i18n` bundles only `en`; `hi` / `hinglish` are registered
  (`registerCatalogue`, `isCatalogueLoaded`) — eagerly by `@shared/i18n/all` (main `index.ts` /
  `i18n.ts`, the CLI, the vitest setup files) and on demand in the renderer (`lib/i18n.ts`
  `loadCatalogue` / `preloadCatalogues` before the first render in `main.tsx`, bounded by
  `PRELOAD_TIMEOUT_MS`; `useLanguagePending` for the pickers). `t()` in an unregistered language
  renders `en` and reports `not-loaded` once per language in dev. `lazyCatalogues.test.ts` fails on
  a static import of them from renderer / shared code. `perf-launch.mjs --boot --lang hi|hinglish`.
  `useT()` returns a new `t` once its catalogue arrives (memos keyed on `t`, e.g. the simple kit
  labels, re-run); the OS suggestion is preloaded while no app-wide choice is stored (the wizard's
  rule). Banking → Import's mapping now resets during render on a new preview, not in an effect
  (a late mount effect could undo the first mapping change — the `bankingDepth` flake under load).
  [#143](https://github.com/IrminFlow/total/pull/143)
- "I've filed" lives in company meta `gstFiled`, not in `assistant_marks` (which has no room for an
  ARN). [#94](https://github.com/IrminFlow/total/pull/94)
- i18n: `Translate.lang`, `toPlainDate(d, lang)`, `amountInWords(paise, lang)`; the glossary is
  `src/shared/i18n/GLOSSARY-hi.md`; `bannedWords.ts` gained Hindi and Hinglish patterns.
  [#105](https://github.com/IrminFlow/total/pull/105)
- Docs and tests: [#84](https://github.com/IrminFlow/total/pull/84) (CLAUDE.md tidy after Phase 8),
  e2e fixes [#95](https://github.com/IrminFlow/total/pull/95), [#97](https://github.com/IrminFlow/total/pull/97), [#102](https://github.com/IrminFlow/total/pull/102).
- **Windows parity (WP 7.3)**, [#109](https://github.com/IrminFlow/total/pull/109): the Windows CI job runs every suite, the smoke against `out/` and the
  packaged `Total.exe`, e2e 01 03 46 48 and the NSIS build. Fixes: Windows auto-update (the
  installer is now `Total-Setup-<version>.exe`, the name `latest.yml` asks for — 0.11.0's asset was
  stored as `Total.Setup.0.11.0.exe`); Tally XML in UTF-16 ("Unicode") and files with a BOM / CRLF;
  company and export names that are Windows device names (CON, NUL …); file locks on rename;
  Ctrl / Alt shortcut labels; the CLI's data folder under OneDrive. See
  [docs/windows.md](docs/windows.md).
- **Performance (WP 7.1)**, [#104](https://github.com/IrminFlow/total/pull/104):
  `total-cli perf-seed` and `npm run perf` (budgets at 100k and 500k entries, `docs/perf-budgets.md`),
  a CI `perf` job, one SQLite memory map up to 2 GB, `ANALYZE` only after a migration, and the
  whole-file checks moved to a worker thread (`out/main/checkWorker.js`, a third main entry).
- **Security (WP 7.2)**, [#112](https://github.com/IrminFlow/total/pull/112): every import of the
  driver is `'better-sqlite3-multiple-ciphers'`; rebuild with
  `npx @electron/rebuild -f -w better-sqlite3-multiple-ciphers`. New channels
  `security:passphrase:on|off|change`, `security:autoLock:set`, `session:lock`, `session:activity`,
  `backup:check`, `backup:checks`; `company:open` takes `passphrase`; `users:save` takes capability
  flags. Window-open allow-list (`shared/externalLinks.ts`) and a stricter CSP. Decision record:
  `docs/security/encryption-at-rest.md`. Not encrypted: attachments, capture files, exports, logs.
- **Capability gaps (WP 7.2 follow-up)**, [#127](https://github.com/IrminFlow/total/pull/127): `canSeeProfit: false` now also redacts
  `report:trialBalance` (`TrialBalance.profitHidden`, `reports.trialBalanceFor` /
  `shared/profitRedaction.ts redactTrialBalance`), refuses `rb:run` models that show the profit
  (`reportBuilder.profitRevealedBy`: the `profit` measure, or debit / credit / net / balance over
  both income and expense ledgers) with `not_permitted`, skips profit reports in report packs
  (`RunPackOptions.canSeeProfit`, a note in the run's error), refuses the AI profit tools
  (`ai/tools/profitGuard.ts`, `ToolContext.canSeeProfit`, MCP reads the verified user's flags) and
  answers Ask Total's profit questions with `assist.profitHidden`. Renderer: `lib/capabilities.ts`
  (only a flag set to false refuses), `components/PostButton.tsx` for every editor's Save, DataTable /
  Options-drawer export hidden, `useCanSave` reads `canPost` (`useCanWrite` keeps the role rule for
  backups). Screen lock without users: new ungated `session:unlock` (`{ passphrase? }`, throttled,
  audited `user` login), `company:current` / `session:lock` / the lock event carry `lockKind`
  (`pin` / `passphrase` / `privacy`); `lock_needs_people` is no longer thrown, new code
  `unlock_needs_pin`. Review: `yearend:preview` (the net profit to transfer), `consol:run` /
  `consolGroup:run` (a consolidated P&L / TB over the open business) join `PROFIT_CHANNELS`;
  `export:caPack` (profit-and-loss.csv, balance-sheet.csv) also checks `canSeeProfit` in its
  handler; the agent mirror's `trial-balance.json` (`agent:exportMirror`, the MCP resource) is
  redacted for a flagged caller (`MirrorOptions.canSeeProfit`); `manufacture:save`'s audit coverage
  now lists `voucher`, so `canPost: false` refuses it like every other posting channel.
- **Updater consent**, [#108](https://github.com/IrminFlow/total/pull/108): `autoDownload` and
  `autoInstallOnAppQuit` are off; the app-level setting `updates` lives in
  `<dataRoot>/app-settings.json`; channels `app:updates:get|set|act`; electron-updater's per-install
  header is replaced by a constant.
- **End-to-end tests (WP 7.4)**, [#110](https://github.com/IrminFlow/total/pull/110): scenarios
  66 to 72, local-date helpers in `scripts/lib/harness.mjs`, `run-e2e.mjs --repeat/--shard/--json`,
  `docs/e2e-coverage.md`. One app fix: Banking, Import could not import MT940 or CAMT.053 files.
- **Documentation.** WP 7.5 docs half ([#106](https://github.com/IrminFlow/total/pull/106): this
  file, `docs/ai-and-privacy.md`, migration guides, features, README); `to-do.md` and the pull
  request triage (WP 7.7, [#113](https://github.com/IrminFlow/total/pull/113)); the owner
  documents in `docs/owner/` (commit `487aea97`, direct to main, no PR).
- `backup:reveal` (viewer) and `backupStamp` local-time backup names:
  [#114](https://github.com/IrminFlow/total/pull/114).
- **Upgrade guard** (`db/migrate.ts` `assertNotNewer`, `db/preUpgrade.ts`): `migrate()` and
  `openCompanyDb` refuse a file with more applied migrations than the build knows
  (`db_newer_version`, before anything is written); backup restore (`assertValidCompanyDb`) and the
  encrypted import refuse one too. Before migrating an EXISTING file (version > 0) `openCompanyDb`
  writes `backups/pre-upgrade-<from>-to-<to>-<YYYYMMDD-HHMMSS>.db` (VACUUM INTO — keyed like the
  books —, quick-checked, fsynced, renamed); no copy → no migration (`db_upgrade_copy_failed`); the
  newest 2 are kept. The restore reopen passes `preUpgradeCopy: false`. A cached perf seed at the
  current version takes no copy; one behind takes one (correct, and large).
  [#116](https://github.com/IrminFlow/total/pull/116)
- **Small fixes** ([#118](https://github.com/IrminFlow/total/pull/118)): binning, restoring,
  purging and maturing a PDC write their audit row inside the same transaction as the change;
  company:open stops waiting for its worker quick_check after 60 s (`OPEN_QUICK_CHECK_TIMEOUT_MS`,
  reported as `not checked (timed out)` and logged; the weekly integrity_check and backup checks
  keep no limit); the unused `GSTR3B_QRMP_DUE_DAY` is gone; backup and pre-upgrade stamps share
  `localStampParts`; new dbtests for an upgrade over several migrations that fails midway (the
  runner was already correct) and for old UTC-named backups (the list reads mtime, not the name).
  Review: pre-upgrade copies are kept per source version (the newest copy of each of the 2 most
  recent), so retries of a failing upgrade — each a copy from the half-upgraded version — no
  longer prune the only copy the previous Total can open; a timed-out open quick_check stays
  visible to `stopChecks` until its thread has exited (terminate cannot interrupt SQLite); the
  on-open auto-purge of the bin commits with its summary audit row too.
- **Windows test flake** ([#129](https://github.com/IrminFlow/total/pull/129)): dbtests that write a file
  database open it with `testFileDb` (`db/testdb.ts`, `synchronous = OFF` per connection) instead of
  the driver's constructor, whose durable default fsynced every commit of the fixtures (~60 for
  migrate + seed) — backup.dbtest's restore tests took 2–7 s on the Windows runner and once 70 s.
  `scratchDbLint.dbtest.ts` refuses a writable raw file open in a dbtest. No product code changed.
- Audit entity `itc_reversal` (`gst:itcReversalApply` / `gst:itcReversalPost`). `SimpleHomeData.gst`
  has optional `pmt06` (regular, quarterly) and `composition` (`CompositionDue`), both additive. The
  `registers` screen takes optional `from` / `to`. `reportPacks.packFolderName`. New pure sentences:
  `billsToPayWhy` (`explainPeople.ts`), `byMonthBarWhy`, `pmt06Why`.
  [#120](https://github.com/IrminFlow/total/pull/120)
- E2E dates: `TOTAL_E2E_TODAY=YYYY-MM-DD` runs a scenario as if on that day — `shared/e2eClock.ts`
  shifts `Date` in main and (through the preload) the renderer, honoured only with `TOTAL_DATA_DIR`
  in an unpackaged build; the harness's `localToday()` follows it and `launch()` checks both
  processes see the day. e2e 32 / 33 begin their books early enough for their 100- / 40-day-old
  bills (`h.coverDaysBack(N)`, `createCompanyUI(name, { coverDaysBack: N })`); 32, 33, 57 and 59
  pass on 5 April 2027, 10 May 2027 and today. e2e 63 reaches its controls by Tab (no
  `page.focus()`). A scenario's result line can no longer be lost: closing the app over an unsaved
  form (beforeunload) crashed or hung the harness — `Harness.close()` lets the unload through and
  kills a process still up after 20 s, stray rejections fail the run instead of killing it,
  stdout / stderr are flushed before exit, and the runner keeps whole lines rather than a
  20 000-character tail. `placeTourCard` (help/tour.ts) and `isEntryIntoClosedPeriod`
  (anomalies.ts) are new pure helpers; the two `homeAttention` report-equality hashes moved on
  purpose (the old rule still reproduced the old ones). [#128](https://github.com/IrminFlow/total/pull/128)
- **Data folder pointer.** The data root is resolved once at startup (`src/main/dataRootResolve.ts`):
  `TOTAL_DATA_DIR` (unchanged, wins) → `<userData>/data-root.json` `{ path }` (followed only while
  the folder exists; otherwise the default opens with a warning and the pointer is kept) →
  Documents/total. IPC `app:dataRoot:get` (viewer) / `:pick` (owner, main-side dialog) / `:move`
  (owner, must name the picked folder; closes the company, copies + fsyncs + verifies, writes the
  pointer, relaunches) in `ipcDataRoot.ts`; copy / check / rollback in `services/dataRootMove.ts`;
  codes `data_folder_*` in ERROR_MAP; `isOneDrivePath` in `shared/windowsPaths.ts`. `total-cli` / MCP
  read the same pointer (`cli/dataRoot.ts`; a missing folder warns on stderr, then the default). [#133](https://github.com/IrminFlow/total/pull/133), [#138](https://github.com/IrminFlow/total/pull/138)

- **Export targets, master events, anomaly refs** [#137](https://github.com/IrminFlow/total/pull/137):
  `main/exportTarget.ts` (`chooseExportPath`, pure, dialog injected) — `stock:labelsPdf`,
  `export:caPack`, `edoc:exportEInvoice` show `dialog.showSaveDialog` and return `cancelled: true`
  on cancel; with `TOTAL_DATA_DIR` set (smoke / e2e / dbtests / CLI) the dialog is skipped and the
  file goes to `exports/` exactly as before. `edoc:exportEInvoice` takes an optional `range`
  (`{ from, to }`, Zod-refined inside the period; file `einvoice-<period>-<from>_<to>.json`).
  `main/masterEvents.ts`: after a successful handler whose `AUDIT_COVERAGE` names a master entity,
  main sends `total:masters:changed` `{ entities }` (preload `onMastersChanged`); renderer
  `lib/masterEvents.ts` invalidates the matching query keys (bound in main.tsx).
  `shared/anomalies.ts` `anomalyRef` / `resolveAnomalyRef` (10 letters, FNV-1a base 26 of the key);
  `find_anomalies` returns `ref` and takes `refs`; `assist:anomaly:dismiss` takes `ref` (+ optional
  `from` / `to`) instead of `key` (`anomalyKeyForRef`). New eval case `acc.anomaly-ref-followup`.

## [0.11.0] - 2026-10-13

Simple mode foundation. Existing books open exactly as before, in the accountant view.

### Added

- A setup wizard with plain questions (name and state, kind of business, GST registration, stock,
  start date, new or already running, "Coming from Tally?"). Ready-made accounts per business type.
  [#80](https://github.com/IrminFlow/total/pull/80)
- A simple layout: nine sidebar sections, a header with Search, the assistant and an "Accountant
  view" button; the owner switches the whole company in Settings, "How Total looks".
  [#77](https://github.com/IrminFlow/total/pull/77)
- Simple Home with plain figures for today, each with a "Why?", a "Needs attention" card and task
  buttons. [#83](https://github.com/IrminFlow/total/pull/83)
- "What you had on day one" for a business that was already running, with bill-by-bill customer and
  supplier openings. [#82](https://github.com/IrminFlow/total/pull/82)
- Plain pickers: "This is a: Customer, Supplier, Expense, ...", category tiles, a short new-product
  dialog, "Did you mean ...?" before a near-duplicate, phone and WhatsApp on parties.
  [#81](https://github.com/IrminFlow/total/pull/81)
- A save card with Undo (24 hours, only while nothing depends on the entry) and errors under the
  field that needs fixing. [#79](https://github.com/IrminFlow/total/pull/79)
- A translation layer, a plain-words glossary and a banned-word lint; only English was complete.
  [#75](https://github.com/IrminFlow/total/pull/75)

### Changed (both views)

- GST follows the registration, by date: only a regular registration charges GST; a composition
  business prints a "BILL OF SUPPLY" with the rule 5(1)(f) declaration; an unregistered business
  prints an "INVOICE" with no GST columns; GST screens are hidden for unregistered companies;
  returns and prints use the bill's own date and tax. [#76](https://github.com/IrminFlow/total/pull/76)
- Outstandings are shown as on today (or the period end if earlier). States are listed in GST code
  order. New items start with a blank GST rate. GST rates come from a dated table: 0, 5, 12, 18, 28
  (+3, 0.25) to 21 Sep 2025; 0, 5, 18 (+40, 28, 3, 1.5, 0.25) from 22 Sep 2025; 0, 5, 18 (+40, 3,
  1.5, 0.25) from 1 Feb 2026. Quarterly GST filers can choose quarterly in Company details.
- Enter in any picker selects the highlighted match and never creates; creating needs the down arrow
  or the mouse. [#81](https://github.com/IrminFlow/total/pull/81)
- Tally import no longer drops the opening balance of a ledger whose name already exists: an empty
  opening takes Tally's figure (audited), a different one is kept and warned about, and every clash
  is a warning. [#80](https://github.com/IrminFlow/total/pull/80)

### For developers

- Migrations 046 `undo_groups`, 047 `simple_category`, 048 phone and WhatsApp on parties, 049
  `opening_bills` (bill-wise openings; `services/openingBills.ts` is the one reader and writer).
- Test fix [#78](https://github.com/IrminFlow/total/pull/78).

### Upgrading

Back up first. Four database updates run on first open. There is no downgrade: restore the backup
you made before upgrading. Known limits and UNVERIFIED points (QRMP dates, GSTR-1 amendment
notifications, the 2025/2026 rate slabs read in secondary sources, the GSTR-2B format) are in the
[release notes](https://github.com/IrminFlow/total/releases/tag/v0.11.0).

## [0.10.0] - 2026-10-13

The optional AI assistant (Phase 5) and reporting and data work (Phase 6). The AI is off by default;
nothing is sent unless you accept the data notice and add your own OpenAI key. See
[docs/ai-and-privacy.md](docs/ai-and-privacy.md).

### Added

- AI core: provider layer, read and draft tools, agent loop, masking, Settings, AI.
  [#58](https://github.com/IrminFlow/total/pull/58)
- Docked chat panel (`Cmd+J`), "Explain this" on figures, Ask AI in the palette.
  [#66](https://github.com/IrminFlow/total/pull/66)
- Drafting entries from plain language (drafts open in the normal editor; the assistant saves
  nothing). [#69](https://github.com/IrminFlow/total/pull/69)
- Document capture: a bill photo or PDF becomes a purchase draft; statement categorisation.
  [#72](https://github.com/IrminFlow/total/pull/72)
- Assistants: month-end close checklist, GSTR-2B mismatches, anomalies, report from a question.
  [#71](https://github.com/IrminFlow/total/pull/71)
- Per-company AI memory (proposals only). [#70](https://github.com/IrminFlow/total/pull/70)
- MCP server (`npm run cli -- mcp`, stdio, source checkout only) and agent drafts; files dropped in
  the inbox folder now become drafts instead of posting. [#68](https://github.com/IrminFlow/total/pull/68)
- AI evaluation suite (100+ scored cases). [#73](https://github.com/IrminFlow/total/pull/73)
- Report builder, comparatives, 18 ratios, scheduled report packs, pinned reports.
  [#60](https://github.com/IrminFlow/total/pull/60)
- Excel export everywhere, whole-books export and import, import wizard with preview and undo, Busy
  and Zoho importers (both UNVERIFIED layouts), Tally orders and books-begin date.
  [#59](https://github.com/IrminFlow/total/pull/59)
- Bulk edit with preview and undo, attachments in backups, party notes and tasks.
  [#65](https://github.com/IrminFlow/total/pull/65)
- Group consolidation (AS 21 workings, explicit eliminations, inter-company differences never
  hidden). [#67](https://github.com/IrminFlow/total/pull/67)
- Docs: [#64](https://github.com/IrminFlow/total/pull/64), [#74](https://github.com/IrminFlow/total/pull/74).

### Upgrading

Ten database updates run on first open; in the upgrade test from 0.8.0 every report figure was
unchanged. Going back to 0.8.0 is not supported; restore a backup. Known limits (drafts add no
TDS/TCS, the MCP server needs a source checkout, consolidation is simplified for unrealised profit)
and UNVERIFIED items (default model names, GSTR-1 11th due date, QRMP, GSTR-2B field names, Busy and
Zoho layouts) are in the [release notes](https://github.com/IrminFlow/total/releases/tag/v0.10.0).

## [0.8.0] - 2026-10-08

Phase 4: banking, receivables, payables and cash.

### Added

- Banking: statement import (CSV/TXT, Excel, MT940, CAMT.053, pasted PDF text), learning match
  rules, bulk confirm with undo, cheque books and layouts, post-dated cheques, bulk NEFT/RTGS files.
  [#56](https://github.com/IrminFlow/total/pull/56)
- Receivables: statements, reminder letters, interest on overdue bills (posted as a debit note),
  credit holds with an audited owner override, follow-ups. [#54](https://github.com/IrminFlow/total/pull/54)
- Payables: payment planning, batch payment runs, MSME deadlines and indicative interest, s.43B(h)
  figure, Form 1 data. [#55](https://github.com/IrminFlow/total/pull/55)
- Cash and finance: cash-flow forecast, budgets by cost centre, loans and EMI schedules, forex
  revaluation and settlement. [#57](https://github.com/IrminFlow/total/pull/57)
- Gate and conventions: [#61](https://github.com/IrminFlow/total/pull/61); test fix
  [#53](https://github.com/IrminFlow/total/pull/53).

### Upgrading

Migrations 032 to 035 run on first open. Existing bank dates, cheque numbers and balances were
unchanged in the upgrade test from 0.7.0.

## [0.7.0] - 2026-10-08

Phases 2 and 3 together: manufacturing, stock, the trade cycle, pricing, tax and statutory work.

### Added

- Manufacture voucher with live profit, BOM versions, multi-level explosion, by-products and job
  work. [#37](https://github.com/IrminFlow/total/pull/37), [#40](https://github.com/IrminFlow/total/pull/40)
- One valuation pass for every stock figure (existing books unchanged, proven byte for byte); stock
  movements, stock journal, godown/batch/serial on lines, reorder, ageing, expiry, barcode labels.
  [#35](https://github.com/IrminFlow/total/pull/35), [#38](https://github.com/IrminFlow/total/pull/38)
- Sales and purchase cycle (Orders & challans, off by default): quotations, sales and purchase
  orders, delivery challans, goods receipt notes, returns, three-way match, GRNI/GDNI.
  [#41](https://github.com/IrminFlow/total/pull/41), [#43](https://github.com/IrminFlow/total/pull/43),
  [#45](https://github.com/IrminFlow/total/pull/45), [#48](https://github.com/IrminFlow/total/pull/48)
- Price lists, party-wise rates, discount schemes, tax-inclusive prices, counter billing with an
  80 mm receipt. [#50](https://github.com/IrminFlow/total/pull/50)
- TDS and TCS with effective-dated, cited rates; 26Q / 27EQ data, certificates and challans.
  [#36](https://github.com/IrminFlow/total/pull/36), [#39](https://github.com/IrminFlow/total/pull/39),
  [#44](https://github.com/IrminFlow/total/pull/44)
- GSTR-9 workings, ITC-04, fuzzy GSTR-2B matching, RCM self-invoices, ITC reversal workings.
  [#46](https://github.com/IrminFlow/total/pull/46)
- Fixed-asset register with depreciation. [#42](https://github.com/IrminFlow/total/pull/42)
- Payroll statutory: PF/EPS/EDLI, ESI, state professional tax, salary TDS, ECR.
  [#47](https://github.com/IrminFlow/total/pull/47)
- Audit trail for the MCA rule 3(1) edit log: hash-chained, append-only, retention that cannot be
  disabled. [#49](https://github.com/IrminFlow/total/pull/49)
- NIC client hardened against a fake sandbox (still never run against the real portal).
  [#52](https://github.com/IrminFlow/total/pull/52)
- Conventions: [#51](https://github.com/IrminFlow/total/pull/51).

### Changed

- Blocked credit is reported in GSTR-3B per Circular 170/02/2022 (4(A)(5) and 4(B)(1)); net ITC is
  unchanged.
- Alt+F8 / Alt+F9 open a delivery challan / goods receipt when Orders & challans is on; Ctrl+F8 /
  Ctrl+F9 are credit and debit note.

### Upgrading

Migrations 019 to 031 run on first open (the 0.7.0 release notes list them in two groups: 019 to 025 and 030, then 020, 022, 026 to 029 and 031). Manufacture vouchers saved before the new form keep
their saved costing and are not listed in the new Manufacture register. Every rate, threshold and
form is cited in the code; what could not be verified is listed in the app.

## [0.5.0] - 2026-10-07

Phase 1 of the revamp: correctness, one table everywhere, dashboard, printing, design system.

### Fixed

- **Income and expense ledgers open each financial year at zero** in statements, the trial balance
  and Masters; a stored opening counts only in the books' first year.
  [#21](https://github.com/IrminFlow/total/pull/21)
- **One definition of profit** across P&L, Year-End, balance sheet, cash flow, dashboard and CA pack;
  a closed year reports its real profit; closing journals are flagged and read-only (bin to reopen).
- **Editing a voucher no longer loses data**: invoices, manufacture entries and physical counts
  reopen in the form that created them. [#24](https://github.com/IrminFlow/total/pull/24)
- The ledger form keeps reverse-charge and ITC eligibility; NIC credentials are encrypted with the
  OS keychain and kept outside company files (backups taken before this release still hold them in
  plain text, so take a fresh backup). [#22](https://github.com/IrminFlow/total/pull/22)

### Added

- A shared table everywhere: sort, filters, grouping, saved views, keyboard navigation, export,
  smooth with 50,000 rows. [#23](https://github.com/IrminFlow/total/pull/23),
  [#26](https://github.com/IrminFlow/total/pull/26), [#27](https://github.com/IrminFlow/total/pull/27),
  [#28](https://github.com/IrminFlow/total/pull/28), [#30](https://github.com/IrminFlow/total/pull/30)
- Click a ledger's name to edit it, the rest of the row for its statement.
  [#29](https://github.com/IrminFlow/total/pull/29)
- Search with typed filters (`amt:>50000`, `date:apr`, `type:sales`, `gstin:` ...).
  [#25](https://github.com/IrminFlow/total/pull/25)
- A dashboard Gateway with reconciled figures and charts. [#31](https://github.com/IrminFlow/total/pull/31)
- Invoice templates: Classic, Compact, Modern. [#32](https://github.com/IrminFlow/total/pull/32)
- A design system with tokens, density, an Options drawer (F12) and an accessibility sweep.
  [#33](https://github.com/IrminFlow/total/pull/33)
- Masters shows ledgers under their groups [#20](https://github.com/IrminFlow/total/pull/20);
  collapsible sidebar, recurring vouchers removed [#19](https://github.com/IrminFlow/total/pull/19).
- Baseline and plan: [#12](https://github.com/IrminFlow/total/pull/12); gate
  [#34](https://github.com/IrminFlow/total/pull/34).

### Upgrading

Migration 018 runs on first open. If you closed a year on 0.4.0 the trial balance may show a small
permanent "Profit & Loss A/c (opening)" residual; the books balance and the migration's audit-log
entry explains it.
