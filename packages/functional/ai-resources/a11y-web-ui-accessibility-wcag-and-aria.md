---
name: a11y-web-ui-accessibility-wcag-and-aria
description: Mandatory web accessibility rules (WCAG 2.2 AA, WAI-ARIA, EU EAA, US ADA/Section 508) covering keyboard navigation, focus management, color contrast, touch targets, and forms. Use when creating, modifying, or reviewing any UI component, form, overlay, or navigation.
---

# Web & UI Component Accessibility Guide (WCAG 2.2 AA, EU EAA, US ADA)

Mandatory accessibility standards for **any** UI component, page layout, custom widget, or web application.

---

## 1. Regulatory & Technical Standards (EU & US Law)

All public-facing and commercial UI components and applications must comply with major accessibility regulations across the European Union and United States:

| Jurisdiction | Law / Regulation | Required Technical Standard | Key Scope & Deadlines |
| :--- | :--- | :--- | :--- |
| **European Union** | **European Accessibility Act (EAA, Directive (EU) 2019/882)** | **EN 301 549** -> **WCAG 2.1 / 2.2 Level AA** | Mandatory since **June 28, 2025** for commercial digital services, e-commerce, banking, apps, and consumer interfaces. |
| **European Union** | **Web Accessibility Directive (Directive (EU) 2016/2102)** | **EN 301 549** -> **WCAG 2.1 Level AA** | Public-sector websites and mobile applications. |
| **United States** | **ADA Title II** (2024 DOJ Rule) & **ADA Title III** | **WCAG 2.1 Level AA** (target **WCAG 2.2 AA**) | Public entities (Title II compliance by April 26, 2027 for populations of 50,000+, April 26, 2028 for smaller entities and special districts) and commercial public accommodations/services (Title III). |
| **United States** | **Section 508** of the Rehabilitation Act | **WCAG 2.0 Level AA** (legal minimum) | Federal agencies, contractors, and procured software/ICT. |

**Target Engineering Baseline:** Conform to **WCAG 2.2 Level AA** (a superset of WCAG 2.1 AA) plus the **WAI-ARIA Authoring Practices Guide (APG)**.

---

## 2. Perceivable: Contrast, Scaling & User Preferences

### Contrast & Visual Cues (WCAG 1.4.1, 1.4.3, 1.4.11)

- **Normal text**: minimum **4.5:1** contrast ratio against its background.
- **Large text** (`>= 18pt` / `24px`, or `>= 14pt` bold / `18.67px`): minimum **3:1** contrast ratio.
- **Non-text UI & graphics**: buttons, inputs, icons, meaningful borders, charts, and `:focus-visible` outlines require at least **3:1** contrast against adjacent colors.
- **Color tokens first**: use project/design-system palette and contrast tokens (`@dxtmisha/constructor:ui-scss-color-palette-and-opacity.md`) instead of arbitrary colors or excessive low-opacity overrides on readable foregrounds.
- **Never rely on color alone**: required fields, validation errors, active tabs, and selection states must combine color with text, icons, border thickness, underlines, or semantic ARIA state.

### Zoom, Reflow & Text Spacing (WCAG 1.4.4, 1.4.10, 1.4.12)

- Components must remain usable at **200% browser zoom** and **320 CSS px viewport reflow** without horizontal page scroll, overlapping elements, or clipped text.
- Avoid fixed `px` heights on text containers; prefer relative typography (`rem` / design font classes) and flexible wrapping (`min-width: 0; overflow-wrap: anywhere` or `flexDynamicText` / `wrapAnywhere`).
- Respect text spacing overrides (WCAG 1.4.12: line height `1.5x`, letter spacing `0.12em`, word spacing `0.16em`, paragraph spacing `2x`) without overflow clipping.

### Motion, High Contrast & Media Alternatives

- **Reduced Motion (WCAG 2.3.3)**: support `@media (prefers-reduced-motion: reduce)` (`@include ui.mediaPrefersReducedMotion`) to disable or minimize non-essential animations, auto-scrolling, and loading pulses.
- **Forced Colors / Windows High Contrast**: support `@media (forced-colors: active)` (`@include ui.mediaForcedColors`) and use real CSS `border` / `outline` / `currentColor` rules rather than background-only visual cues.
  - For `selected`, class-based `focus`, `disabled` states and floating surfaces use the standard `ui.forcedColorsSelected` / `ui.forcedColorsFocus` / `ui.forcedColorsDisabled` / `ui.forcedColorsSurface` mixins (`@dxtmisha/styles:scss-responsive-media-container-and-accessibility-mixins.md`).
- **Images, Icons & Media (WCAG 1.1.1, 1.2)**:
  - Informative images/logos: provide concise descriptive `alt` (or `role="img"` + `aria-label`).
  - Decorative icons, spacers, and dividers: apply `aria-hidden="true"` and `alt=""`.
  - Audio/video media (WCAG 1.2): require captions and text transcripts/descriptions.

---

## 3. Operable: Keyboard, Focus & Pointer Ergonomics

### Keyboard Operability (WCAG 2.1.1, 2.1.2)

- Every action available via mouse or touch MUST be operable via keyboard alone:
  - `Tab` / `Shift+Tab`: logical DOM/visual focus order (avoid positive `tabindex > 0`).
  - `Enter` / `Space`: activate buttons, checkboxes, switches, menu items, and custom widgets (`<a>` activates on `Enter`, `<button>` on both `Enter` and `Space`).
  - `ArrowUp` / `ArrowDown` / `ArrowLeft` / `ArrowRight` + `Home` / `End`: navigate inside composite widgets (`tablist`, `menu`, `listbox`, `radiogroup`, `grid`, `slider`) using roving `tabindex` or `aria-activedescendant`.
  - `Escape`: close open modals, drawers, popovers, dropdown menus, and tooltips.
- **No keyboard traps**: users must always be able to move focus away via keyboard (except intentional focus trapping inside an active modal that provides `Escape` / close button exit).

### Focus Visibility, Non-Obscuring & Restoration (WCAG 2.4.7, 2.4.11)

- **Never suppress focus outlines** with `outline: none` or `outline: 0` unless replacing them with an equally clear `:focus-visible` indicator (`>= 3:1` contrast via design outline tokens or CSS outline).
- **Focus Not Obscured (WCAG 2.2 AA 2.4.11)**: ensure sticky headers, footers, cookie banners, or floating toolbars do not completely cover focused elements (`scroll-margin-*`).
- **Overlay Focus Lifecycle**: modals and dialogs must move initial focus inside the dialog, trap focus while open, mark background content `inert` (or `aria-hidden` at the portal boundary), and restore focus to the triggering element on close.

### Touch Target Size, Gestures & Dragging (WCAG 2.2 AA 2.5.1, 2.5.2, 2.5.7, 2.5.8)

- **Minimum Target Size (WCAG 2.2 SC 2.5.8)**: interactive controls (icon buttons, close triggers, checkboxes, pagination buttons, chip actions) must be at least **`24x24` CSS px** (recommended **`44x44px`** for mobile/touch ergonomics), or maintain equivalent spacing between targets.
- **Dragging & Multi-Point Alternatives (WCAG 2.2 SC 2.5.7 / 2.5.1)**: any swipe, pinch, or drag interaction (carousels, range sliders, file reordering, image cropping) MUST offer single-pointer click alternatives (next/prev buttons, stepper buttons, numeric/text inputs) and keyboard controls.
- **Pointer Cancellation (WCAG 2.5.2)**: trigger actions on `click` / `pointerup` rather than `pointerdown` / `mousedown` so users can abort accidental presses.

---

## 4. Understandable: Forms, Errors, Auth & Multilingual

- **Explicit Accessible Labels (WCAG 1.3.1, 3.3.2)**:
  - **NEVER use `placeholder` as the only label** for an input — it disappears on typing and fails contrast/screen-reader rules.
  - Always associate a visible `<label>` (via `for`/`id` or component `label` prop), or provide `aria-label` / `aria-labelledby` when a label is visually hidden.
  - Set HTML `autocomplete` attributes (`name`, `email`, `tel`, `username`, `current-password`, `one-time-code`) on personal/auth inputs (WCAG 1.3.5).
- **Error Identification & Help (WCAG 3.3.1, 3.3.3)**:
  - Display clear, localized error text next to the field (not just a red border).
  - Bind error messages using `aria-invalid="true"` + `aria-errormessage` or `aria-describedby`.
- **Accessible Authentication & Redundant Entry (WCAG 2.2 SC 3.3.7, 3.3.8)**:
  - Never block clipboard paste or password managers in password, email, or OTP fields.
  - Do not require solving cognitive puzzles or reading distorted text without an accessible alternative.
  - Preserve or auto-populate previously entered data across multi-step flows.
- **Timing Controls & Status Notifications (WCAG 2.2.1, 2.2.2)**:
  - Provide controls to pause, dismiss, or extend auto-dismissing notifications, banners, carousels, or session timeouts.
- **Language & Localization (WCAG 3.1.1, 3.1.2)**:
  - Ensure document `lang` and any foreign-language segments have correct `lang` attributes; localize all `aria-label`, `alt`, error texts, and `aria-roledescription` strings via project i18n.

---

## 5. Robust: Semantic HTML First & WAI-ARIA

### Native HTML & Accessible Components First

1. **First Rule of ARIA**: Always prefer native HTML elements (`<button type="button">`, `<a href="...">`, `<input>`, `<select>`, `<label>`, `<nav>`, `<main>`, `<header>`, `<h1>`–`<h6>`, `<table>`) or ready-made accessible UI library components over generic `<div>` / `<span>` elements with `role="..."`.
2. **Never attach click handlers to bare `<div>` / `<span>`**: if a custom interactive element is unavoidable, add the appropriate `role`, `tabindex="0"`, keyboard handlers (`Enter` / `Space`), and ARIA state attributes.
3. **Headings & Landmarks**: maintain a single `<main>` and clear `<header>` / `<nav>` / `<footer>` landmarks; keep heading levels (`<h1>`–`<h6>`) sequential without skipping levels purely for styling (use CSS/typography classes for visual sizing).

### Core ARIA Attributes by Pattern

| Pattern | Required Semantics & ARIA Attributes |
| :--- | :--- |
| **Icon-only button** | `<button type="button">` (or accessible UI button) + localized `aria-label`; decorative inner icon gets `aria-hidden="true"` |
| **Toggle button** | `aria-pressed="true" \| "false"` (or `"mixed"`) |
| **Expandable trigger / dropdown / accordion** | `aria-expanded`, `aria-controls="<targetId>"`, `aria-haspopup="menu" \| "listbox" \| "dialog" \| "true"` |
| **Modal / Dialog / Drawer** | `role="dialog"` (or `<dialog>`), `aria-modal="true"`, `aria-labelledby`, optional `aria-describedby`, `inert` on inactive background |
| **Form field & validation** | `<label>` / `aria-labelledby`, `aria-invalid`, `aria-errormessage` / `aria-describedby`, `aria-required` / `required`, `aria-readonly` |
| **Navigation & Breadcrumbs** | `<nav aria-label="...">` + `aria-current="page"` (or `"step"`) on the active link |
| **Tabs / Listbox / Menu** | `role="tablist"` / `"tab"` / `"tabpanel"` (`aria-selected`, `aria-controls`, `aria-labelledby`), or `role="listbox"` / `"option"` (`aria-activedescendant` or roving `tabindex`) |
| **Live alerts / Snackbars / Toasts** | `role="status"` + `aria-live="polite"` + `aria-atomic="true"` for updates; `role="alert"` / `aria-live="assertive"` only for urgent errors |
| **Loading / Skeleton states** | `aria-busy="true"` + `inert` during active loading (handled automatically by `Skeleton`), `aria-hidden="true"` on decorative placeholders |
| **Sliders, Progress & Sortable Tables** | `aria-valuenow`, `aria-valuemin`, `aria-valuemax`; `aria-sort="ascending" \| "descending" \| "none"` on sortable `<th>` |

### Implementation & SSR Hygiene for Accessibility

- **Keep ARIA reactive and non-conflicting**: derive boolean ARIA states cleanly (e.g., omit `aria-disabled` or set accurately alongside native `disabled`), and avoid conflicting native semantics with redundant `role` overrides.
- **Deterministic SSR-safe IDs**: always generate unique, deterministic IDs (`useId()` or SSR-safe helpers) for `aria-controls`, `aria-labelledby`, `aria-describedby`, and `aria-errormessage` relationships so multiple component instances never collide and SSR hydration never mismatches.

---

## 6. Accessibility Pre-Release Checklist

1. **Keyboard & Focus**: Every control is reachable and operable via keyboard alone; `:focus-visible` ring (`>= 3:1`) is never hidden; modals trap and restore focus and use `inert`.
2. **Semantics & ARIA**: Native tags or accessible UI components are used; icon-only actions have localized `aria-label`; custom states (`expanded`, `selected`, `checked`, `invalid`, `live`, `busy`) update reactively.
3. **Contrast & Color**: Text >= `4.5:1` (`3:1` large), UI borders/icons >= `3:1`; errors/states never rely on color alone.
4. **Zoom, Targets & Motion**: Usable at `200%` zoom and `320px` reflow; targets `>= 24x24px`; drag/swipe gestures have button/keyboard alternatives; `prefers-reduced-motion` and `forced-colors` are respected.
5. **Forms & Media**: Every field has a proper label (never `placeholder`-only) and descriptive text errors; meaningful images have `alt` / `aria-label`, decorative assets have `aria-hidden="true"`.
