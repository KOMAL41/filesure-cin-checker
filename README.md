# FileSure — CIN & LLPIN Format Checker

A modern, responsive web application for bulk-validating Indian **Corporate Identity Numbers (CINs)** and **Limited Liability Partnership Identification Numbers (LLPINs)**, decoding embedded corporate metadata, and exporting structured results.

> **Important Compliance Note:** This tool performs **client-side format & semantic validation** only. A valid format does **not** confirm that a company or LLP exists, is active, or is registered with the Ministry of Corporate Affairs (MCA). All results explicitly display MCA Verification as `Not Checked` until an official MCA registry lookup is connected.

---

## Features

- **Bulk Multi-Line Input:** Paste hundreds or thousands of CINs and LLPINs (one per line) into a clean textarea.
- **Smart Normalization:** Automatically trims leading/trailing spaces, strips invisible Unicode whitespace, uppercases letters, and skips blank lines while preserving original line numbers.
- **Intent-Based Identifier Detection:** Distinguishes CINs, LLPINs, and unrecognized inputs without misclassifying a 20-character CIN typo as an LLPIN.
- **6-Part CIN Validation & Decoding:**
  1. Listing Status (`L` = Listed, `U` = Unlisted)
  2. 5-digit Industry / NIC Code (with 2-digit NIC division labels)
  3. 2-letter State / RoC Code (including historical codes `OR` and `UA`)
  4. 4-digit Incorporation Year (`1850`–current year)
  5. 3-letter Company Classification (`PLC`, `PTC`, `OPC`, `GOI`, `SGC`, `FTC`, `ULC`, with `uncertain` status for unrecognized codes)
  6. 6-digit RoC Registration Number (`000000` rejected)
- **LLPIN Validation:** Supports both `AAA-1234` and `AAA1234`, normalizes to canonical `AAA-1234`, and rejects misplaced hyphens, invalid separators, spaces, and `0000` suffixes.
- **Duplicate Detection:** Flags normalized duplicates (e.g., `aaa1234` and `AAA-1234`) with the original line number.
- **Dashboard & Filtering:** Summary cards (Total, Valid CINs, Valid LLPINs, Invalid Identifiers), real-time search, Type & Status filters, and pagination (50 rows/page).
- **CSV Export:** One-click export of filtered results to `filesure-cin-llpin-results.csv`.
- **Light & Dark Mode:** Persistent theme toggle in the header saved to `localStorage`.
- **Responsive Design:** Clean SaaS layout optimized for mobile, tablet, and desktop viewports.

---

## Tech Stack

- **Framework:** React 19 + TypeScript
- **Build Tool:** Vite 6
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React
- **Testing:** Vitest + React Testing Library + jsdom

---

## Screenshots

> Add your captured browser screenshots to `docs/screenshots/` using the filenames below:

- **Light Mode (Desktop):** `docs/screenshots/light-mode-desktop.png`
- **Dark Mode (Desktop):** `docs/screenshots/dark-mode-desktop.png`
- **Mobile View:** `docs/screenshots/mobile-view.png`

---

## Running Locally

### Prerequisites
- **Node.js** 18+ (tested with Node v24.14.1)
- **npm** 9+

### Setup Steps
```bash
# 1. Clone the repository
git clone <your-repo-url>
cd filesure-cin-checker

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open the local URL shown in your terminal (typically `http://localhost:5173`).

### Available Scripts
| Command | Description |
| :--- | :--- |
| `npm run dev` | Starts the Vite development server |
| `npm test` | Runs all 26 unit and integration tests with Vitest |
| `npx tsc --noEmit` | Runs strict TypeScript type-checking |
| `npm run build` | Builds the production bundle into `dist/` |
| `npm run preview` | Previews the production build locally |

---

## Deploying to Vercel

This project includes a pre-configured `vercel.json` for zero-config static deployment:

1. Push this repository to **GitHub**.
2. Go to [vercel.com/new](https://vercel.com/new) and import your GitHub repository.
3. Keep the default settings (`Framework Preset: Vite`, `Build Command: npm run build`, `Output Directory: dist`).
4. Ensure **Vercel Authentication / Password Protection** is disabled in Project Settings → Deployment Protection so the site is publicly accessible without login.
5. Click **Deploy**.

---

## Project Structure

```text
├── ai-chats/               # AI conversation history for submission
├── docs/screenshots/       # Application screenshots
├── src/
│   ├── components/         # Header, InputPanel, SummaryCards, ResultsToolbar, ResultsTable, Footer
│   ├── data/               # State, listing, company type, and NIC division mappings
│   ├── hooks/              # useTheme hook (light/dark persistence)
│   ├── test/               # Unit & integration test suites (26 tests)
│   ├── types/              # TypeScript interfaces & status types
│   └── utils/              # inputParser, identifierDetector, cinValidator, llpinValidator, validateBatch
├── vercel.json             # Vercel SPA & build configuration
└── vite.config.ts          # Vite, Tailwind CSS, and Vitest configuration
```
