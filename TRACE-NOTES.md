# Trace notes: Pegasus 43 phone page

## Slow 4G trace findings

Production build (`next build && next start`), traced on 1 December 2026 in Chrome at a 375 × 812 viewport, 3× pixel density, mobile on. Throttled to a 4× CPU slowdown and Slow 4G: 150 ms round trip, 1638.4 Kbps down, 675 Kbps up, cache off.

| Element that moved the size grid | Fix | Grid movement after fix |
|---|---|---|
| None. No element moved the grid. | No fix needed | 0 px |

From before first paint until fully loaded, the grid's top edge stayed at 452 px. Chrome recorded no layout shifts during the load or while scrolling. None of the elements above the grid changed position or height:

| Element above the grid | Top (px) | Height (px) |
|---|---|---|
| Photo box (`h-[300px]`) and its image | 0 | 300 |
| Name, colorway and price section | 300 | 92 |
| Size heading "Select size (US)" | 416 | 24 |

Why the grid stays still:
- **300 px photo box:** the photo sits in a fixed 300 px box, so the photo loading late doesn't push the grid down.
- **System fonts:** the page uses no web fonts, and fonts were already loaded at the first frame, so no font swap can change the height of the text above the grid.
- **0 px movement:** the grid moved 0 px. That meets `size_grid_shift_px_max: 0`.

Other results from the same trace:
- First paint and largest contentful paint (the shoe photo): about 585–610 ms.
- Scrolling: about 57 fps, with no long tasks.
- Long tasks:
  - First layout: about 105 ms.
  - React and Next.js runtime chunk (72 KB), including hydration: about 155 ms.

The grid was found by `role="radiogroup"`, because the page doesn't render the `data-testid` attributes the launch check reads.

## Speed budget check (Lighthouse, profile settings)

Production build on `localhost:3001`, checked on 1 December 2026. Lighthouse 13.6.0, mobile, using the `lighthouse_settings` from `Web Platform Slow 4G Mobile Check Profile.yaml`:
- Simulated throttling: 150 ms round trip, 1638.4 Kbps.
- 4× CPU slowdown.
- Phone screen: 375 × 812 at 3×.

| `speed-budget.json` key | Required | Measured | Result |
|---|---|---|---|
| `performance_score_min` | ≥ 90 | 99 | Pass |
| `size_grid_shift_px_max` | ≤ 0 px | 0 px (layout shift score 0) | Pass |
| `size_button_min_px` | ≥ 44 px | 64 px. All 26 buttons are 109 × 64, including the 4 sold-out ones. | Pass |

Lighthouse metrics:
- First contentful paint: 0.8 s
- Largest contentful paint: 2.0 s
- Total blocking time: 30 ms
- Speed index: 0.8 s
- Time to interactive: 2.0 s

### Slow 4G trace with the profile's DevTools values

Real-browser throttling: 562.5 ms latency, 1474.56 Kbps down, 675 Kbps up, 4× CPU, at 375 × 812 and 3×.

| Element that moved the size grid | Grid movement | When |
|---|---|---|
| None | 0 px | The grid's top edge stayed at 452 px from its first recorded frame (1277 ms) to the end of the load (2171 ms). No layout shifts during the load or while scrolling. |

What kept the grid still:
- The 300 px photo box had already loaded before first paint.
- The page uses system fonts, already loaded at the first frame.
- Hydration doesn't change the server-rendered buttons.

Other results:
- First paint and largest contentful paint (the shoe photo): 1.40 s.
- Load event: 2.17 s.
- Scrolling: 57.5 fps, with no long tasks.
- Long tasks:
  - First layout: 111 ms at 1.27 s.
  - React and Next.js runtime chunk (72 KB), including hydration: 250 ms at 2.01 s. Until it finishes, the size buttons can't respond to taps.

### Watched elements at the time of this check

- **Missing watched elements:** the page rendered 0 of the 5 watched `data-testid` elements. The profile fails the launch check when any one is missing, even though all three budget values passed. This is fixed below.
- **Live page not checked:** these results are from the production build running locally, not the live Vercel page the check reads.

## Re-check after adding the test IDs

The five `data-testid` names were taken exactly as written in the profile's `watched_elements` section and added to the page:

| `data-testid` | Element | Count on the page |
|---|---|---|
| `size-grid` | The grid wrapper `div` (`app/SizePicker.jsx`) | 1 |
| `size-button` | Every enabled size button | 22 |
| `size-button-sold-out` | Every sold-out button (M 3.5, M 10, M 15.5, M 16) | 4 |
| `main-photo` | The photo `img` (`app/page.jsx`) | 1 |
| `price` | The `$140` text | 1 |

No sizes changed: the photo box is still 300 px tall and every button is still 109 × 64.

After rebuilding, Lighthouse was run twice with the same profile settings:

| `speed-budget.json` key | Required | Run 1 | Run 2 | Result |
|---|---|---|---|---|
| `performance_score_min` | ≥ 90 | 99 | 100 | Pass |
| `size_grid_shift_px_max` | ≤ 0 px | 0 px | 0 px | Pass |
| `size_button_min_px` | ≥ 44 px | 64 px | 64 px | Pass |

| Metric | Run 1 | Run 2 |
|---|---|---|
| First contentful paint | 0.8 s | 0.8 s |
| Largest contentful paint | 1.5 s | 1.5 s |
| Total blocking time | 100 ms | 40 ms |
| Layout shift | 0 | 0 |
| Speed index | 0.8 s | 0.8 s |
| Time to interactive | 2.0 s | 2.0 s |

The 100 ms of blocking time in run 1 looks like run-to-run noise. Run 2 dropped back to 40 ms, and the attributes add no JavaScript.

Slow 4G trace with the profile's DevTools values (562.5 ms latency, 1474.56 Kbps down, 4× CPU, 375 × 812 at 3×):

| Element that moved the size grid | Grid movement | When |
|---|---|---|
| None | 0 px | `[data-testid="size-grid"]` stayed at 452 px from its first recorded frame (1251 ms) to the end of the load. No layout shifts. |

- First paint and largest contentful paint: 1.39 s. The largest element is the `main-photo` image.
- All five watched elements are now found. The only remaining gap is that the live Vercel page hasn't been checked yet.

## Prompt and review

Key prompt for the Slow 4G trace:

> yes, run it on the production build with Slow 4G. 150 ms round trip, 1638 Kbps. Also list each elements that moves the size grid, how many px it moves and when it moves.

Checked: the 300 px photo box, the system fonts and the 0 px grid movement. Changed: nothing in the page code, because no fix was needed. Rejected: adding the missing `data-testid` attributes at that point. They were added later; see "Re-check after adding the test IDs".

Key prompt for the speed budget check:

> yes, run Lighthouse with the profile settings. Do this: load the page on slow 4G connection, record a performance trace and report each number in the speed-budget.json as pass or fail, along with anything that moves the size grid
