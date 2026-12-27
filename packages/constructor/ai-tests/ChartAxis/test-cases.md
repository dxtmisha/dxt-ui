# Test Cases: `ChartAxis`

- Target: `D1ChartAxis` / `ChartAxis`
- Sources: `packages/constructor/src/constructors/ChartAxis/`, `packages/d1/src/components/Ui/ChartAxis/`
- Demo URL: `http://127.0.0.1:5199/component-chart-axis`
- Browsers: Chrome (`159.x`), Firefox (`162.x`)

## VIS — Visual Rendering & Design Conformance

- `TC-VIS-001` (P1): Render horizontal (`axis="x"`) and vertical (`axis="y"`) axes with localized tick labels and explicit/custom `gridLines` in light mode at `1440×900`.
- `TC-VIS-002` (P1): Render `ChartAxis` in dark mode (`.d1-dark .d1-main`) and RTL (`dir="rtl"`) with legible primary and secondary text.
- `TC-VIS-003` (P2): Render `ChartAxis` inside `D1Chart` context (`show-axis-x`, `show-axis-y`) without clipping or overlap.

## INT — Functional Behavior & Interaction States

- `TC-INT-001` (P1): Toggle `axis` (`x` → `y`), `tickCount` (`5` → `3`), `paddingX` (`0` → `50`), verify live class and item-count updates.
- `TC-INT-002` (P2): Press `Reset` and confirm restoration to `axis="x"`, `tickCount=5`, `paddingX=0`.
- `TC-INT-003` (P2): Unmount and remount `ChartAxis` via lifecycle button without errors.

## BND — Boundaries, Resilience & Security-Sensitive Input

- `TC-BND-001` (P1): Preserve numeric `0`, suppress `null` and `''` labels, and display `labelSecondary`.
- `TC-BND-002` (P1): Deduplicate duplicate item keys via `ChartMath.getUniqueKey` (3 items rendered without key collisions).
- `TC-BND-003` (P2): Suppress custom `gridLines` entries with `showLabel: false`.

## RSP — Responsive Layout

- `TC-RSP-001` (P1): Verify no horizontal document overflow at `1440×900`, `768×1024`, `375×812`, `320×568`.

## A11Y — Accessibility (WCAG 2.2 AA)

- `TC-A11Y-001` (P1): Verify decorative `aria-hidden="true"` on all `.d1-chartAxis` roots.
- `TC-A11Y-002` (P1): Run `axe-core` (`wcag2a`, `wcag2aa`, `wcag22aa`) and confirm `0` violations, including `.d1-chartAxis__secondary` color contrast.

## LOG — Runtime & Rendering Health

- `TC-LOG-001` (P1): Zero console errors, console warnings, and uncaught page errors across Chrome and Firefox.
