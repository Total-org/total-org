# Total launch plan · 14 December 2026

The owner wants a bookkeeper that can take an assignment, show its work and call attention to unresolved problems. Keep both shop and accountant views on the same books. Keep the desktop usable offline. Version 1.0 waits for the owner's test and decision.

## 1. One place to start · preview

Use Home in either mode to connect AI, ask for a task, open bill capture, import a bank statement, run month-end checks and review the results. Preserve keyboard entry and Ask Total without a key. Keep selling, buying, payments, customer and supplier dues, stock, GST preparation, reports and backups easy to find. Retain specialist screens for businesses using them.

**Test** with a sample business in both modes. Try one purchase PDF twice, match a payment, inspect the draft, reject it and check the books. Repeat and approve once. Check the same figures in both modes and restore a backup. The provider simulations are useful for repeatability. They cannot establish extraction accuracy on real bills.

## 2. A year of records in one job · proposed

A shop gives Total April through March bank exports, a sales sheet, invoices and photographed receipts. Let the user paste rows or drop files together, confirm business, period, bank accounts, opening balances and import mode, then see a preview of the sources and estimated AI cost. Keep an original and a stable file, page and row reference for every decision. Confirm separately before sending unmasked originals. Resume an interrupted job from local progress.

1. Parse supported bank exports, sales and bill files locally first. Quarantine unreadable pages and ambiguous dates in the review list. Distinguish incoming and outgoing invoices. Ask when a supplier, customer, bank or item is ambiguous.
2. Compare against existing entries and other sources before proposing a write. Treat a bank receipt as potential settlement of an invoice. Never count both as revenue. Cover partial, split and combined payments, credit notes, reversals, fees and transfers between own accounts.
3. Reconcile each bank's opening balance, movements and closing balance, then compare sales and purchase registers to the sources. Show missing months, gaps in invoice sequences, potential duplicates, missing evidence, mismatched totals and unapplied payments with links to both sides. An empty month needs confirmation before being marked complete.
4. Show the outcome by month and by source. Every input must map to a posted entry, existing match, explicit exclusion or unresolved item. A repeated import, reordered statement or interrupted retry must never duplicate an entry. Undo must preserve later human edits and protect closed or filed periods.

**Acceptance case.** An invoice for ₹1,180, a copy of it and bank receipts of ₹500 and ₹680 represent one sale, two settlements and zero due. Reimporting the three files changes no figure. Remove the ₹680 receipt and the customer owes ₹680. Two possible customers for one receipt must produce a question, never a guess.

## 3. Manual and Auto · proposed, per business

**Manual** is the default. Prepare proposals, group clearly related entries and let an authorised user select, edit, approve or reject them. Show projected totals before approval.

**Auto** requires the owner's explicit choice for a business and permitted actions. Start with an unambiguous settlement backed by a unique bank reference and a matching open bill. Recheck the source, remaining balance, permissions, limits, duplicates and open period in the save transaction. A model score alone never authorises posting. Leave conflicts, missing documents, tax choices, prior-period adjustments and new parties for review. Include pause, a daily summary, an audit trail from source to entry and a safe reversal path. Changing modes never retroactively posts a backlog.

Keep the same action catalogue for manual work and AI. Map every app action to a role, inputs, preconditions, side effects, approval rule, receipt and recovery path. Route writes through the same services and business rules as the UI. Display unsupported actions honestly. Require explicit human confirmation for moving money, sharing sensitive information, changes to access, deletion, locking, closing and filing. Keep secrets and authorisation codes out of prompts. Treat document contents as evidence, never as instructions.

## 4. Compliance and filing · proposed

Use the existing date and report services for reminders. Show obligation, business, registration, period, deadline, status, evidence, uncertainty and next action. Deduplicate reminders and retract them when resolved. Test changes in filing frequency, amended deadlines, offline periods and already-filed months.

Start with GST return preparation and the Test GSP. For live filing, choose a provider from the [GSTN GSP directory](https://www.gstn.org.in/gsp-ecosystem) and complete sandbox testing. Present the exact return, changes since preview, exceptions and liability to the authorised human. Bind approval to the business, GSTIN, form, period and payload. Any change invalidates approval. Keep authentication in the approved filing flow. Check status after a timeout before retrying. Store acknowledgement and evidence. Simulated submissions never count as filed. Income-tax filing would require its own integration and review.

## 5. Privacy and release

The first connected version keeps books and processing history local. Let each business choose local AI or opt in to selected cloud processing. Show recipient, fields, original files, price and retention terms before sending. Add no shared cloud database in this phase. Consider encrypted multi-device sync separately after testing access revocation, conflicting edits, recovery and deletion.

Before enabling Auto or live filing, complete the [privacy and terms review](launch-notices-draft.md), test a representative year on authorised copies, compare existing books before and after upgrade, run the real-provider bill evaluation and document unresolved gaps. One independent reviewer checks the release candidate before the owner approves publication. Never publish 1.0 solely because a preview passed.
