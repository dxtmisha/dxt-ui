---
name: ui-scss-color-palette-and-opacity
description: Color, palette, and opacity rules for SCSS, Vue style blocks, and properties.json — `paletteBackground`, `paletteColor`, `paletteBorder`, `backgroundColor`, `color`, `*Opacity` mixins. Use when styling constructor-based UI components with palette or opacity tokens rather than hardcoded HEX/RGB.
---

# UI Color, Palette & Opacity Styling Guide

System color, palette, and decoupled opacity rules for SCSS, Vue `<style lang="scss">`, and `properties.json` in `@dxtmisha/constructor` and derivative UI libraries.

> **Core Rule:** NEVER use hardcoded HEX, RGB, or `rgba()` values in UI components. All colors and opacities must use `@dxtmisha/styles` mixins or design tokens.

---

## 1. Palette vs Static Color Tokens

- **Dynamic Palettes (`palette*`)**: A palette mixin or `properties.json` key (e.g. `paletteBackground`) routes the color through CSS variables bound to a base density weight (such as `basic600` / `dark200`). When a parent container changes theme (e.g. `<div class="<design>-palette <design>-palette--yellow">`) or dark mode (`<design>-dark`), the component recolors automatically while preserving contrast, with zero CSS overrides.
- **When to use Palettes**: Use for primary visual elements (backgrounds, accent text, borders, icons) that should adapt when the container palette or component `palette` prop changes.
- **When NOT to use Palettes**: Do not use palettes for elements that must keep a fixed semantic role regardless of container palette (e.g. `onPrimary` text on top of a primary button should use a static color token such as `{sys.palette.onPrimary}` to guarantee contrast).

---

## 2. SCSS Mixins (`.scss` and Vue `<style lang="scss">`)

These rules apply strictly to all `.scss` files and all `<style lang="scss">` blocks in Vue components.

### Required Imports

- **In UI libraries / app components**: `@use '@<scope>/<design>/ui-properties' as ui;` (provides mixins plus `ui.v('?sys.*')` and registered `$designsPalette` mappings).
- **Inside `@dxtmisha/constructor` styles**: `@use '@dxtmisha/styles/properties' as ui;` (supports `ui.v('??...')` component tokens and `ui.v('?...')` system tokens).
- **Standalone style utilities**: `@use '@dxtmisha/styles' as ui;`.

> **Argument Format:** Always pass a CSS `var(...)` expression (`#{var(--<design>-sys-palette-primary)}` or `ui.v('?sys.palette.primary')`) to color and palette mixins — **never** pass a bare variable-name string like `'--sys-palette-primary'` without `var(...)`.

### Dynamic Palette Mixins (Theme-Adaptive)

Use when the element must adapt to the parent container's palette:

```scss
@use '@scope/acme-ui/ui-properties' as ui;

.my-card {
  @include ui.paletteBackground(ui.v('?sys.palette.primary'));
  @include ui.paletteColor(#{var(--acme-sys-palette-onPrimary)});
  @include ui.paletteBorder(#{var(--acme-sys-palette-outline)});
}
```

- `paletteBackground($color)` — Sets `background-color` via palette routing.
- `paletteColor($color)` — Sets `color` via palette routing.
- `paletteBorder($color)` — Sets `border-color` via palette routing.
- `paletteOutline($color)` — Sets `outline-color` via palette routing.
- `paletteFill($color)` / `paletteStroke($color)` — Sets SVG `fill` / `stroke` via palette routing.
- `paletteGradient($color)` — Sets `background-image` linear-gradient via palette routing.
- `palette($color)` / `paletteVar($color)` / `colorAsPalette()` — Sets base `--sys-palette`, `--sys-palette-var`, or binds text color to `--sys-palette-color`.

### Static Color & Opacity Mixins (Fixed System Colors)

Colors are stored as RGB channel triples, while opacity is decoupled into a separate `--sys-*-opacity` channel. Pass opacity as the second argument (`$opacity`) or via `*Opacity(...)`:

```scss
@use '@scope/acme-ui/ui-properties' as ui;

.my-surface {
  @include ui.backgroundColor(ui.v('?sys.palette.surface'), ui.v('?sys.opacity.primary.high'));
  @include ui.color(ui.v('?sys.palette.onSurface'), ui.v('?sys.opacity.surface.medium'));

  border-style: solid;
  border-width: ui.v('?sys.spacing.outline');
  @include ui.borderColor(ui.v('?sys.palette.outline'), ui.v('?sys.opacity.border'));

  &:focus-visible {
    outline-style: solid;
    outline-width: ui.v('?ref.spacing.1');
    @include ui.outlineColor(ui.v('?sys.palette.primary'), ui.v('?sys.opacity.focus'));
  }
}
```

- **Color mixins**: `color($color, $opacity?, $important?)`, `backgroundColor(...)`, `borderColor(...)`, `outlineColor(...)`, `gradient(...)`, `fill(...)`, `stroke(...)`, `borderByFilter($color, $width?)`.
- **Opacity mixins**: `colorOpacity($opacity, $important?, $init?)`, `backgroundOpacity(...)`, `borderOpacity(...)`, `outlineOpacity(...)`, `gradientOpacity(...)`, `fillOpacity(...)`, `strokeOpacity(...)`.
- **Special values**: `'init'` re-applies the property from current `--sys-*` variables (e.g. `@include ui.gradientOpacity(ui.v('?sys.opacity.hover')); @include ui.gradient('init');`), and `'as-color'` on `backgroundColor`, `borderColor`, or `outlineColor` inherits `--sys-color` and `--sys-color-opacity`.
- **Outlines**: Use `paletteOutline(...)` (or `"palette-outline"` in `properties.json`) for theme-adaptive focus rings, and `outlineColor(...)` with `outlineOpacity(...)` for fixed semantic outlines (such as `error` or `success`).

---

## 3. Component Configuration (`properties.json`)

When configuring UI properties in JSON, use semantic tokens and component modification keys (`~variant`, `#subElement`, and `"@@palette": "{palette}"` to generate palette variants and the `palette` prop).

### Palette Keys (Theme-Adaptive)

- `"palette-background": "{sys.palette.primary}"`
- `"palette-color": "{sys.palette.primary}"`
- `"palette-border": "{sys.palette.primary}"`
- `"palette-outline": "{sys.palette.primary}"`
- `"palette-fill": "{sys.palette.primary}"`
- `"palette-stroke": "{sys.palette.primary}"`
- `"palette-gradient": "{sys.palette.primary}"`
- `"palette"` / `"palette-var"` — Sets palette base or var context.
- `"@@palette": "{palette}"` — Generates palette modifier classes for the component.

### Static, Opacity & Reference Keys

- `"background-color": "{sys.palette.surface}"` / `"background-opacity": "{sys.opacity.primary.high}"`
- `"color": "{sys.palette.onSurface}"` / `"color-opacity": "{sys.opacity.surface.high}"`
- `"border-color": "{sys.palette.outline}"` (or `"as-color"`) / `"border-opacity": "{sys.opacity.border}"`
- `"outline-color": "{sys.palette.primary}"` / `"outline-opacity": "{sys.opacity.outline}"`
- `"gradient": "var(--sys-color)"` / `"gradient-opacity": "{sys.opacity.hover}"`
- `"fill"` / `"fill-opacity"`, `"stroke"` / `"stroke-opacity"`

### Common Semantic Tokens

- **Colors (`sys.palette.*`)**: `primary`, `primaryVariant`, `onPrimary`, `surface`, `onSurface`, `outline`, `outlineVariant`, `warning`, `success`, `error`, `scrim`, `inversePrimary`, `inverseSurface`, `inverseOnPrimary`, `inverseOnSurface`.
- **Opacities (`sys.opacity.*`)**: `hover`, `focus`, `pressed`, `selected`, `disabled`, `overlay`, `border` (borders), `outline` (focus rings), `scrim`, `primary.high` / `medium` / `disabled`, `surface.high` / `medium` / `disabled`.

### State Opacity Example

Always use opacity tokens for states (`hover`, `focus`, `active`, `disabled`) instead of changing the base color token:

```json
{
  "gradient": "var(--sys-color)",
  "gradient-opacity": "0",
  "focus": { "gradient-opacity": "{sys.opacity.focus}" },
  "hover": { "gradient-opacity": "{sys.opacity.hover}" },
  "active": { "gradient-opacity": "{sys.opacity.pressed}" },
  "disabled": {
    "color": "{sys.palette.onSurface}",
    "color-opacity": "{sys.opacity.surface.disabled}",
    "background-color": "{sys.palette.onSurface}",
    "background-opacity": "{sys.opacity.disabled}"
  },
  "@@palette": "{palette}"
}
```

---

## 4. Strict Rules & Prohibitions

1. **No direct CSS color properties**: Do not write `color:`, `background-color:`, `border-color:`, or `outline-color:` directly in SCSS or Vue styles (except `transparent` or `inherit`; use `backgroundColor(transparent)` when mixing with system styles).
2. **No CSS color shorthands**: Never use `background:`, `border:`, or `outline:` shorthands with color values — they overwrite `--sys-*` variables, gradients, and decoupled opacity. Declare `-style`, `-width`, and the color mixin separately.
3. **Do not confuse `palette*` and static tokens**: Use `palette*` mixins/keys only when the element should adapt to parent palette changes; otherwise use static mixins/keys.
4. **No manual theme or dark-mode CSS overrides**: Never write `.<design>-palette--red .btn { ... }` or `.<design>-dark .btn { ... }`. System tokens and `palette*` mixins handle both palettes and dark mode automatically.
5. **Do not merge RGB and opacity**: Always control opacity via `*Opacity(...)` mixins, the second `$opacity` mixin argument, or `*-opacity: "{sys.opacity.*}"` in `properties.json`.
6. **No hardcoded density weights**: Never hardcode numeric shade weights (e.g. `600`). Always use semantic token names (`primary`, `surface`, `error`, etc.).
