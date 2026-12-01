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

## Prompt and review

Key prompt for the Slow 4G trace:

> yes, run it on the production build with Slow 4G. 150 ms round trip, 1638 Kbps. Also list each elements that moves the size grid, how many px it moves and when it moves.

Checked: the 300 px photo box, the system fonts and the 0 px grid movement. Changed: nothing in the page code, because no fix was needed. Rejected: adding the missing `data-testid` attributes for now.
