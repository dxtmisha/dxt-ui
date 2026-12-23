# Test Cases: `D1Field` (`Field`)

## VIS — Визуальный рендеринг

### [TC-VIS-001] Light / LTR desktop rendering (`1440×900`)
- Priority: P1
- Requirement: Visual conformance of all 6 styles (`classic`, `basic`, `boxed`, `tonal`, `filled`, `outlined`), states, sizes (`sm`, `md`, `lg`, `display`), widths, alignments, 24 palettes, icons, arrows, prefix/suffix/caption, counters, slots, skeleton
- Preconditions: `http://localhost:3001/component-field`, Light theme, LTR
- Steps:
  1. Open `/component-field` at `1440×900`.
  2. Inspect heading, description, `Visual Styles (All 6)`, `States & Validation`, `Sizes (All 4), Width & Alignments`, `Palettes (All 24)`, `Icons, Cancel & Arrows`, `Prefix, Suffix, Caption, Counter & Delegated Attrs`, `Slots, Scoped Bindings & Skeleton`.
- Expected result: All variants render clearly without unintended overlap, clipping, or broken borders.
- Evidence: Screenshots `TC-VIS-001-styles-light-ltr.png`, `TC-VIS-001-prefix-slots-light-ltr.png`, `TC-VIS-001-palettes-light-ltr.png`.

### [TC-VIS-002] Dark theme (`html.d1-dark`)
- Priority: P1
- Steps: Toggle global `Theme` to Dark and verify contrast across styles, borders, labels, values, warning/validation messages.
- Expected result: All labels, borders, values, and messages remain readable in dark theme.
- Evidence: Screenshot `TC-VIS-002-desktop-dark-ltr.png`.

### [TC-VIS-003] RTL mode (`html[dir="rtl"]`) — regression check for `6915ca5ee`
- Priority: P0
- Steps:
  1. Toggle global `Direction` to RTL (`html[dir="rtl"]`).
  2. Inspect `Visual Styles (All 6)`, `Icons, Cancel & Arrows` (`Cancel Auto (Shown)`, `Cancel Always`), and `Boundary, RTL & Edge Cases` (`dir="rtl"` box).
- Expected result: Top border corners match vertical borders with no double-arch cutout; cancel `×` does not overlap text; text aligns to inline-start (right edge); `Back` button renders cleanly.
- Evidence: Screenshots `TC-VIS-003-styles-rtl.png`, `TC-VIS-003-cancel-rtl.png`.

## INT — Интерактивность и состояния

### [TC-INT-001] Interactive style cycle & state toggles
- Priority: P1
- Steps: Click `Style`, `Focus`, `Selected`, `Disabled`, `Readonly`, `Loading`, `Warning`, `Validation`, `Force Show`, `Skeleton`, `Blur`, `Counter Top`.
- Expected result: `Interactive Field` visual state and `State` JSON readout update accurately.
- Evidence: Screenshot `TC-INT-001-interactive-states.png`.

### [TC-INT-002] Scoreboard click, cancel clear, body click focus delegation, and blocked actions
- Priority: P1
- Steps:
  1. Confirm `Interactive Field` (`outlined`) root is `DIV` without `for`.
  2. Click clear (`×`) on `Interactive Field`.
  3. Click non-interactive padding area of `.d1-field__body` and confirm `[data-input]` receives focus.
  4. Try clicking `Blocked Disabled Field` and `Readonly Field (Cancel Hidden)`.
- Expected result: Clear resets `interactiveValue` to `""` and logs `type: "cancel"` (no duplicate `type: "click"`); body click focuses input; `Blocked Click Count` remains `0`; readonly hides cancel icon.

### [TC-INT-003] Form integration & lifecycle mount/unmount
- Priority: P1
- Steps: Submit empty form, enter email and submit, reset form; toggle `Toggle Mount` off and back on.
- Expected result: Empty submit is blocked; valid email submits; reset clears status; `Mounted Field` unmounts and remounts cleanly.

## BND — Граничные случаи

### [TC-BND-001] Empty/whitespace labels, `0` props, long text, XSS, RTL box, narrow `240px`
- Priority: P1
- Steps: Inspect `Boundary, RTL & Edge Cases` group.
- Expected result: Numeric `0` values render as `"0"`; XSS markup is escaped (`img` count = `0`, `script` execution = none); long text truncates without horizontal page overflow; narrow `240px` box stays bounded.
- Evidence: Screenshot `TC-BND-001-boundaries.png`.

## RSP — Адаптивность

### [TC-RSP-001] Tablet `768×1024`
- Priority: P1
- Expected result: Clean reflow, `overflowPx === 0`.
- Evidence: Screenshot `TC-RSP-001-tablet-768x1024.png`.

### [TC-RSP-002] Mobile `375×812`
- Priority: P1
- Expected result: Clean reflow, `overflowPx === 0`.
- Evidence: Screenshot `TC-RSP-002-mobile-375x812.png`.

### [TC-RSP-003] Narrow mobile `320×568`
- Priority: P1
- Expected result: Clean reflow, `overflowPx === 0`.
- Evidence: Screenshot `TC-RSP-003-mobile-320x568.png`.

## A11Y — Доступность

### [TC-A11Y-001] ARIA bindings, `aria-describedby`, `aria-invalid`, IDs, clean `<label>`, keyboard focus
- Priority: P1
- Steps: Inspect all `.d1-field` root tags, `Leading & Trailing Icons`, `Cancel Auto (Shown)`, and `Accessibility (ARIA, IDs & Keyboard)` group (`id="demo-field-a11y"`, `:id="101"`) and verify `aria-describedby`, `aria-invalid="true"`, `label`/`for` association, absence of icon ligatures inside `<label>`, and `Tab` focusability.
- Expected result: All `.d1-field` roots are `DIV` (0 `LABEL` roots); `<label>` text excludes icon ligatures (`search`, `visibility`, `close`); IDs (`label`, `prefix`, `suffix`, `helper`, `counter`) link correctly; invalid field sets `aria-invalid="true"`; `Tab` reaches interactive controls.

## LOG — Состояние рантайма

### [TC-LOG-001] Console and network health
- Priority: P1
- Expected result: `0` console errors, `0` failed requests (`>= 400`).

## Дополнения 2026-12-23
| ID | Приоритет | Сценарий | Ожидаемый результат |
| --- | --- | --- | --- |
| `TC-INT-004` | P1 | Степпер `10–20` с пустым значением: «+», `Enter`, пробел, «−» | `10`, `11`, `12`, `11` |
| `TC-INT-005` | P1 | Показать поле с префиксом и суффиксом, смонтированное скрытым | Текст не пересекает префикс и суффикс |
| `TC-INT-006` | P2 | Стрелки в `readonly`: клик, `Enter`, пробел | Значение не меняется |
| `TC-VIS-004` | P2 | `forced-colors` для `outlined` | Подписи не перечёркнуты рамкой |
