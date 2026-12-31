# Test Cases: `ChartSeriesBar`

- Target: `D1ChartSeriesBar` / `ChartSeriesBar`
- Sources: `packages/constructor/src/constructors/ChartSeriesBar/`, `packages/d1/src/components/Ui/ChartSeriesBar/`
- Demo URL: `http://127.0.0.1:5199/component-chart-series-bar`
- Browsers: Chrome (`159.x`), Firefox (`162.x`)

## VIS — Visual Rendering & Design Conformance

- `TC-VIS-001` (P1): Render `solid`, `subtle`, `direction="y"`, `showConnectors`, `floating`, negative, and `[min, max]` range bars with non-overlapping labels in light mode at `1440×900`.
- `TC-VIS-002` (P1): Render `ChartSeriesBar` in dark mode, composed `D1Chart` context, and RTL (`dir="rtl"` with SVG `scale: -1 1` aligned to HTML labels).

## INT — Functional Behavior & Interaction States

- `TC-INT-001` (P1): Toggle `showConnectors` ON (`2` `rect.d1-chartSeriesBar__connector` elements with a `polygon()` clip path) and switch `labelVisibility` to `edge` (`2` labels).
- `TC-INT-002` (P2): Press `Reset` and confirm restoration.

## BND — Boundaries, Resilience & Security-Sensitive Input

- `TC-BND-001` (P1): Omit `width`/`height` in standalone mode and confirm `svg` omits `viewBox` and produces `0` degenerate connector polygons.
- `TC-BND-002` (P1): Render negative, `[min, max]` range, and focused bar modifiers (`--negative`, `--minMax`, `--focus`).

## RSP — Responsive Layout

- `TC-RSP-001` (P1): Verify no horizontal document overflow at `1440×900`, `768×1024`, `375×812`, `320×568`.

## A11Y — Accessibility (WCAG 2.2 AA)

- `TC-A11Y-001` (P1): Verify decorative `aria-hidden="true"` on all `.d1-chartSeriesBar` roots.
- `TC-A11Y-002` (P1): Run `axe-core` (`wcag2a`, `wcag2aa`, `wcag22aa`) and confirm `0` violations.

## LOG — Runtime & Rendering Health

- `TC-LOG-001` (P1): Zero console errors, console warnings, and uncaught page errors across Chrome and Firefox.
