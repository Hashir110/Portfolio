# ASAAN POS — POS & Inventory System for a Rice Wholesaler

> A point-of-sale and inventory system built for a local rice wholesale business. It handles weight-based billing, shop and warehouse stock, customer credit, dispatch gate passes and daily cash closing, works offline, and runs in English and Urdu.

**Live:** https://eman-traders.vercel.app/ · **Client:** Eman Traders (rice wholesale, Pakistan) · **Source:** private (client work) · **Role:** Solo developer (design, full-stack, offline sync, i18n)

---

## The problem

A rice wholesaler does not sell "one item at a time" like a retail shop. A typical day looks like this:

- Rice is sold **by the bag and by weight**, and bag sizes differ per product.
- Stock sits in **two places**: the shop and the warehouse (*gudam*). Goods move between them all day.
- Many customers buy on **credit (udhar)**, pay later in parts, or pay in advance. A bill is often part cash and part bank transfer.
- Goods leave the warehouse on a truck, so every dispatch needs a **gate pass** with vehicle and driver details.
- The owner needs to know, **every evening**, how much cash is in hand, what went to the bank, what is still owed, and what was spent.
- Internet is not reliable, and the staff do not all read English.

Paper registers and generic POS apps do not cover this. Generic apps assume one stock location, no gate passes, and no credit ledger.

## The solution

**ASAAN POS** is a web app (installable as a PWA) built around how a wholesale day actually runs:

1. Staff open the **POS screen** and bill a customer by bag or weight.
2. The bill is paid in **cash, bank, credit (udhar) or split** between them.
3. Stock is deducted from the right location automatically.
4. A **gate pass** is issued for the truck, and the receipt is generated.
5. In the evening, the owner runs **daily closing** and sees cash in hand, bank, credit and expenses for the day.

If the internet drops, billing keeps working. Sales, gate passes, expenses and day openings/closings are queued on the device and synced when the connection returns.

---

## Key features

- **Weight-based POS billing.** Products are sold by weight (bags with a set weight per bag, or manual weight) or by count. Each bill supports cash, bank account, credit, or a split of cash and bank, plus transport and extra charges.
- **Two stock locations.** Every product tracks **shop** stock and **gudam (warehouse)** stock, with transfers between them and a stock-movement history (purchase, sale, return, transfer).
- **Customer credit ledger (udhar).** Running balance per customer, payments received in cash or by bank, advances, and payouts of advance balances.
- **Gate passes.** Dispatch documents linked to a sale, with items, vehicle number, driver name and status (Issued, Dispatched, Cancelled). Passes can be printed, and can be issued offline.
- **Returns and refunds.** Return items against a bill, refund in cash or back to the bank account, and keep stock and ledgers correct.
- **Suppliers and purchases.** Supplier balances, purchase bills (with the destination location for each item), and payments to suppliers.
- **Banks and expenses.** Multiple bank accounts with deposits, withdrawals and balance history, plus an expense log.
- **Daily opening and closing.** One screen that totals invoices, sales, cash, bank, credit, incoming and outgoing stock value, expenses, opening balance and cash in hand.
- **Sales history.** Current month by default, with a from–to date range for older months.
- **Receipts and invoices.** Printable invoice sheet and a shareable receipt image.
- **Offline-first.** Service worker caches the app shell. Data is cached locally to save database reads, and writes are queued while offline (sales, gate passes, expenses, day openings, day closings).
- **English and Urdu.** Full translation with right-to-left layout for Urdu.
- **Installable.** PWA manifest, opens straight to the POS screen.
- **Licensing control.** Each shop has an optional license-expiry date. An expired shop is sent to a "license expired" page. A password-protected admin area manages this.

---

## How it handles the hard parts

### Stock across shop and warehouse
Selling deducts from the **shop first, then the warehouse**. A shortfall is allowed to go negative on the shop side instead of blocking the sale, because in practice the sale has already happened at the counter. When stock is added later, a negative shop balance is automatically covered from the warehouse. These rules live in small pure functions (`deductStock`, `addStock`) so they are easy to test and reason about.

### Splitting one payment across several customers
When a customer pays an amount that settles several bills or parties, part in cash and part by bank, a pure `allocateSplit` function distributes the cash portion first and the remainder to the bank, rounded to two decimals. Helpers check that the split is balanced and compute what is left after each partial save, so the form never loses track of what is still unpaid.

### Offline without losing data
Writes made offline go into typed local queues and are marked as offline/pending, then synced later. When offline, cached data is always returned, even if it is older than the cache lifetime. When online, cached data is used for up to an hour to cut down on database reads and cost.

### Keeping money consistent
Editing or deleting a bill, recording a return, or issuing a refund can touch the bank balance, the customer ledger and the day's closing at once. The commit history shows repeated work to keep these three consistent (for example bank refunds on returns, crediting a bank overpayment on a split sale as customer advance, and bill edits that stay consistent with day closing).

### Admin access
The admin password is checked **on the server** in an API route, using a constant-time comparison and a short delay on failure, so it is never shipped to the browser.

---

## Architecture

| Part | What it does |
| --- | --- |
| **Next.js app (App Router)** | Dashboard pages for POS, inventory, sales, returns, credit ledger, gate passes, suppliers, banks, expenses, daily closing, settings and admin. |
| **Firebase (Auth + Firestore)** | Sign-in and data storage. Every record carries an `ownerId` so each shop only works with its own data. |
| **Zustand stores** | Language and app state. |
| **Service worker + local cache** | Offline app shell, cached reads, and queued writes. |
| **i18n layer** | Typed message files per module (POS, inventory, sales, credit, closing, and so on) in English and Urdu. |

---

## Tech stack

| Area | Technology |
| --- | --- |
| Web app | Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 3 |
| State | Zustand |
| Backend / data | Firebase Authentication, Cloud Firestore |
| Offline / PWA | Custom service worker, localStorage cache and queues, web app manifest |
| Documents | `html-to-image` for receipt images, print-ready invoice sheet |
| UI | lucide-react icons, react-toastify |
| Deployment | Vercel |

**Size:** about 23,000 lines of TypeScript/TSX across roughly 90 commits, still actively maintained (latest work on sales history and bank/ledger consistency).

---

## Outcome

- A working system used by a real rice wholesale business, replacing paper registers for billing, credit and daily cash closing.
- Billing continues during internet outages and syncs automatically afterwards.
- Staff can work in Urdu or English.
- Built and maintained solo, from design through deployment and ongoing fixes based on the client's daily use.

> Note: no usage numbers (daily bills, revenue, users) are stated here because they are not recorded in the project. Add them if the client agrees to share them.

---

## Portfolio blurb (short version)

> **ASAAN POS** is a point-of-sale and inventory system I built for a local rice wholesaler, Eman Traders. It handles what generic POS apps do not: weight-based billing, separate shop and warehouse stock, a customer credit (udhar) ledger, dispatch gate passes and daily cash closing. It keeps working offline by queueing sales and syncing later, and runs in English and Urdu with right-to-left layout. Built with Next.js, React, TypeScript, Firebase and Zustand, as an installable PWA.

### Resume-style bullets

- Built a full-stack POS and inventory PWA for a rice wholesale business (Next.js 16, React 19, TypeScript, Firebase), covering weight-based billing, credit ledger, gate passes and daily cash closing.
- Designed offline-first sync with typed local queues for sales, gate passes, expenses and day closings, and a cached-read layer that cut database reads while online.
- Modelled two stock locations (shop and warehouse) with pure, testable allocation functions for stock deduction and split cash/bank payments.
- Shipped a bilingual English/Urdu interface with right-to-left layout, installable on staff devices.
- Maintained the system after launch (90+ commits), fixing bank, ledger and closing consistency issues found in daily use.
