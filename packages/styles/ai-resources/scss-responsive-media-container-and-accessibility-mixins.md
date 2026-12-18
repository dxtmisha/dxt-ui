---
name: scss-responsive-media-container-and-accessibility-mixins
description: Write responsive viewport @media breakpoints, @container queries, reduced-motion overrides, and Windows High Contrast rules via media, mediaMinWidth, mediaMaxWidth, mediaMinMaxWidth, containerMinWidth, containerMaxWidth, containerMinMaxWidth, mediaPrefersReducedMotion, and mediaForcedColors (instead of raw @media or @container queries with hardcoded pixel breakpoints). Use whenever building responsive layouts, adaptive components, reduced-motion fallbacks, or forced-colors styles in CSS/SCSS.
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

  // Ensure crisp borders in Windows High Contrast / forced-colors mode
  @include ui.mediaForcedColors {
    border: 1px solid CanvasText;
  }
}
```
