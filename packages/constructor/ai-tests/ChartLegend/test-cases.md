# Test Cases: `ChartLegend`

- Target: `D1ChartLegend` / `ChartLegend`
- Sources: `packages/constructor/src/constructors/ChartLegend/`, `packages/d1/src/components/Ui/ChartLegend/`
- Demo URL: `http://127.0.0.1:5199/component-chart-legend`
- Browsers: Chrome (`159.x`), Firefox (`162.x`)

## VIS — Visual Rendering & Design Conformance

- `TC-VIS-001` (P1): Render baseline legend items, color swatches, custom `#item` slot, and embedded `D1Chart` legend in light mode at `1440×900`.
- `TC-VIS-002` (P1): Render `ChartLegend` in dark mode (`.d1-dark .d1-main`) and RTL (`dir="rtl"`).

## INT — Functional Behavior & Interaction States

- `TC-INT-001` (P1): Click first legend item button and press `Enter` on focused second button; verify `select` event payload and count increment (`2`).
- `TC-INT-002` (P2): Click `Reset selection` and verify count resets to `0`.

## BND — Boundaries, Resilience & Security-Sensitive Input

- `TC-BND-001` (P1): Render duplicate `name` values with unique deduplicated keys (2 buttons).
- `TC-BND-002` (P2): Render empty `items: []` list with `0` `<li>` elements.

## RSP — Responsive Layout

- `TC-RSP-001` (P1): Verify no horizontal document overflow at `1440×900`, `768×1024`, `375×812`, `320×568`.

## A11Y — Accessibility (WCAG 2.2 AA)

- `TC-A11Y-001` (P1): Verify semantic `role="list"`, `aria-label`, and native `<li role="listitem"> > <button type="button">` structure with `min-height: 24px`.
- `TC-A11Y-002` (P1): Verify `forced-colors: active` High Contrast rendering and visible `:focus-visible` ring.
- `TC-A11Y-003` (P1): Run `axe-core` (`wcag2a`, `wcag2aa`, `wcag22aa`) and confirm `0` violations.

## LOG — Runtime & Rendering Health

- `TC-LOG-001` (P1): Zero console errors, console warnings, and uncaught page errors across Chrome and Firefox.
