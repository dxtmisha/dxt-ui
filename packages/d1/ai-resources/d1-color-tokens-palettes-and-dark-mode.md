---
name: d1-color-tokens-palettes-and-dark-mode
description: Reference @dxtmisha/d1 color tokens (--d1-sys-palette-*, --d1-sys-background-*, --d1-sys-opacity-*), dark mode (.d1-dark), dynamic palettes (.d1-palette--*), and ready-made utility classes. General color & SCSS mixin rules live in @dxtmisha/styles. Use when choosing or applying colors, palettes, opacity, or dark mode with D1 tokens and utility classes in components of @dxtmisha/d1.
---

# Colors, Palettes & Utility Classes (`@dxtmisha/d1`)

D1-specific color tokens, dynamic palette/dark-mode scopes, and utility classes.

> **Core Color & Mixin Rules (`@dxtmisha/styles`)**:
> All general SCSS color rules — decoupled opacity (`colorOpacity`, `backgroundOpacity`, `borderOpacity`, `outlineOpacity`), dynamic palette mixins (`paletteColor`, `paletteBackground`, `paletteBorder`, `paletteStroke`, `paletteFill`), SVG `stroke`/`fill`, `gradient` overlays, `*AsColor`, `borderByFilter`, and focus-ring rules — are defined in `@dxtmisha/styles:scss-color-palette-opacity-and-border-mixins.md`.

---

## 1. D1 Imports & Token Pairing

```scss
@use '@dxtmisha/d1/ui-properties' as ui;

.my-d1-card {
  // Pass D1 RGB triple palette tokens into @dxtmisha/styles mixins
  @include ui.backgroundColor(#{var(--d1-sys-palette-surface)});
  @include ui.backgroundOpacity(#{var(--d1-sys-opacity-surface-high)});
  @include ui.color(#{var(--d1-sys-palette-onSurface)});
  @include ui.colorOpacity(#{var(--d1-sys-opacity-surface-high)});

  border-style: solid;
  border-width: var(--d1-sys-spacing-outline);
  @include ui.borderColor(#{var(--d1-sys-palette-outline)});
  @include ui.borderOpacity(#{var(--d1-sys-opacity-outline)});
}

// Custom D1 palette scope using a D1 ref palette token
.my-brand-scope {
  @include ui.palette(#{var(--d1-ref-palette-emerald-500)});
}
```

---

## 2. Ready-Made Utility Classes (`@dxtmisha/d1`)

- **Palettes & Dark Mode**: `.d1-palette--red`, `.d1-palette--orange`, `.d1-palette--amber`, `.d1-palette--emerald`, `.d1-palette--blue`, `.d1-palette--slate`, etc. (scopes `--sys-palette` and `--d1-palette-basic50..950` for child elements); `.d1-dark` enables dark theme tokens (and `--d1-palette-dark50..950` inside `.d1-dark .d1-palette--*`).
- **Text**: `.d1-color--{primary, warning, success, error}` (plus `*Medium`), `.d1-color--primaryVariant`, `.d1-color--{onPrimary, onSurface, inverseOnPrimary}` (plus `*Medium` and `*Disabled`), and `.d1-color--palette` (supported with `primary`, `primaryMedium`, `primaryVariant`, `onSurface`, `onSurfaceMedium`, `onSurfaceDisabled`).
- **Background**: `.d1-background--primary`, `.d1-background--primaryVariant`, `.d1-background--surface`, `.d1-background--error`, `.d1-background--warning`, `.d1-background--success`, `.d1-background--inversePrimary`, `.d1-background--inversePrimaryVariant`, `.d1-background--inverseSurface`, and `.d1-background--palette`.
- **Border**: `.d1-border--primary`, `.d1-border--primaryBold`, `.d1-border--primaryMuted`, `.d1-border--error`, `.d1-border--errorBold`, `.d1-border--outline`, `.d1-border--outlineBold`, `.d1-border--outlineVariant`, `.d1-border--outlineVariantBold`, and `.d1-border--palette`.
- **Outline**: `.d1-outline--sm` (`2px`), `.d1-outline--md` (`4px`), `.d1-outline--lg` (`8px`).

---

## 3. D1 System Palette, Background & Opacity Tokens

- `--d1-sys-palette-*` *(RGB triples — pass to `@dxtmisha/styles` mixins)*: `primary`, `primaryVariant`, `warning`, `success`, `error`, `surface`, `onPrimary`, `onSurface`, `outline`, `outlineVariant`, `scrim`, `inversePrimary`, `inversePrimaryVariant`, `inverseSurface`, `inverseOnPrimary`, `inverseOnSurface`, `shadow`.
- `--d1-sys-background-*` *(ready `rgb(...)` elevation surfaces, reactive to `.d1-dark`)*: `0`, `1`, `2`, `3`, `4`, `5`.
- `--d1-sys-color-*` *(ready `rgba(...)` state & semantic colors)*: `{primary, primaryVariant, warning, success, error, surface, onPrimary, onSurface}-{high, medium, disabled}`, `focus`, `hover`, `pressed`, `dragged`, `selected`, `disabled`, `outline`, `scrim`.
- `--d1-sys-opacity-*`: `primary-high`, `primary-medium`, `primary-disabled`, `surface-high`, `surface-medium`, `surface-disabled`, `focus`, `hover`, `pressed`, `dragged`, `overlay`, `selected`, `disabled`, `outline`, `outlineMedium`, `scrim`.
