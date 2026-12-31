---
name: constructor-scroll-and-sticky-mechanics
description: Scroll mechanics — edge events and dividers, horizontal scroll, sticky scrollbar, headroom data attributes and CSS variables. Use when building on scroll constructors or debugging sticky behaviour. For usage use `ui-scrollbar-sticky-and-headroom-controllers.md`.
---

# Scroll, Sticky and Headroom Mechanics (`@dxtmisha/constructor`)

## 1. Scrollbar

- The element with `Scrollbar` must have a limited height.
- Dividers: `divider`, `dividerTop`, `dividerBottom`, `dividerHide`.
- Events: `top(isTop)`, `reachTop`, `leaveTop`, `bottom(isBottom)`, `reachBottom`, `leaveBottom`, `edge` — emitted only while `divider`, `dividerTop` or `dividerBottom` is on, edges are not tracked otherwise.
- `standard` keeps the browser scrollbar.
- Inside other constructors use `ScrollbarInclude`, not a second wrapper.

## 2. Horizontal Scroll and Sticky Scrollbar

- `HorizontalScroll` turns the vertical mouse wheel into horizontal scrolling only while the element has no `scroll-snap-type: x mandatory`. The base style mixin sets it, so override it in the design styles when the wheel must scroll.
- The slot gives `classItem`, `classItemSelected`, `binds`; expose `toSelected()`.
- `ScrollSticky` shows its own horizontal scrollbar at the bottom of the screen for a wide, tall block; slot `default` gives `onResize` to call after content changes.

## 3. Headroom

The logic is `HeadroomInclude` (`classes/Headroom/`). The component only marks the element — the reaction is written in styles:

| Attribute | Values |
| :--- | :--- |
| `data-headroom` | `sticky`, `none` |
| `data-headroom-direction` | `down`, `up`, `none` |
| `data-headroom-transform` | threshold, when `transformThreshold > 0` |

CSS variables (prefixed by the component): `threshold`, `value`, `percent`, `difference`, and `top` with `disappears`.

- Nothing is tracked until `disappears` or `transformThreshold > 0` is set.
- `scrollElement` — another scroll container (default `window`).
- Events `headroomSticky`, `headroomScroll`; expose `isSticky`, `getValues`, `update`.

## 4. MotionSticky

Reports the sticky state of an element: event `sticky(status)`, class `classActivity`, container `elementScroll`.
