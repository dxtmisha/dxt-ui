---
name: scss-rtl-positioning-and-overlay-mixins
description: Position elements, full-bleed overlays, anchored bars, and ::after pseudo-element layers with RTL-aware horizontal insets via inset, horizon, vertically, top, bottom, left, right, absolute, absoluteTop, absoluteBottom, and absoluteAfter (instead of raw position: absolute with top/right/bottom/left: 0 or physical left/right offsets). Use whenever anchoring badges, sticky/absolute bars, backdrops, or ::after state/border overlays in CSS/SCSS.
---

# Positioning & Overlay Mixins (`@dxtmisha/styles`)

Practical guide for inset offsets, RTL-aware horizontal anchoring, and absolute/pseudo-element overlays.

> **Rule**: Use `ui.left` / `ui.right` (`inset-inline-start` / `inset-inline-end`) for RTL-safe horizontal offsets, and `ui.absolute` / `ui.absoluteAfter` for full-bleed overlays instead of writing `position: absolute; top: 0; right: 0; bottom: 0; left: 0;` manually.

---

## 1. Imports

```scss
@use '@dxtmisha/styles' as ui;
```

---

## 2. Mixins Reference

| Mixin | Output |
|---|---|
| `ui.inset($value: 0)` | `inset: $value` |
| `ui.horizon($value: 0)` | `left: $value; right: $value` |
| `ui.vertically($value: 0)` | `top: $value; bottom: $value` |
| `ui.top($value: 0)` | `top: $value; left: 0; right: 0` |
| `ui.bottom($value: 0)` | `bottom: $value; left: 0; right: 0` |
| `ui.left($value: 0px)` | `inset-inline-start: #{$value}` (flips in RTL) |
| `ui.right($value: 0px)` | `inset-inline-end: #{$value}` (flips in RTL) |
| `ui.absolute($value: 0)` | `position: absolute; inset: $value` |
| `ui.absoluteTop($value: 0)` | `position: absolute; top: $value; left: 0; right: 0` |
| `ui.absoluteBottom($value: 0)` | `position: absolute; bottom: $value; left: 0; right: 0` |
| `ui.absoluteAfter($value: 0)` | `position: relative` + `&::after { content: ' '; position: absolute; inset: $value; @content; }` |

---

## 3. Insets & RTL-Aware Anchoring

```scss
@use '@dxtmisha/styles' as ui;

// Sticky/fixed full-width top bar
.my-top-bar {
  position: sticky;
  @include ui.top(0);
}

// Logical start/end badge positioning
.my-badge {
  position: absolute;
  top: 8px;
  @include ui.right(8px); // inset-inline-end: 8px
}

// Equal horizontal or vertical stretch
.my-divider-line {
  position: absolute;
  bottom: 0;
  @include ui.horizon(16px);
}
```

---

## 4. Absolute & Pseudo-Element Overlays (`absolute`, `absoluteAfter`)

```scss
@use '@dxtmisha/styles' as ui;

// Full-bleed backdrop overlay
.my-backdrop {
  @include ui.absolute(0);
}

// Inset overlay inside a card
.my-inner-frame {
  @include ui.absolute(4px);
}

// Sticky/docked bottom bar
.my-footer-bar {
  @include ui.absoluteBottom(0);
}

// State layer or border overlay via &::after
.my-interactive-card {
  @include ui.absoluteAfter(0) {
    border-radius: inherit;
    pointer-events: none;
  }
}
```
