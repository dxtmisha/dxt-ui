# Test Cases: `ChartReferenceLine`

- Target: `D1ChartReferenceLine` / `ChartReferenceLine`
- Sources: `packages/constructor/src/constructors/ChartReferenceLine/`, `packages/d1/src/components/Ui/ChartReferenceLine/`
- Demo URL: `http://127.0.0.1:5199/component-chart-reference-line`
- Browsers: Chrome (`159.x`), Firefox (`162.x`)

## VIS — Visual Rendering & Design Conformance

- `TC-VIS-001` (P1): Render `solid`, `dashed`, `dotted` line styles with vertically centered badge labels in light mode at `1440×900`.
- `TC-VIS-002` (P1): Render `ChartReferenceLine` in dark mode, RTL (`dir="rtl"`), and slotted inside `D1Chart` without overlapping card titles or axis ticks.

## INT — Functional Behavior & Interaction States

- `TC-INT-001` (P1): Switch `lineStyle` to `dotted`, toggle `showLabel` off, move `y` to `80`; verify modifier class and hidden label (`0` labels).
- `TC-INT-002` (P2): Press `Reset` and confirm restoration.

## BND — Boundaries, Resilience & Security-Sensitive Input

- `TC-BND-001` (P1): Preserve numeric `0` label while suppressing empty string `''` label (`['0', 'Top']`).

## RSP — Responsive Layout

- `TC-RSP-001` (P1): Verify no horizontal document overflow at `1440×900`, `768×1024`, `375×812`, `320×568`.

## A11Y — Accessibility (WCAG 2.2 AA)

- `TC-A11Y-001` (P1): Verify decorative `aria-hidden="true"` on all `.d1-chartReferenceLine` roots.
- `TC-A11Y-002` (P1): Run `axe-core` (`wcag2a`, `wcag2aa`, `wcag22aa`) and confirm `0` violations.

## LOG — Runtime & Rendering Health

- `TC-LOG-001` (P1): Zero console errors, console warnings, and uncaught page errors across Chrome and Firefox.
