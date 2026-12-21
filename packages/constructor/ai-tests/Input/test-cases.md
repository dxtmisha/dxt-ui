# Test Cases: `D1Input` (`Input`)

## VIS — Визуальный рендеринг

### [TC-VIS-001] Light / LTR desktop rendering (`1440×900`)
- Priority: P1
- Requirement: Visual conformance, appearances, sizes, alignments, typography
- Preconditions: `http://localhost:3001/component-input`, Light theme, LTR
- Steps:
  1. Open `/component-input` at `1440×900`.
  2. Verify heading, description, appearances (`Classic`, `Filled`, `Outlined`, `Tonal`, `Boxed`, `Basic`, `width="280px"`, `block`, `palette="blue"`, `isValue`), sizes (`sm`, `md`, `lg`, `display`), alignments (`left`, `center`, `right`).
- Expected result: All variants render cleanly with proper spacing, labels, borders, and alignment.
- Evidence: Screenshot `TC-VIS-001-desktop-light-ltr.png`.

### [TC-VIS-002] Dark theme (`html.d1-dark`)
- Priority: P1
- Steps: Switch global `Theme` toggle to Dark and inspect contrast and inputs.
- Expected result: Readable labels, borders, values, and buttons in dark theme.
- Evidence: Screenshot `TC-VIS-002-desktop-dark-ltr.png`.

### [TC-VIS-003] RTL mode (`html[dir="rtl"]`)
- Priority: P1
- Steps: Switch global `Direction` toggle to RTL and inspect icons, labels, arrows, and text alignment.
- Expected result: Logical RTL mirroring without clipping or overlap.
- Evidence: Screenshot `TC-VIS-003-desktop-light-rtl.png`.

## INT — Интерактивность и состояния

### [TC-INT-001] Text `v-model` controls, clear, reset
- Priority: P1
- Steps: Click `Set Sample`, `Clear`, `Reset` in `Type: Text & v-model Controls`.
- Expected result: Input value and `DemoValue` synchronize cleanly.

### [TC-INT-002] Password visibility toggle
- Priority: P1
- Steps: Click trailing eye icon button on password input twice.
- Expected result: `type` toggles `password → text → password` and `aria-label` flips `Show`/`Hide`.

### [TC-INT-003] Numeric arrows, currency, masks, validation, states
- Priority: P1
- Steps: Verify numeric stepper arrows (`+`/`-`), masked phone input, validation states, disabled/readonly/loading/skeleton toggles.
- Expected result: Steppers adjust numeric values; disabled/readonly block mutations; masks format correctly.

### [TC-INT-004] Exposed API (`Read Values`, `setValue`, `clear`, `toFocus`)
- Priority: P0
- Steps:
  1. Click `Read Values`, `setValue('Preset Value')`, `clear()`.
  2. Click `toFocus()`.
- Expected result: `Expose Output` updates accurately; after `toFocus()`, `document.activeElement` is the `Exposed Target` `<input>` (`focused=true`).

### [TC-INT-005] Form integration, events, lifecycle mount/unmount
- Priority: P1
- Steps: Submit invalid and valid form; type & blur in `Event Tracker`; toggle `Toggle Mount`.
- Expected result: Form blocks `< 3` chars and submits `>= 3`; events emit; mount/unmount toggles cleanly.

## BND — Граничные случаи

### [TC-BND-001] Empty, whitespace, `0`, negative, decimal, long text, Unicode, XSS, narrow `240px`
- Priority: P1
- Steps: Inspect `Boundary & Edge Cases` group.
- Expected result: All values display cleanly without overflow or script execution (`img` count = `0` for escaped XSS text).
- Evidence: Screenshot `TC-BND-001-boundary-narrow-240px.png`.

## RSP — Адаптивность

### [TC-RSP-001] Tablet `768×1024`
- Priority: P1
- Expected result: No horizontal page overflow (`overflowPx === 0`).

### [TC-RSP-002] Mobile `375×812`
- Priority: P1
- Expected result: Clean reflow, `overflowPx === 0`.
- Evidence: Screenshot `TC-RSP-002-mobile-375x812.png`.

### [TC-RSP-003] Narrow mobile `320×568`
- Priority: P1
- Expected result: Clean reflow, `overflowPx === 0`.
- Evidence: Screenshot `TC-RSP-003-mobile-320x568.png`.

## A11Y — Доступность

### [TC-A11Y-001] Accessible names, `label`/`for`, `aria-label`, Tab focus
- Priority: P1
- Expected result: Visible labels associate with inputs; standalone input exposes `aria-label`; keyboard `Tab` reaches controls cleanly.

## LOG — Состояние рантайма

### [TC-LOG-001] Console and network health
- Priority: P1
- Expected result: `0` console errors, `0` failed requests (`>= 400`).
