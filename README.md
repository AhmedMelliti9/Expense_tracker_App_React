# Expense Tracker

A simple expense tracking app built with React 19 and Tailwind CSS 4.

## Features

- Add income and expense transactions with descriptions
- See your running balance, total income, and total expense
- Delete transactions from the history list
- Color-coded UI (green for income, red for expenses)
- Responsive design

## Tech Stack

- **React 19** — UI framework
- **Vite 8** — build tool and dev server
- **Tailwind CSS 4** — utility-first styling

## Project Structure

```
src/
├── App.jsx                  # Root component — owns transaction state
├── main.jsx                 # Entry point — mounts the app
├── index.css                # Tailwind import
└── components/
    ├── Balance.jsx          # Displays balance, income, expense totals
    ├── TransactionForm.jsx  # Form to add a new transaction
    └── TransactionList.jsx  # Transaction history with delete
```

## Data Flow

```
App (transactions state)
 ├── computes income/expense/balance from the array
 ├── passes values to Balance
 ├── passes onAdd callback to TransactionForm
 └── passes transactions + onDelete to TransactionList
```

### State

A single `transactions` array lives in `App`. Each transaction is an object:

```js
{
  id: 1748736000000,       // Date.now() — used as unique key
  description: "Groceries", // string
  amount: 45.50,           // number (always positive)
  type: "expense"          // "income" | "expense"
}
```

### Computed Values

Income, expense, and balance are derived from the array using `useMemo`:

```js
income  = sum of all transactions where type === "income"
expense = sum of all transactions where type === "expense"
balance = income - expense
```

No duplicate or stale state — the UI always reflects the actual transactions.

## Components

### `App`

- Holds the `transactions` state
- Provides `addTransaction` and `deleteTransaction` as callbacks
- Computes `income`, `expense`, and `balance` via `useMemo`
- Renders `Balance`, `TransactionForm`, and `TransactionList`

### `Balance`

- **Props:** `income`, `expense`, `balance`
- Pure display component
- Shows the balance (green if >= 0, red if negative)
- Shows income and expense totals side by side

### `TransactionForm`

- **Props:** `onAdd`
- Owns local state for `description`, `amount`, and `type` (income/expense)
- On submit: validates inputs, calls `onAdd`, clears the form
- Visual pill buttons for selecting income vs expense
- Controlled inputs with Tailwind styling

### `TransactionList`

- **Props:** `transactions`, `onDelete`
- Shows an empty state message when there are no transactions
- Renders each transaction with a colored indicator bar
- Delete button appears on hover (trash icon)
- Shows transaction count in the header

## Getting Started

```bash
# Install dependencies
npm install

# Start the dev server
npm run dev

# Build for production
npm run build

# Preview the production build
npm run preview
```
