---
name: scss-responsive-media-container-and-accessibility-mixins
description: SCSS media mixins mediaMinWidth, mediaMaxWidth, mediaMinMaxWidth, container queries containerMinWidth, containerMaxWidth, mediaPrefersReducedMotion, mediaForcedColors and the state mixins forcedColorsSelected, forcedColorsFocus, forcedColorsSurface, forcedColorsDisabled, forcedColorsStroke, forcedColorsFill. Use whenever building responsive layouts, adaptive components, reduced-motion fallbacks, or forced-colors (high contrast) states of components in CSS/SCSS.
---

# Media & Container Query Mixins (`@dxtmisha/styles`)

Practical guide for responsive viewport breakpoints, `@container` queries, and accessibility media features.

> **Rule**: Never write raw `@media (min-width: ...)` or `@container (...)` queries with hardcoded pixel values. Always use `mediaMinWidth`, `mediaMaxWidth`, `containerMinWidth`, etc., with registered breakpoint names (`sm`, `md`, `lg`, `xl`, `2xl`) so breakpoints stay synchronized across the design system.

---

## 1. Imports

```scss
// Import design properties so registered breakpoints and ui.media(...) are available
@use '@dxtmisha/d1/ui-properties' as ui;
```

---

## 2. Mixins & Function Reference

| Mixin / Function | Output / Behavior |
|---|---|
| `ui.media($width)` | Resolves registered breakpoint width for the active design |
| `ui.mediaMinWidth($width)` | `@media screen and (min-width: media($width))` |
| `ui.mediaMaxWidth($width)` | `@media screen and (max-width: media($width) - 1)` |
| `ui.mediaMinMaxWidth($min, $max)` | `@media screen and (min-width: media($min)) and (max-width: media($max) - 1)` |
| `ui.mediaPrefersReducedMotion` | `@media (prefers-reduced-motion: reduce)` |
| `ui.mediaForcedColors` | `@media (forced-colors: active)` (Windows High Contrast) |
| `ui.forcedColorsSelected` | Forced colors: solid `Highlight` outline for the selected state |
| `ui.forcedColorsFocus` | Forced colors: dashed `CanvasText` outline for a focus state set by a class |
| `ui.visuallyHidden` | Hides an element visually while screen readers still announce it |
| `ui.forcedColorsSurface` | Forced colors: solid `CanvasText` outline around a floating surface |
| `ui.forcedColorsDisabled` | Forced colors: `GrayText` color and no state outline for the disabled state |
| `ui.forcedColorsStroke($color: CanvasText)` | Forced colors: system color for an SVG stroke |
| `ui.forcedColorsFill($color: CanvasText)` | Forced colors: system background for a shape drawn only by it |
| `ui.containerMinWidth($width)` | `@container (min-width: media($width))` |
| `ui.containerMaxWidth($width)` | `@container (max-width: media($width) - 1)` |
| `ui.containerMinMaxWidth($min, $max)` | `@container (min-width: media($min)) and (max-width: media($max) - 1)` |

---

## 3. Viewport Media Queries (`mediaMinWidth`, `mediaMaxWidth`, `mediaMinMaxWidth`)

```scss
@use '@dxtmisha/d1/ui-properties' as ui;

.my-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--d1-sys-spacing-sm);

  // Mobile-first: >= md
  @include ui.mediaMinWidth('md') {
    grid-template-columns: repeat(2, 1fr);
    gap: var(--d1-sys-spacing-md);
  }

  // Range: >= md and < xl
  @include ui.mediaMinMaxWidth('md', 'xl') {
    padding-inline: var(--d1-sys-spacing-lg);
  }

  // Below sm (< sm)
  @include ui.mediaMaxWidth('sm') {
    gap: var(--d1-sys-spacing-xs);
  }
}
```

---

## 4. Container Queries (`containerMinWidth`, `containerMaxWidth`, `containerMinMaxWidth`)

```scss
@use '@dxtmisha/d1/ui-properties' as ui;

.my-card-wrapper {
  container-type: inline-size;
}

.my-card {
  display: flex;
  flex-direction: column;

  @include ui.containerMinWidth('sm') {
    flex-direction: row;
    align-items: center;
  }

  @include ui.containerMaxWidth('sm') {
    padding: var(--d1-sys-spacing-sm);
  }
}
```

---

## 5. Accessibility Media Features (`mediaPrefersReducedMotion`, `mediaForcedColors`)

```scss
@use '@dxtmisha/d1/ui-properties' as ui;

.my-animated-banner {
  transition: transform var(--d-sys-transitionDuration-standard) var(--d-sys-transitionFunction-standard);

  // Disable motion for users who prefer reduced motion
  @include ui.mediaPrefersReducedMotion {
    transition: none;
    animation: none;
  }
}
```

---

## 6. Component States in Forced Colors (`forcedColors*`)

In forced colors the browser removes backgrounds, gradients and shadows, so a state shown only by them disappears. Use the standard mixins instead of writing outlines by hand; each one already contains the `forced-colors` media query, so **do not wrap them in `mediaForcedColors`**.

| Mixin | Where to include |
|---|---|
| `ui.forcedColorsSelected` | Selected state (`&--selected`) |
| `ui.forcedColorsFocus` | Focus state set by a class (`&--focus`); a native `:focus-visible` ring does not need it |
| `ui.forcedColorsDisabled` | Disabled state (`&--disabled`) |
| `ui.forcedColorsSurface` | Body of a floating surface (window, popup) |
| `ui.forcedColorsOutline($style, $color)` | Base of the mixins above, for a new state |
| `ui.forcedColorsStroke($color)` | SVG arcs and lines (spinner); the browser keeps the authored `stroke` |
| `ui.forcedColorsFill($color)` | Bars and dots made of a background only (linear progress); `GrayText` for the track |

```scss
@use '@dxtmisha/styles/properties' as ui;

@mixin mixinMyItem {
  &--selected {
    @include ui.forcedColorsSelected;
  }

  &--disabled {
    @include ui.forcedColorsDisabled;
  }

  // Last, so that focus on a selected or disabled item stays visible
  &--focus {
    @include ui.forcedColorsFocus;
  }
}
```

- **Indicator pseudo-element**: a positioned `::before`/`::after` covering the element paints over its outline. Include the same mixin on the pseudo-element too (see `TabItem/style.scss`).
- **Width**: `2px` by default; change it with the `--sys-forced-outline-width` variable, not by overriding the outline.
- **Values**: declarations use `!important`, so theme styles do not override the system colors.
