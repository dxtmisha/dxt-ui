---
name: scss-color-palette-opacity-and-border-mixins
description: SCSS color mixins color, backgroundColor, paletteColor, paletteBackground, paletteBorder, borderColor, outlineColor, gradient, stroke, fill, colorContrast with decoupled opacity. Use whenever writing CSS/SCSS colors, surfaces, theme palettes, borders, dividers, or focus outlines.
---

# Color, Palette & Opacity Mixins (`@dxtmisha/styles`)

Practical guide for applying tokenized colors, decoupled opacities, dynamic palettes, borders, and focus outlines in `@dxtmisha/styles`.

> **Strict Rule**: Never hardcode `#hex`, `rgb()`, `rgba()`, or use `background:` / `border:` / `outline:` CSS shorthands with color variables. Always use `@dxtmisha/styles` mixins so colors stay decoupled from opacity and react to theme/palette scopes.

---

## 1. Imports

```scss
// Full SCSS mixins, functions, and utilities
@use '@dxtmisha/styles' as ui;

// Or, instead of the line above, only design system properties and variables:
// @use '@dxtmisha/styles/properties' as ui;
```

---

## 2. Static vs Palette Mixins (`color.scss`)

| Target | Static Mixin (fixed RGB token) | Dynamic Palette Mixin (reacts to `--sys-palette*`) | Opacity Mixin |
|---|---|---|---|
| Text / custom prop | `ui.color($c, $op, $imp, $prop)` | `ui.paletteColor($c)` | `ui.colorOpacity($op)` |
| Background | `ui.backgroundColor($c, $op, $imp, $prop)` | `ui.paletteBackground($c)` | `ui.backgroundOpacity($op)` |
| Gradient overlay | `ui.gradient($c, $op, $imp)` | `ui.paletteGradient($c)` | `ui.gradientOpacity($op)` |
| Border | `ui.borderColor($c, $op, $imp)` | `ui.paletteBorder($c)` | `ui.borderOpacity($op)` |
| Outline | `ui.outlineColor($c, $op, $imp)` | — (`ui.outlineAsColor`) | `ui.outlineOpacity($op)` |
| Text on an unknown surface | `ui.colorContrast($surface, $important)`: black or white by the surface lightness | — | — |
| SVG stroke / fill | `ui.stroke($c, $op)` / `ui.fill($c, $op)` | `ui.paletteStroke($c)` / `ui.paletteFill($c)` | `ui.strokeOpacity($op)` / `ui.fillOpacity($op)` |

---

## 3. Text Colors, Custom Properties & SVG (`color`, `stroke`, `fill`)

Pass RGB triple CSS variables (`#{var(--...)}`) and control alpha independently via `*Opacity`:

```scss
@use '@dxtmisha/styles' as ui;

// 1. Static surface text with semantic opacity tiers
.my-title {
  @include ui.color(#{var(--sys-palette-onSurface)});
  @include ui.colorOpacity(#{var(--sys-opacity-surface-high)});
}

.my-caption {
  @include ui.color(#{var(--sys-palette-onSurface)});
  @include ui.colorOpacity(#{var(--sys-opacity-surface-medium)});
}

// 2. Dynamic palette binding (reacts to parent palette overrides)
.my-button {
  @include ui.paletteColor(#{var(--sys-palette-onPrimary)});

  &--secondary {
    @include ui.paletteColor(#{var(--sys-palette-primary)});
  }
}

// 3. Any CSS color property via $propertyName
.my-input {
  @include ui.color(#{var(--sys-palette-primary)}, null, false, 'caret-color');
  @include ui.color(#{var(--sys-palette-primary)}, null, false, 'accent-color');
}

// 4. SVG stroke & fill
.my-icon {
  @include ui.stroke(#{var(--sys-palette-primary)});
  @include ui.strokeOpacity(#{var(--sys-opacity-primary-high)});
  @include ui.fill(none);

  &--dynamic {
    @include ui.paletteStroke(#{var(--sys-palette-primary)});
    @include ui.paletteFill(#{var(--sys-palette-surface)});
  }
}
```

---

## 4. Backgrounds & State Gradients (`backgroundColor`, `paletteBackground`, `gradient`)

```scss
@use '@dxtmisha/styles' as ui;

// 1. Static surface & scrim overlays
.my-card {
  @include ui.backgroundColor(#{var(--sys-palette-surface)});
  @include ui.backgroundOpacity(#{var(--sys-opacity-surface-high)});
}

.my-overlay {
  @include ui.backgroundColor(#{var(--sys-palette-scrim)});
  @include ui.backgroundOpacity(#{var(--sys-opacity-scrim)});
}

// 2. Dynamic palette background (use paletteBackground, not paletteBackgroundColor)
.my-badge {
  @include ui.paletteBackground(#{var(--sys-palette-primary)});
  @include ui.backgroundOpacity(#{var(--sys-opacity-primary-high)});

  &--subtle {
    @include ui.paletteBackground(#{var(--sys-palette-primary)});
    @include ui.backgroundOpacity(#{var(--sys-opacity-overlay)});
  }
}

// 3. Interactive hover / focus state layers via gradient overlay
.my-list-item {
  @include ui.gradient(#{var(--sys-palette-primary)});
  @include ui.gradientOpacity(0);

  @include ui.hover {
    @include ui.gradientOpacity(#{var(--sys-opacity-hover)});
  }

  @include ui.focus {
    @include ui.gradientOpacity(#{var(--sys-opacity-focus)});
  }
}

// 4. Background size without repeat
.my-cover {
  @include ui.backgroundSize(cover); // background-size: cover; background-repeat: no-repeat;
}
```

---

## 5. Borders, Dividers & Outlines (`borderColor`, `paletteBorder`, `outlineColor`)

> **Forced colors**: outlines of component states are set by the `ui.forcedColors*` mixins, not by these color mixins; see `@dxtmisha/styles:scss-responsive-media-container-and-accessibility-mixins.md`.

Declare `border-style` / `border-width` (and `outline-style` / `outline-width`) separately from color and opacity; always use `:focus-visible` (`>= 3:1` contrast) for focus rings:

```scss
@use '@dxtmisha/styles' as ui;

// 1. Standard container border
.my-panel {
  border-style: solid;
  border-width: 1px;
  @include ui.borderColor(#{var(--sys-palette-outline)});
  @include ui.borderOpacity(#{var(--sys-opacity-outline)});
}

// 2. Dynamic palette border (use paletteBorder, not paletteBorderColor)
.my-outline-button {
  box-sizing: border-box;

  @include ui.absoluteAfter(0) {
    border-style: solid;
    border-width: 1px;
    @include ui.paletteBorder(#{var(--sys-palette-primary)});
    @include ui.borderOpacity(#{var(--sys-opacity-outline)});
    border-radius: inherit;
  }

  &:hover::after {
    @include ui.borderOpacity(#{var(--sys-opacity-primary-high)});
  }
}

// 3. Horizontal divider & filter-based border for irregular shapes
.my-divider {
  border: none;
  border-top-style: solid;
  border-top-width: 1px;
  @include ui.borderColor(#{var(--sys-palette-outline)});
  @include ui.borderOpacity(#{var(--sys-opacity-outline)});
}

.my-cutout {
  @include ui.borderByFilter(#{var(--sys-palette-outline)}, 1px);
}

// 4. Accessible focus ring
.my-interactive {
  outline: none;

  &:focus-visible {
    outline-style: solid;
    outline-width: 4px;
    outline-offset: 2px;
    @include ui.outlineColor(#{var(--sys-palette-primary)});
    @include ui.outlineOpacity(#{var(--sys-opacity-focus)});
  }

  &--match-text:focus-visible {
    @include ui.outlineAsColor;
  }
}
```

---

## 6. Inheriting Current Color (`*AsColor`) & Custom Palettes (`palette`)

```scss
@use '@dxtmisha/styles' as ui;

// Reuse current ui.color() + ui.colorOpacity() across background, border, and outline
.my-chip {
  @include ui.color(#{var(--sys-palette-primary)});
  @include ui.colorOpacity(#{var(--sys-opacity-primary-high)});
  @include ui.borderAsColor;
  @include ui.backgroundAsColor;
  @include ui.backgroundOpacity(#{var(--sys-opacity-overlay)});
}

// Define a custom palette scope (sets --sys-palette RGB triple or maps --sys-palette-var)
.my-brand-scope {
  @include ui.palette(#10b981);
  @include ui.paletteVar(#{var(--sys-palette-primary)});
}

// Bind text color directly to the current palette and reset palette opacities
.my-palette-text {
  @include ui.initPalette;
  @include ui.colorAsPalette;
}
```
