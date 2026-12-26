
# Monea — Personal Expense Tracker

A polished, responsive personal finance dashboard built with React, TypeScript and Vite.

## Features

- Add income and expense transactions
- Search and delete transactions
- Live totals for balance, income and expenses
- Cash-flow chart and spending snapshot
- Export transaction records as CSV
- Browser localStorage persistence
- Responsive layout for desktop, tablet and mobile
- Settings panel to update display name
- Help and notification demo panels

## Tech Stack

- React
- TypeScript
- Vite
- Recharts
- Lucide React
- HTML
- CSS

## Run Locally

1. Install Node.js (LTS).
2. Open this project folder in VS Code.
3. Open the terminal and run:

```bash
npm install
npm run dev
```

4. Open the local URL shown in the terminal (usually http://localhost:5173).

## Build

To create a production build, run:

```bash
npm run build
```

## Project Information

Monea is a front-end personal finance project developed to help users track their income and expenses through a simple and attractive dashboard.

Transactions are stored in the browser using localStorage. They are not synced to an online account or database.

The initial dashboard includes sample transactions to demonstrate the interface. Users can delete them and add their own.

## Demo Notes

The account, help, notifications and settings controls open local demo panels. There is no real authentication, email notification service, or cloud account backend.
