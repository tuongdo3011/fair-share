# 💸 Fair Share — "Who owes who?"

**Group expense splitter & trip ledger — automatically figures out who should pay whom, with the minimum number of transactions.**

No more group trips ending in a calculator argument over who owes what. Log an expense, pick how it's split — the app does the rest.

**🔗 Live demo: [fairshare-project.netlify.app](https://fairshare-project.netlify.app)**

[![Live Demo](https://img.shields.io/badge/Live_Demo-fairshare--project.netlify.app-00C7B7?logo=netlify&logoColor=white)](https://fairshare-project.netlify.app)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite&logoColor=white)](https://vite.dev)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-4-06B6D4?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![React Router](https://img.shields.io/badge/React_Router-7-CA4245?logo=reactrouter&logoColor=white)](https://reactrouter.com)
[![Zod](https://img.shields.io/badge/Zod-4-3E67B1?logo=zod&logoColor=white)](https://zod.dev)
[![Vitest](https://img.shields.io/badge/Vitest-4-6E9F18?logo=vitest&logoColor=white)](https://vitest.dev)
[![License](https://img.shields.io/badge/license-MIT-blue)](#)

---

## 📸 Screenshots

| Trip list | Trip detail — expenses |
|---|---|
| ![Trip list](./docs/assets/home-with-trip.png) | ![Expense list](./docs/assets/expense-list.png) |

| Add expense — live split preview | Settle-up — minimal transactions |
|---|---|
| ![Add expense form](./docs/assets/expense-form.png) | ![Settle-up view](./docs/assets/settle-up.png) |

| Spending by category |
|---|
| ![Category donut chart](./docs/assets/stats.png) |

---

## ✨ Key Features

- **Trip & member management** — create multiple trips, add/remove members (guarded: can't remove a member already referenced in an expense, and a trip always keeps at least 2 members).
- **3 flexible split types** — equal split, exact amount per person, or percentage-based, with real-time validation ensuring the parts always reconcile exactly to the total — including correct integer VND rounding (remainder cents are never lost or duplicated).
- **Optimal settle-up algorithm** — nets everyone's balance and produces the minimal set of transactions via a greedy max-debtor/max-creditor match, instead of everyone cross-checking N-to-N.
- **Filtering & stats** — filter expenses by member/category, and a hand-rolled SVG donut chart (no charting library) visualizing spend by category.
- **One-tap copy** — copy the settle-up result as plain text, ready to paste into a group chat.
- **No backend required** — all data lives in `localStorage`, with a "Load demo data" button so anyone can see the app fully populated without typing a thing.
- **Solid UX/a11y basics** — loading/error/empty states everywhere, a global `ErrorBoundary`, Zod-validated forms, and a mobile-first responsive layout.

## 🛠️ Tech Stack

| Category | Technology |
|---|---|
| **Core** | React 19, Vite, JavaScript (ES2022+) |
| **Styling** | Tailwind CSS v4 |
| **Routing** | React Router v7 |
| **Forms & Validation** | React Hook Form + Zod |
| **Icons** | lucide-react |
| **Testing** | Vitest (unit tests for the split & settle-up algorithms) |
| **Linting** | ESLint (react-hooks, react-refresh) |
| **Persistence** | `localStorage` (no backend/API needed) |

## 🏗️ Architecture / Folder Structure

The codebase is split into three clean layers: **pure logic** (`utils/`, `lib/`) → **state management** (`reducers/`, `context/`, `hooks/`) → **UI** (`components/`, `pages/`). The money-math (`settleUp.js`, `splits.js`) is fully isolated from React, making it trivial to unit test in isolation.

```
src/
├── components/          # Components grouped by domain (trips, members, expenses, settle, charts)
│   ├── expenses/         # Add/edit expense form (RHF + Zod), list, filters
│   ├── settle/            # Balance summary & settle-up transaction list
│   ├── charts/            # Category spend donut chart (pure SVG)
│   └── ErrorBoundary.jsx
├── pages/                # HomePage (trip list), TripPage (trip detail, 3 tabs)
├── hooks/                # useTrips, useTrip — encapsulate logic away from UI
├── context/              # TripsContext — global state + localStorage sync
├── reducers/             # tripsReducer — every CRUD action for trips/members/expenses
├── utils/                # Pure logic: settleUp.js, splits.js, tripSelectors.js (+ *.test.js)
├── schemas/              # Zod schemas for form validation
├── lib/                  # money.js, date.js, id.js, storage.js — shared utilities
└── data/                 # categories.js, seedTrip.js — static & demo data
```

## 🚀 Installation & Setup

**Requirements:** Node.js ≥ 18

```bash
# 1. Clone the repository
git clone https://github.com/tuongdo3011/fair-share.git
cd fair-share

# 2. Install dependencies
npm install

# 3. Run the dev server
npm run dev
# → open http://localhost:5173
```

### Other commands

```bash
npm run build     # production build into dist/
npm run preview   # preview the production build locally
npm test          # run unit tests (split & settle-up logic lives in src/utils)
npm run lint      # run ESLint
```

> 💡 No `.env` or backend setup needed — the app runs entirely client-side, with data persisted in the browser's `localStorage`. Open the app and click **"Load demo data"** to instantly see a fully populated trip.

---

<p align="center">Made with ☕ as a frontend portfolio project.</p>
