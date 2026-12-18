---
name: d1-design-token-resolution-and-transitions
description: Resolve @dxtmisha/d1 design tokens via ui.v('?...') and CSS variables, enforce sys-first vs ref-fallback priority rules, and inspect transition (--d-sys-transition*), shade (--d1-sys-shade-*), and all reference (--d1-ref-*, --d-ref-*) tokens. Use when resolving token paths, choosing fallback ref.* scales, or applying transitions.
---

# Design Tokens Guide (`@dxtmisha/d1`)

Token resolution rules (`ui.v(...)`), `sys.*` vs `ref.*` priority, transition/shade tokens, and the `--d1-ref-*` fallback catalog for `@dxtmisha/d1`.

> Tokens flow in tiers: **`ref.*`** (raw scales in `src/media/tokens/ref/`) -> **`sys.*`** (semantic intent in `src/media/tokens/sys/`) -> **`layout.*`** (responsive page/grid variables in `src/media/tokens/layout.json`).

---

## 1. Resolving Tokens (`ui.v(...)` & Priority Rules)

```scss
@use '@dxtmisha/d1/ui-properties' as ui;

.my-card {
  // 1. Resolve d1 tokens via ui.v('?...') or var(--d1-...)
  border-radius: ui.v('?sys.rounded.md'); // -> var(--d1-sys-rounded-md)

  // 2. ui.v('?...') prepends `--d1-`; for `--d-*` transition tokens use `d.*` or `var(--d-...)`
  transition: background-color var(--d-sys-transitionDuration-standard) var(--d-sys-transitionFunction-standard);

  // 3. Fall back to `--d1-ref-*` ONLY when no `sys.*` / `layout.*` token fits
  max-width: var(--d1-ref-spacing-128); // 32rem (no sys token for container max-width)
}
```

1. **Always use `--d1-sys-*` / `--d-sys-*` / `--d1-layout-*` / `--d1-grid-*` first**:
   - System tokens carry semantic intent and automatically adapt to `.d1-dark`, `.d1-palette--*`, and responsive breakpoints (`md`, `lg`, `xl`).
2. **Use `--d1-ref-*` / `--d-ref-*` ONLY as fallback**:
   - Custom widths / heights / max-widths (`var(--d1-ref-spacing-64)`, `calc(var(--d1-ref-spacing-px) * 280)`), screen widths (`var(--d1-ref-screen-md)`), or exact non-semantic steps (`var(--d1-ref-spacing-7)`).
3. **Never use `ref` for themeable semantics**:
   - Never pass `--d1-ref-palette-*` directly for surfaces, text, or borders when `--d1-sys-palette-*` or `--d1-sys-background-*` applies — `ref` palette tokens do not switch in `.d1-dark` or `.d1-palette--*`.

---

## 2. Where to Find System Tokens (`--d1-sys-*`, `--d1-layout-*`, `--d1-grid-*`)

- **Colors, palettes, backgrounds, opacity**: `@dxtmisha/d1/ai-resources/d1-color-tokens-palettes-and-dark-mode.md`
- **Sizes, spacing, rounding, layout & grid**: `@dxtmisha/d1/ai-resources/d1-sizing-spacing-grid-and-border-radius-tokens.md`
- **Typography & breakpoints**: `@dxtmisha/d1/ai-resources/d1-typography-responsive-breakpoints-and-utilities.md`
- **Elevation, shadows, blur & z-index**: `@dxtmisha/d1/ai-resources/d1-elevation-shadow-blur-and-z-index-tokens.md`
- **Entry points, root classes (`.d1-main`, `.d1-dark`, `.d1-palette--*`) & fonts**: `@dxtmisha/d1/ai-resources/d1-vite-vue-app-setup-themes-and-fonts.md`

---

## 3. Transitions & Shade Indices (`--d-sys-*`, `--d1-sys-shade-*`)

- **Transitions (`--d-sys-*` — note the `--d-` prefix)**:
  - **Durations**: `--d-sys-transitionDuration-standard` (`150ms`), `xs` (`45ms`), `sm` (`100ms`), `md-open` (`250ms`), `md-close` (`200ms`), `lg-open` (`300ms`), `lg-close` (`250ms`), `axis` (`300ms`), `container-open` (`300ms`), `container-close` (`250ms`), `fade-enter` (`150ms`), `fade-exit` (`75ms`), `fade-through` (`300ms`)
  - **Easing functions**: `--d-sys-transitionFunction-linear`, `standard`, `emphasized`, `acceleration`, `deceleration`
- **Palette shade indices (`--d1-sys-shade-*` & `--d1-sys-shade-dark-*`)**:
  `primary`, `primaryVariant`, `surface`, `onPrimary`, `onSurface`, `outline`, `outlineVariant`, `scrim`, `inversePrimary`, `inversePrimaryVariant`, `inverseSurface`, `inverseOnPrimary`, `inverseOnSurface`, `shadow`

---

## 4. Reference Variables (`--d1-ref-*`, `--d-ref-*`) — Fallback Only

All `:root` reference tokens are defined in `src/styles/Ui/vars.scss`. Use only when `sys.*` / `layout.*` does not provide the needed dimension or value:

- **Spacing (`--d1-ref-spacing-*`)**:
  - `rem` scale (`1` = `0.25rem` / `4px`): `0`, `1`..`28` (step `1`), `32`, `36`, `40`, `44`, `48`, `52`, `56`, `60`, `64`, `68`, `72`, `76`, `80`, `84`, `88`, `92`, `96`, `112`, `128`, `160`, `192`, `256`, `320`, `384`, `448`, `512`, `640`, `768`, `896`, `1024`, `1280`, `1536`, `2048`, `2560`, `3072`, `3584`, `4096`
  - `px` scale: `px` (`1px`), `2px`, `4px`, `6px`, `8px`, `10px`, `12px`, `16px`, `20px`, `24px`
- **Screens (`--d1-ref-screen-*`)**: `sm` (`640px`), `md` (`768px`), `lg` (`1024px`), `xl` (`1280px`), `2xl` (`1536px`)
- **Blur (`--d1-ref-blur-*`)**: `0`, `2`, `4`, `8`, `16`, `24`, `32`, `40`, `48`, `56`, `64`, `72`, `80`, `88`, `96` (`blur(0)` .. `blur(9.6px)`)
- **Font family**: `--d1-ref-font-family-roboto` (`Roboto`)
- **Font size (`--d1-ref-font-size-*`)**: `10`, `11`, `12`, `14`, `16`, `18`, `20`, `22`, `24`, `26`, `28`, `32`, `36`, `40`, `45`, `57`, `64`, `72` (`px`)
- **Font weight (`--d1-ref-font-weight-*`)**: `300`, `400`, `500`, `600`
- **Line height (`--d1-ref-lineHeight-*`)**: `16`, `20`, `24`, `28`, `32`, `36`, `40`, `44`, `48`, `52`, `60`, `64` (`px`)
- **Letter spacing (`--d1-ref-letterSpacing-*`)**: `0`, `10`, `15`, `20`, `25`, `30`, `35`, `40`, `50`, `60` (`0.1px`..`0.6px`), `m10`, `m15`, `m20`, `m25`, `m30` (`-0.1px`..`-0.3px`)
- **Opacity (`--d1-ref-opacity-*`)**: `0`, `2`, `4`, `6`, `8`, `10`, `12`, `16`, `20`, `24`, `28`, `32`, `36`, `40`, `44`, `48`, `52`, `64`, `72`, `80`, `88`, `92`, `96`, `100` (`0`..`1`)
- **Z-index (`--d1-ref-index-*`)**: `0` (`0`), `1`..`10` (`100`..`1000`)
- **Shadows (`--d1-ref-shadow-*`, `--d1-ref-shadow-dark-*`)**: `0`..`7` (dark: `1`..`7`)
- **Shade (`--d1-ref-shade-*`)**: `50`, `100`, `200`, `300`, `400`, `500`, `600`, `700`, `800`, `900`, `950`
- **Palettes (`--d1-ref-palette-<color>-<shade>`)**:
  - Colors: `red`, `orange`, `amber`, `yellow`, `lime`, `green`, `emerald`, `teal`, `cyan`, `sky`, `blue`, `indigo`, `violet`, `purple`, `fuchsia`, `pink`, `rose`, `slate`, `gray`, `zinc`, `neutral`, `stone`, `black`, `white`
  - Shades: `50`, `100`, `200`, `300`, `400`, `500`, `600`, `700`, `800`, `900`, `950`
- **Transitions (`--d-ref-*` — note the `--d-` prefix)**:
  - `--d-ref-transitionDuration-1..8` (`45ms`, `75ms`, `100ms`, `150ms`, `200ms`, `250ms`, `280ms`, `300ms`)
  - `--d-ref-transitionFunction-{linear, e0i80, e40i0, e40i80, e40i40}`
