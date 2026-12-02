# Prompt notes

## Request

Build a Next.js shoe page with Tailwind CSS from my zero phone page plan in this folder and nike_pegasus_size_stock.json.

Rules:
- Fit a 375-pixel phone screen with no pinching and no sideways scrolling.
- Use the first-screen order from my page plan.
- Show price $140 and colorway Black/White-Volt once, above the sizes.
- Show all 26 sizes in display_order as a grid of large tap buttons, labelled with size_label, like M 9 / W 10.5.
- Grey out the sold-out sizes M 3.5, M 10, M 15.5 and M 16, and make them not tappable.
- Add a small "Only a few left" note on every size whose stock_status is low_stock.
- Put the photo in a fixed-size box so the sizes never jump while it loads.

Hand back a working Next.js page with Tailwind CSS that I can run locally and open at phone size. Also save this request in a file called PROMPT_NOTES.md.

## How it was built (and where it differs from the page plan)

- Data file: the stock list was saved as `Pegasus 43 size and stock list.json`; it was renamed
  to `nike_pegasus_size_stock.json` to match the request. It holds the 26 Pegasus 43 sizes.
- Order follows `zero phone page plan.md`: photo (375 × 300 fixed box), name / colorway / price,
  size grid, tech copy, reviews.
- Size buttons: the plan called for 44 × 44 px buttons in 6 columns showing only the men's number.
  This request asks for full `size_label` text, which does not fit in 44 px, so the grid is
  3 columns × 109 × 64 px buttons instead. Every button is the same fixed size.
- Low stock: the plan suggested a dot. This request asks for an "Only a few left" note, so each
  low_stock button shows that text (M 4, M 9, M 9.5, M 11, M 15).
- Price: shown as `$140` (the request), not `$140.00` (the plan).
- Sold out (M 3.5, M 10, M 15.5, M 16): stay in place, grey, struck through, `disabled`.
- Photo: `public/pegasus-43.avif` (the real product photo; replaced the earlier SVG placeholder).
  Swap in a real image at the same path (or change `src` in `app/page.jsx`).
- Tech copy and reviews: the JSON has no data for them, so they show "coming soon" placeholders.

## Slow 4G check on a 375 px phone, against the speed budget

Every run used the production build (`next build && next start`) on a 375 × 812 px phone screen at 3× pixel density with a 4× CPU slowdown. That is the screen size from `Web Platform Slow 4G Mobile Check Profile.yaml`. Results are in `TRACE-NOTES.md`.

### 1. Slow 4G trace

> yes, run it on the production build with Slow 4G. 150 ms round trip, 1638 Kbps. Also list each elements that moves the size grid, how many px it moves and when it moves.

Result: no element moved the size grid. It stayed at 452 px from before first paint to fully loaded (0 px of movement), held by the 300 px photo box and the system fonts.

### 2. Was it checked against the speed budget?

> Did we check the trace for slow 4g connection against the speed budget, on 375 px phone?

Answer: only partly. The trace ran on the 375 px screen with Slow 4G, but only the grid movement had been measured. The Lighthouse score and the button sizes had not.

### 3. Lighthouse speed budget check

> yes, run Lighthouse with the profile settings. Do this: load the page on slow 4G connection, record a performance trace and report each number in the speed-budget.json as pass or fail, along with anything that moves the size grid

Result: Lighthouse 13.6.0, mobile, with the profile's `lighthouse_settings` (simulated Slow 4G: 150 ms round trip, 1638.4 Kbps, 4× CPU, 375 × 812 at 3×).

| `speed-budget.json` key | Required | Measured | Result |
|---|---|---|---|
| `performance_score_min` | ≥ 90 | 99 | Pass |
| `size_grid_shift_px_max` | ≤ 0 px | 0 px | Pass |
| `size_button_min_px` | ≥ 44 px | 64 px (all 26 buttons are 109 × 64) | Pass |

The launch check still failed at this point because the page had none of the five watched `data-testid` elements.

### 4. Re-check after adding the test IDs

> rebuild and run Lighthouse again with the profile settings.

Result: after the five `data-testid` names were added, Lighthouse scored 99 and then 100 on the 375 px screen. All three budget values still pass, the grid still moves 0 px, and all five watched elements are found.

## Dec 8 stock update

> There is a new stock list in the local folder called Pegasus Size and Stock Snapshot, Dec 8. Use this recent stock data to update the coded pegasus detail page. For low stock sizes, keep a small label that says 'X left' where X is the number of units left. For out of stock sizes, grey out and cross out the size button and have a small label under that says out of stock. The other in stock items can have the default size buttons. Once you've made the changes, push to gihub

What was done (commit `758b7c7`, merged to main in PR #2):

- Data file: `app/page.jsx` now reads `Pegasus Size and Stock Snapshot, 8 December 2026.json`
  in place of `nike_pegasus_size_stock.json`. It still holds the same 26 sizes in `display_order`.
- Low stock (7 sizes): a small orange label under the button shows `X left`, where X is the
  size's `stock_quantity`. This replaces the old "Only a few left" note.
  M 3.5 (1 left), M 4 (2), M 5 (4), M 8.5 (3), M 13 (5), M 13.5 (2), M 14.5 (3).
- Out of stock (9 sizes): the button stays in place, grey, struck through and `disabled`, with a
  small grey "Out of stock" label under it.
  M 4.5, M 6, M 9, M 10, M 11.5, M 14, M 15, M 15.5, M 16.
- In stock (the other 10 sizes): default size buttons with no label.
- Layout: each size is now a 64 px button plus a 16 px label line under it. The line is kept for
  every size, even when it is empty, so the labels never push the other buttons around.
  Screen readers hear the stock note in the button's name, e.g. "M 8.5 / W 10, 3 left".
- Pushed to GitHub on the `trace-notes` branch, then merged into `main`.

## Live Vercel check (2 December 2026)

The original page request is the first section of this file. Key prompt for this check:

> run a mobile lighthouse test on my live vercel.app url, not local host, with slow 4G and 4x CPU throttling. Save hte report in the repo.

- Live page: https://pegasus-43-shoe-page.vercel.app. The Lighthouse 13.6.0 run used the profile's `lighthouse_settings`. This first run scored Performance 73 with 1,670 ms Total Blocking Time. **That result was wrong: the test machine was running slowly, and the page itself scores 99 to 100** (see "Live Lighthouse re-run" below). CLS 0, and all five watched elements were found. Report and config are in `lighthouse/`.
- Phone screenshot (375 px wide at 3x, M 3.5 / W 5 selected): `screenshots/live-phone-size-selected.png`.
- Sold-out sizes: the live page's 9 sold-out sizes match the 8 December snapshot exactly: M 4.5, M 6, M 9, M 10, M 11.5, M 14, M 15, M 15.5, M 16. The 7 low-stock "X left" counts match too.

## Pushing to Vercel

> Check the newly imported github repo called pegasus-43-show-page. Deploy to vercel with default settings and add the live link to the repo.

## Live Lighthouse re-run (2 December 2026)

> Find what causes the 1,670 ms of blocking time on the live page, fix it, and save a new live Lighthouse report that passes the 90 budget.

- **Cause:** the test run, not the page. The first run and the re-runs loaded the same scripts at the same sizes; only the file names changed between deploys (`3gcngh_3abz2w.js` became `3ieem5qyu85j2.js`). The first run measured a ~30% slower machine (Lighthouse benchmarkIndex 2,208 against about 3,200) and 1,059 ms of script parsing credited to the HTML, against about 220 ms in the re-runs. Simulated throttling multiplies the machine's own main-thread time by 4, so a slow host makes the page look slow. The likeliest reason is that it was the first run right after `npx` downloaded Lighthouse. That can't be confirmed afterwards.
- **Fix:** no code change was needed.
- **New report:** `lighthouse/live-mobile-slow4g-2026-12-02-rerun.report.html` (and `.json`), with the same profile settings. Performance **100** (budget ≥ 90: **pass**), Total Blocking Time 30 ms, LCP 1.7 s, CLS 0, Time to Interactive 1.7 s. Three runs before it scored 100, 100 and 99, with 60 to 100 ms of blocking time.
- The first report is kept in `lighthouse/` as a record.
