# Test Cases: `ChartSeriesLine`

- Target: `D1ChartSeriesLine` / `ChartSeriesLine`
- Sources: `packages/constructor/src/constructors/ChartSeriesLine/`, `packages/d1/src/components/Ui/ChartSeriesLine/`
- Demo URL: `http://127.0.0.1:5199/component-chart-series-line`
- Browsers: Chrome (`159.x`), Firefox (`162.x`)

## VIS — Visual Rendering & Design Conformance

- `TC-VIS-001` (P1): Render `smooth`, `linear`/`dashed`/`lg`, `paletteGradient` + `focus`, and unclipped edge labels in light mode at `1440×900`.
- `TC-VIS-002` (P1): Render `ChartSeriesLine` in dark mode, composed `D1Chart` context, empty placeholder with gradient fade, and RTL (`dir="rtl"` with SVG `scale: -1 1`).
- `TC-VIS-003` (P1): Verify `pointsSvg` omits `viewBox` and `<circle>` markers remain round (`|width - height| < 1`) at non-square aspect ratios.

## INT — Functional Behavior & Interaction States

- `TC-INT-001` (P1): Toggle `curve` to `linear`, `showArea` off, and `pointVisibility` to `edge`; verify path `L`, no area node, and `2` circles.
- `TC-INT-002` (P2): Press `Reset` and confirm restoration.

## BND — Boundaries, Resilience & Security-Sensitive Input

- `TC-BND-001` (P1): Empty `data: []` activates `--empty` modifier, renders 2 placeholder `<rect>` elements, and uses gradient `url(#...)` fill on `emptyFade`.
- `TC-BND-002` (P1): `paletteGradient` renders 2 `<linearGradient>` defs and applies computed `url(#...)` stroke on `.d1-chartSeriesLine__path`.

## RSP — Responsive Layout

- `TC-RSP-001` (P1): Verify no horizontal document overflow at `1440×900`, `768×1024`, `375×812`, `320×568`.

## A11Y — Accessibility (WCAG 2.2 AA)

- `TC-A11Y-001` (P1): Verify decorative `aria-hidden="true"` on all `.d1-chartSeriesLine` roots.
- `TC-A11Y-002` (P1): Run `axe-core` (`wcag2a`, `wcag2aa`, `wcag22aa`) and confirm `0` violations.

## LOG — Runtime & Rendering Health

- `TC-LOG-001` (P1): Zero console errors, console warnings, and uncaught page errors across Chrome and Firefox.
