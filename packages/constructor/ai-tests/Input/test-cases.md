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
- Priority: P0
- Steps:
  1. Verify numeric stepper arrows (`+`/`-`, carousel `<`/`>`) on `type="number"` including crossing `0` and `min`/`max` disabled boundaries.
  2. Verify validation states, disabled/readonly (blocking typing, `Backspace`, `Delete`, cut, paste, and steppers), loading, and skeleton toggles.
  3. Verify `blur` does not emit `change` on unmodified fields.
- Expected result: Steppers adjust numeric values and update `DemoValue`; disabled/readonly block mutations; validation triggers cleanly.

### [TC-INT-006] Interactive editing in `number-format` and `currency` masks (`en-US` / `ru-RU` / `Dynamic Fraction`)
- Priority: P0
- Requirement: Real keyboard editing, `v-model` sync, recovery after clear, `Delete`/`Backspace`, locale decimals, and sign toggle
- Preconditions: `http://localhost:3001/component-input`, fresh reload
- Steps:
  1. **Clear-then-retype (`ru-RU`, `fraction="3"`):** focus `Formatted (ru-RU, 3 decimals)`, press `Meta+A`/`Ctrl+A` + `Backspace` (expect `"0,000"`, empty `Value:`, caret before `0`), then type `1`, `2`, `3`, `,`, `4`, `5` (expect `"1,000"` → `"12,000"` → `"123,000"` → `"123,400"` → `"123,450"`, `Value: 123.45`, no leading `'0'`). Also test numpad `.` as decimal transition.
  2. **Clear-then-stepper (`ru-RU` & `en-US`):** clear via `Meta+A` + `Backspace`, click `-`, `-`, `+`, `+` (expect `"-1,000"`/`"-1"` → `"-2,000"`/`"-2"` → `"-1,000"`/`"-1"` → `"0,000"`/`"0"` — `Value:` must NOT stay empty).
  3. **Key `Delete` & sign removal:** press `Meta+A` + `Delete` (expect full clear to `"0,000"`, empty `Value:`); click `-`, press `Meta+ArrowLeft` + `Delete` (expect `"1,000"`, `Value: 1.0`); on fresh `"987\u00a0654,321"`, test `Delete` at index `0` (`"87\u00a0654,321"`) and immediately before NBSP separator (`\u00a0`) / comma (`,`); test `Backspace` at index `0` (no-op).
  4. **Sign toggle on empty & positive values:** on cleared field type `-` (echoed `undefined` must NOT wipe `'-'`), then `5` (`"-5.00"`), then `Backspace` at index `1` (`"5.00"`).
  5. **Partial deletion preserving fraction (`en-US`, `fraction="2"`):** set `5.23`, press `Meta+ArrowLeft` + `Delete` (expect `"0.23"`, empty `Value:`, fraction `.23` preserved), then type `9` (expect `"9.23"`, `Value: 9.23`).
  6. **Dynamic Fraction (`:fraction="true"`):** clear via `Meta+A` + `Backspace`, type `1`, `2`, `3`, `.`, `4`, `5` (`"123.45"`, `Value: 123.45`), add digits up to and beyond 4 fractional digits (clamped to `maxLength`), clear via `Meta+A` + `Delete` (`"0.0"`, empty `Value:`).
  7. **Selection replacement & paste:** select middle digits (`"345"` in `"12,345.67"`), type `"9"` and separately paste `"$1,234.56"` / `"987\u00a0654,321"` / `"-42.5"` / `"abc"`; verify `Ctrl+X`/`Meta+X` with collapsed caret is a no-op.
- Expected result: Display text, caret position, and `DemoValue` stay synchronized after every keystroke/click; zero materialized leading `'0'`, zero swallowed `Delete`, zero lost fractions or signs.

### [TC-INT-007] Interactive editing in `date`, `time`, and pattern masks
- Priority: P1
- Requirement: Real keyboard editing across multi-group date/time and custom pattern masks
- Steps:
  1. On `date` (`2025-05-11`), delete one digit from the year so the date becomes incomplete (`isFull = false`), verify echoed `undefined` does NOT wipe earlier segments, then type the digit back.
  2. Test invalid calendar dates (`02/30/2023`, `02/29/2023`) vs leap year (`02/29/2024`).
  3. On custom pattern mask (`+7 (***) ***-**-**`), test typing, `Backspace` across delimiters, `Delete` at index `0` (before prefix) and before `(`, partial selection replacement, and paste of raw digits.
  4. Test IME composition (or accented characters / emoji) and switching `language` while populated.
- Expected result: Partial multi-group values survive `v-model` echo; invalid dates mark error without crashing; prefix and delimiters stay intact.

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
- Steps:
  1. Inspect `Boundary & Edge Cases` group (`0`, `-42`, `3.14`, empty, whitespace, long text, Unicode, escaped XSS).
  2. Test numeric mask boundary inputs: `0`, `00`, `0.5`, `-0`, `-0.5`, integer `maxLength` (10 digits), dynamic fraction `maxLength` (4 digits), and string vs numeric `fraction` prop (`fraction="3"` vs `:fraction="2"`).
- Expected result: All values display cleanly without overflow, leading-zero drift, or script execution (`img` count = `0` for escaped XSS text).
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
