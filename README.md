# Zorvyn Frontend

Zorvyn is a finance dashboard built with React, Redux Toolkit, Chart.js, Tailwind CSS, and Vite. It helps track balances, recent transactions, category breakdowns, and monthly comparisons in a clean dashboard-style UI.

## Features

- Dashboard with summary cards for net balance, income, and expense
- Time-based visualization for recent income and expense trends
- Category breakdown and monthly comparison charts
- Transactions page with add, edit, delete, filter, and sort actions
- Role toggle for `User` and `Admin`
- Light and dark theme toggle
- LocalStorage persistence for transactions, theme, and role
- Docs page describing the app structure and usage

## Routes

- `/` — Dashboard
- `/insights` — Insights and chart views
- `/transactions` — Transaction management
- `/docs` — Project documentation page

## Tech Stack

- React
- Redux Toolkit
- React Router
- Chart.js
- React Chartjs 2
- Tailwind CSS
- Vite
- React Toastify

## Getting Started

From the `frontend` folder:

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```

## Persistence

The app stores the following in `localStorage`:

- `transactions`
- `theme`
- `role`

Default seeded data is used only when no saved data exists yet.

## Project Structure

```text
frontend/
  src/
    components/
      charts/
    pages/
    redux/
    constants/
    icons/
```

## How The Project Is Structured

The app is organized by responsibility so UI, state, and shared configuration stay easy to maintain.

### `frontend/src/pages`

This folder contains route-level pages:

- `Home.jsx` for the main dashboard
- `Insights.jsx` for chart-focused analysis
- `Transactions.jsx` for transaction management
- `Docs.jsx` for in-app documentation

### `frontend/src/components`

This folder contains reusable UI pieces used across pages:

- `Navbar.jsx` for navigation, role toggle, and theme toggle
- `SummaryCard.jsx` for the dashboard metric cards
- `TransactionFormCard.jsx` for add/edit transaction forms

### `frontend/src/components/charts`

This folder keeps chart-specific components separated from general UI:

- `TimeBasedVisualization.jsx`
- `CategoryBreakdown.jsx`
- `MonthlyComparison.jsx`

This makes chart logic easier to isolate and update without affecting page layout code.

### `frontend/src/redux`

This folder manages application state:

- `appSlice.js` stores the main app state and reducers
- `store.js` configures the Redux store
- `selectors.js` contains derived state helpers
- `localStorage.js` handles persistence across reloads

Redux is used so transactions, theme, and role stay consistent across pages.

### `frontend/src/constants`

This folder stores reusable static configuration such as category definitions and category helpers.

It helps keep form logic and reducer validation in sync.

### `frontend/src/icons`

This folder stores project icon assets used in branding such as the navbar logo and favicon.

## State Flow

The app follows a simple flow:

1. Pages render components.
2. Components read data from Redux selectors.
3. User actions dispatch Redux reducers.
4. Updated Redux state is saved to `localStorage`.
5. On refresh, saved state is loaded back into the app.

This keeps the UI predictable and avoids duplicating state logic inside individual components.

## Notes

- The browser tab title is set to `zorvyn - aniket`
- The favicon uses `zorvynIcon1.jpg`
- Navbar branding also uses the provided icon assets
