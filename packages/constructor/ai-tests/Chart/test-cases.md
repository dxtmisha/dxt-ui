# Test Cases: `Chart`

- Target: `D1Chart` / `Chart` (focus, tooltip and label overlap: `ChartFocus`, `ChartOverlap`)
- Sources: `packages/constructor/src/constructors/Chart/`, `packages/d1/src/components/Ui/Chart/`
- Demo URL: `http://127.0.0.1:5199/component-chart` (mixer `demo-chart-mixer`)
- Browsers: Chrome, Firefox
- Data modes: static demo data only; the component makes no requests.
- Oracle: the previous build of the same demo (behavior must not change).

## VIS — Visual Rendering & Design Conformance

- `TC-VIS-001` (P1): Grouped tooltip and focused points render next to the hovered category at `1440×900`, light theme.
- `TC-VIS-002` (P1): The same in dark theme and `dir="rtl"`.
- `TC-VIS-003` (P1): Colliding labels are hidden, the remaining labels do not overlap, at `1440×900` and `375×812`.

## INT — Functional Behavior & Interaction States

- `TC-INT-001` (P1): Hover 36 positions for every dataset preset with direction `x`/`y`, grouped and ungrouped tooltip, stacked and not stacked; tooltip text, position, focused points and hidden labels match the previous build.
- `TC-INT-002` (P1): `ArrowRight`, `ArrowDown`, `ArrowUp`, `End`, `Home`, `ArrowLeft`, `Enter`, `Escape` after hovering; states match the previous build.
- `TC-INT-003` (P2): Moving the pointer away closes the tooltip.
- `TC-INT-004` (P1): Select a point with arrows, then change the chart width: the tooltip stays on the selected point.
- `TC-INT-005` (P2): With no focused point `ArrowDown` enters from the first series.

## BND — Boundaries

- `TC-BND-001` (P1): Equal distances, `null` and `NaN` points give the same nearest point and group members as a full scan (unit).
- `TC-BND-002` (P2): `NaN` and `Infinity` label gaps fall back to the default gap; priority labels win (unit).
- `TC-BND-003` (P2): Preset `dense5000`: the pointer handler stays within one frame.

## RSP — Responsive Layout

- `TC-RSP-001` (P1): No horizontal document overflow on all chart demo pages at `1440` and `375`.

## A11Y — Accessibility (WCAG 2.2 AA)

- `TC-A11Y-001` (P1): `axe-core` (`wcag2a`, `wcag2aa`, `wcag22aa`) on the mixer chart.

## LOG — Runtime Health

- `TC-LOG-001` (P1): No console errors, warnings or page errors.
