---
name: scss-content-visibility-and-rtl-direction-mixins
description: Optimize off-screen CSS rendering via contentVisibility (with @supports display fallback) and build RTL/LTR direction-aware layouts via initDir, dirToRtl, isDir, dirLeft, dirRight, dirLeftAuto, dirRightAuto, dirFlexLeft, dirFlexRight, dirToLeft, dirToRight, and dirOrder (instead of hardcoded left/right values or manual RTL overrides). Use when implementing content-visibility optimization, RTL support, or direction-dependent offsets, text alignment, and flex/grid ordering in CSS/SCSS.
---

# Content Visibility & Direction (RTL/LTR) Mixins (`@dxtmisha/styles`)

Practical guide for `content-visibility` rendering optimization (`content.scss`) and RTL/LTR directional mixins and functions (`dir.scss`) in `@dxtmisha/styles`.

> **Rule**: Use `dir.scss` functions (`ui.isDir()`, `ui.dirLeft()`, `ui.dirOrder()`, etc.) or logical mixins instead of hardcoded `left`/`right` values or direction multipliers when building RTL-compatible components.

---

## 1. Imports

```scss
@use '@dxtmisha/styles' as ui;
```

---

## 2. Content Visibility (`content.scss`)

`ui.contentVisibility($value, $display: null)` sets `content-visibility` and optionally adds a `@supports not (content-visibility: ...)` fallback to `$display`:

```scss
@use '@dxtmisha/styles' as ui;

// Defer off-screen rendering (e.g., long lists or heavy sections)
.my-section {
  @include ui.contentVisibility(auto);
  contain-intrinsic-size: auto 400px;
}

// Hide content with display: none fallback for unsupported browsers
.my-hidden-panel {
  @include ui.contentVisibility(hidden, none);
}
```

---

## 3. Direction Setup (`dir.scss` Mixins)

| Mixin | Output / Behavior |
|---|---|
| `ui.initDir` | Initializes `--d-dir*` CSS variables on `html`, `[dir="ltr"]`, `.dir-ltr`, `*`, and applies `dirToRtl` on `[dir="rtl"]` / `.dir-rtl` |
| `ui.dirToRtl` | Sets `direction: rtl` and flips `--d-dir` (`-1`), `--d-dir-left` (`0`), `--d-dir-right` (`1`), `--d-dir-text-*`, `--d-dir-start`/`end`, `--d-dir-order`, and `*` inset/margin/padding vars |

```scss
@use '@dxtmisha/styles' as ui;

// Root initialization (called automatically by ui.initGlobal)
@include ui.initDir;

// Force RTL scope on a specific container
.my-rtl-preview {
  @include ui.dirToRtl;
}
```

---

## 4. Direction Functions (`dir.scss`)

| Function | LTR Value | RTL Value | Use Case |
|---|---|---|---|
| `ui.isDir()` | `1` | `-1` | Sign multiplier for X offsets / transforms |
| `ui.isDirLeft()` | `1` | `0` | Binary weight for left-side value |
| `ui.isDirRight()` | `0` | `1` | Binary weight for right-side value |
| `ui.dirLeft()` / `ui.dirRight()` | `left` / `right` | `right` / `left` | Directional `text-align` |
| `ui.dirLeftAuto()` / `ui.dirRightAuto()` | `auto` / `unset` | `unset` / `auto` | Swapping `auto` vs `unset` on `left`/`right` |
| `ui.dirFlexLeft()` / `ui.dirFlexRight()` | `flex-start` / `flex-end` | `flex-end` / `flex-start` | Directional flex alignment |
| `ui.dirToLeft($left, $right)` | `var($left)` | `var($right)` | Computes swapped CSS `left` via `calc(...)` |
| `ui.dirToRight($left, $right)` | `var($right)` | `var($left)` | Computes swapped CSS `right` via `calc(...)` |
| `ui.dirOrder($value)` | `1 + $value` | `999999 - $value` | Reverses flex/grid `order` in RTL |

```scss
@use '@dxtmisha/styles' as ui;

.my-directional-card {
  text-align: ui.dirLeft();
  justify-content: ui.dirFlexRight();

  // Flip horizontal offset automatically in RTL
  transform: translateX(calc(12px * #{ui.isDir()}));
}

// Swap left/right CSS variables dynamically based on active direction
.my-anchored-badge {
  left: ui.dirToLeft(--badge-start, --badge-end);
  right: ui.dirToRight(--badge-start, --badge-end);
}

// Reverse visual order in RTL
.my-step-item {
  order: ui.dirOrder(2);
}
```
