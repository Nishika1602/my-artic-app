# Art Institute — Artworks Listing (Vite + TypeScript)

## Overview

This project displays artworks from the Art Institute of Chicago API using a PrimeReact DataTable with server-side pagination, checkbox selection, and a custom selection panel. Selection persists across pages while avoiding caching full datasets.

## Features

* Built with **Vite + React + TypeScript**
* UI: **PrimeReact DataTable** with `dataKey="id"`
* Fields displayed: `title`, `place_of_origin`, `artist_display`, `inscriptions`, `date_start`, `date_end`
* **Server-side pagination**: calls API on every page change
* **Checkbox selection** with a custom Selection Panel — selections persist across pages
* Minimal memory use: only stores selected row ids + minimal metadata (no full-page caching)
* Responsive layout and dark-theme styling inspired by provided Figma

## How to run locally

1. Clone the repo:

   ```bash
   git clone <your-repo-url>
   cd my-artic-app
   ```
2. Install dependencies:

   ```bash
   npm install
   ```
3. Start dev server:

   ```bash
   npm run dev
   ```
4. Open in browser:

   ```
   http://localhost:5173
   ```

## How to test assignment checks

1. **Initial fetch**: On load, page 1 should fetch data from the API. Confirm using browser DevTools → Network.
2. **Pagination**: Click next/previous. Each change must trigger a network request to the API for that `page`.
3. **Selection persistence**:

   * Select rows on page 1.
   * Go to page 2, select rows.
   * Return to page 1: the earlier selections must still be checked.
4. **No full dataset stored**: Inspect app code — there is no array that accumulates all page rows. Only `selectedMap` stores selected IDs and titles.
5. **Selection Panel**: Shows selected items across pages and supports Deselect and Clear All.

## Deployment

Build the app:

```bash
npm run build
```

Deploy the `dist` folder to Netlify or Cloudflare Pages (guide below).

## Notes and implementation details

* `src/api.ts` uses `import type { ArtWork } from './types'` for type-only imports.
* `fetchArtworks(page, limit)` returns `{ artworks, total }` and the app uses `total` to render paginator.
* The app stores only minimal selection metadata in `selectedMap` to avoid memory issues.

## Troubleshooting

* If you see empty table: check DevTools Network for API response and console for errors.
* If selection doesn't persist: ensure `dataKey="id"` and that each item has a numeric `id`.

---

Replace `<your-repo-url>` with your GitHub repository URL before pushing.

If you want, I can now (choose one):

* show the exact `git` commands to add and push this README into your repo,
* or guide you to deploy to Netlify step-by-step.
