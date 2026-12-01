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

## Speed budget check request

> yes, run Lighthouse with the profile settings. Do this: load the page on slow 4G connection, record a performance trace and report each number in the speed-budget.json as pass or fail, along with anything that moves the size grid

Results are in `TRACE-NOTES.md`. All three `speed-budget.json` values pass (score 99, 0 px grid movement, 64 px buttons). The launch check still fails because the page has none of the five watched `data-testid` elements.
