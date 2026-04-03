# Finoscale Frontend Assignment

Frontend assignment built with **React + Vite**.

## Features
- Replicates the provided **Assets** financial statement screen in a tabular layout
- Uses the exact JSON data shared in the assignment mail for years **31 MAR 2019** to **31 MAR 2024**
- Includes **Add Latest Year Financials** button
- Opens a modal form to add a new year such as **31 MAR 2025**
- Dynamically inserts the new financial year as a new table column
- Automatically calculates section totals:
  - Total Net Fixed Assets
  - Capital Work In Progress
  - Total Other Non Current Assets
  - Total Current Assets
  - Total Assets

## Tech Stack
- React
- Vite
- Plain CSS

## Setup Instructions
```bash
npm install
npm run dev
```

For production build:
```bash
npm run build
```

## Assumptions
- Only the **Assets** section from the screenshot is implemented, as requested.
- Styling is kept visually similar to the screenshot, but not pixel-perfect.
- Data is managed in memory only; no backend or database is used.
- For newly added years, derived subtotal rows are auto-calculated from the entered asset fields.
- Liability/equity values are kept as `0` for newly created manual entries because the assignment is focused on the Assets view.
