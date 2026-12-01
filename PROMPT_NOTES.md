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
- Photo: no product photo exists in the folder, so `public/pegasus-43.svg` is a placeholder.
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
