# Test Cases: `ChartTooltip`

- Target: `D1ChartTooltip` / `ChartTooltip`
- Sources: `packages/constructor/src/constructors/ChartTooltip/`, `packages/d1/src/components/Ui/ChartTooltip/`
- Demo URL: `http://127.0.0.1:5199/component-chart-tooltip`
- Browsers: Chrome (`159.x`), Firefox (`162.x`)

## VIS — Visual Rendering & Design Conformance

- `TC-VIS-001` (P1): Render `direction="x"`, `direction="y"`, closed state, and separated custom `#item` slot items in light mode at `1440×900`.
- `TC-VIS-002` (P1): Render `ChartTooltip` in dark mode (`.d1-dark .d1-main`) and RTL (`dir="rtl"`).

## INT — Functional Behavior & Interaction States

- `TC-INT-001` (P1): Toggle `direction` to `y` and `disabled` to `true`; verify `--direction--y` modifier and body `aria-hidden="true"`.
- `TC-INT-002` (P2): Press `Reset` and confirm restoration.

## BND — Boundaries, Resilience & Security-Sensitive Input

- `TC-BND-001` (P1): Passing `Number.NaN` for `x` keeps tooltip closed (`--open` absent).

## RSP — Responsive Layout

- `TC-RSP-001` (P1): Verify no horizontal document overflow at `1440×900`, `768×1024`, `375×812`, `320×568`.

## A11Y — Accessibility (WCAG 2.2 AA)

- `TC-A11Y-001` (P1): Verify live-region attributes (`role="status"`, `aria-live="polite"`) and `aria-hidden="true"` on closed `.body`.
- `TC-A11Y-002` (P1): Run `axe-core` (`wcag2a`, `wcag2aa`, `wcag22aa`) and confirm `0` violations.

## LOG — Runtime & Rendering Health

- `TC-LOG-001` (P1): Zero console errors, console warnings, and uncaught page errors across Chrome and Firefox.
