# Pocket

A clean, responsive personal budgeting dashboard. Black and white, with restrained sage, lilac and peach accents. This initial draft is dependency-free, built with HTML, CSS and native JavaScript modules.

## Run locally

Requires Node.js 20 or later. No installation or build step required.

```sh
npm run dev
```

Open http://localhost:4173. Set `PORT` to change the port.

```sh
npm test
npm run check
```

## Features

- Monthly dashboard with income, protected essentials, savings, flexible spending and unassigned funds.
- Editable income sources and paydays, spending categories, essential flags and per-category account assignment.
- Monthly, weekly and annual subscriptions, monthly reserves, renewal dates, essential flags and pause/resume.
- Account funding plans, manual opening balances, allocation breakdowns and recorded funding transfers.
- Savings targets, opening savings, monthly allocations, contribution history and progress.
- Transaction entry, edit/delete, search, category filters, overspending alerts and CSV export.
- Suggestions calculated from the entered budget, including flexible subscription reviews and emergency-fund coverage.
- Month navigation and copying the most recent earlier plan into an empty month.
- Browser-local persistence, JSON backup/import with replacement confirmation, currency display preferences and blank-start/sample-data reset.
- Responsive mobile navigation, native accessible dialogs, keyboard focus indicators, reduced-motion support and skip navigation.

## How the figures work

**Available to assign = income − category budgets − active subscription reserves − planned savings.** Category spending consumes its category budget; it is not subtracted from available-to-assign a second time.

**Required account funding = assigned categories + assigned subscription reserves + assigned savings allocations.** The amount to send deducts the available opening balance and manually recorded funding transfers, with a floor of zero. Transfers are funding records, not expenses, and do not move money or automatically count as goal contributions. The same account can hold income, but income only becomes assigned when it is budgeted.

Annual subscriptions reserve payment ÷ 12 each month; weekly ones reserve payment × 52 ÷ 12. Each reserve is rounded to two decimal places. An annual reserve is a steady-state planning amount, not a guarantee that a near-term renewal is fully funded. Check the next renewal date and adjust the available account balance or plan as needed.

Monthly income, categories, transactions, transfers and contributions are isolated by month. Subscription settings, account opening balances, goal settings and currency are shared across months in this draft. Changing these shared settings recalculates previous monthly views. Copying a plan copies income and categories only.

Savings progress adds the goal's opening savings to actual recorded contributions across all months. Planned allocations never increase saved balances automatically. Subscriptions and savings contributions are tracked separately from category expenses; do not duplicate them as category transactions.

## Privacy and draft boundaries

Data stays in localStorage in this browser/device. There is no authentication, database, bank connection, automatic payment, external subscription cancellation, cloud sync or guaranteed backup. The sample workspace is labelled, entirely fictional and editable. JSON backups contain the user's full entered budget; keep them private. CSV exports contain transactions for the selected month. Imported backup files replace current data only after confirmation. Currency changes relabel existing amounts; they do not convert exchange rates.

For a future production version: add authenticated per-user storage, immutable monthly snapshots, per-month opening balances, stronger import schemas, recurring payment exceptions, liability/debt tracking, cross-device sync, and optional consent-based bank integrations. Add a migration path from the version-1 browser backup format.

## Files

- `dist/index.html` — application shell and dialog.
- `dist/styles.css` — responsive design system.
- `dist/app.js` — views, forms, local data and interactions.
- `dist/budget.js` — isolated budgeting calculations.
- `tests/budget.test.mjs` — financial calculation tests.
- `scripts/serve.mjs` — local static preview server.

Serve the `dist` folder on any static host. The `.openai/hosting.json` file connects the optional private Sites preview. This folder is ready to move into a GitHub repository; remove that hosting identity if creating an unrelated deployment.

## Vercel deployment

Import `danieldhesiii/Budgets` and use `main` as the production branch. Leave **Root Directory** at the repository root (blank / `.`). The tracked `vercel.json` selects the **Other** framework preset, skips the build step, and serves the already tracked `dist/` folder.

Do not set Root Directory to `dist`: the output directory is relative to the repository root. Navigation uses URL fragments, so no SPA rewrite is required. After changing deployment settings, redeploy the latest commit on `main`.
