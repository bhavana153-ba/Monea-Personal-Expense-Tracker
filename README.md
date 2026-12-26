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

## Tech stack
- React + TypeScript
- Vite
- Recharts
- Lucide React
- CSS

## Run locally
1. Install Node.js (LTS).
2. Open this folder in VS Code.
3. Open the terminal and run:

```bash
npm install
npm run dev
```

4. Open the local URL shown in the terminal (usually http://localhost:5173).

## Build
```bash
npm run build
```

## Notes
This is a front-end portfolio project. Transactions are stored in the current browser using localStorage; they are not synced to an online account or database. The initial dashboard includes sample transactions to demonstrate the interface. You can delete them and add your own.


## Demo notes
The account, help, notifications and settings controls open local demo panels. There is no real authentication, email notification service, or cloud account backend.
