---
name: scss-sizing-spacing-scrollbar-and-transform-mixins
description: Set element widths, heights, dynamic viewport units (dvw/dvh), aspect ratios, squares/circles, RTL-aware margin/padding, CSS transforms, and hidden scrollbars via width, height, widthDevice, heightDevice, widthBasis, heightBasis, aspectRatio, squared, circle, fluid, margin*, padding*, translateX/Y, scale, rotate, transformInit, and scrollbarHide (instead of raw physical margin-left/padding-right, manual aspect-ratio boxes, or scrollbar CSS hacks). Use whenever sizing blocks, adding spacing, transforming elements, or hiding scrollbars in CSS/SCSS layout.
---

# Dimensions, Spacing, Scrollbar & Transform Mixins (`@dxtmisha/styles`)

Practical guide for sizing, RTL-aware spacing (`margin` / `padding`), scrollbar hiding, and CSS transforms in `@dxtmisha/styles`.

> **Rule**: Use `ui.marginX` / `ui.paddingX` / `*Left` / `*Right` instead of physical `margin-left` / `padding-right` so spacing automatically adapts to RTL/LTR (`inline-start` / `inline-end`), and use `ui.width` / `ui.height` when `--sys-width` / `--sys-height` variables are needed.

---

## 1. Imports

```scss
@use '@dxtmisha/styles' as ui;
```

---

## 2. Dimensions & Aspect Ratios (`dimension.scss`)

| Mixin / Function | Output / Behavior |
|---|---|
| `ui.width($value)` / `ui.height($value)` | Sets `--sys-width` / `--sys-height` and `width` / `height` |
| `ui.widthDevice($value)` / `ui.heightDevice($value)` | Sets width/height in `dvw` / `dvh` via `--sys-width` / `--sys-height` |
| `ui.maxWidthDevice($value)` / `ui.maxHeightDevice($value)` | Sets `max-width: #{$value}dvw` / `max-height: #{$value}dvh` |
| `ui.widthBasis($value)` / `ui.heightBasis($value)` | Sets `width`/`height`, `flex-basis`, and `max-width`/`max-height: 100%` |
| `ui.aspectRatio($value)` | Sets `aspect-ratio` (`aspectRatioWidth` / `aspectRatioHeight` are aliases) |
| `ui.squared($value)` | `widthBasis($value)` + `aspect-ratio: 1 / 1` |
| `ui.circle($value)` | `squared($value)` + `border-radius: 100%` |
| `ui.fluid` | `min-width: 0; max-width: 100%` (shrinkable flex/grid item) |
| `ui.getWidthByRatio($v)` / `ui.getHeightByRatio($v)` | Extracts numerator / denominator from `'16/9'` ratio strings |

```scss
@use '@dxtmisha/styles' as ui;

// Fixed & variable-backed dimensions
.my-avatar {
  @include ui.circle(var(--sys-spacing-size-md));
}

.my-thumb {
  @include ui.widthBasis(120px);
  @include ui.aspectRatio(16/9);
}

// Dynamic viewport sheet & shrinkable flex child
.my-drawer {
  @include ui.widthDevice(100);
  @include ui.maxHeightDevice(90);
}

.my-panel-body {
  @include ui.fluid;
}
```

---

## 3. Spacing: Margin & Padding (`margin.scss`, `padding.scss`)

`marginX` / `paddingX` and `*Left` / `*Right` compile to CSS logical properties (`margin-inline-start` / `margin-inline-end`, `padding-inline-start` / `padding-inline-end`).

| Margin Mixin | Padding Mixin | CSS Properties |
|---|---|---|
| `ui.margin($v)` | `ui.padding($v)` | `margin` / `padding` |
| `ui.marginX($v)` | `ui.paddingX($v)` | `inline-start` + `inline-end` |
| `ui.marginY($v)` | `ui.paddingY($v)` | `top` + `bottom` |
| `ui.marginLeft($v)` / `ui.marginRight($v)` | `ui.paddingLeft($v)` / `ui.paddingRight($v)` | `inline-start` / `inline-end` |
| `ui.marginTop($v)` / `ui.marginBottom($v)` | `ui.paddingTop($v)` / `ui.paddingBottom($v)` | `top` / `bottom` |

```scss
@use '@dxtmisha/styles' as ui;

.my-card {
  @include ui.paddingX(var(--sys-spacing-md));
  @include ui.paddingY(var(--sys-spacing-sm));
  @include ui.marginBottom(var(--sys-spacing-lg));
}

.my-badge {
  @include ui.marginLeft(var(--sys-spacing-xs)); // margin-inline-start
}
```

---

## 4. Transforms (`transform.scss`)

| Mixin | Output / Behavior |
|---|---|
| `ui.initTransform` | Resets `--sys-transform-translateX` (`0px`), `translateY` (`0px`), `scale` (`1`), `rotate` (`0`) |
| `ui.translateX($value)` / `ui.translateY($value)` | Calls `translateInit` and sets `--sys-transform-translateX` / `translateY` |
| `ui.scale($value)` / `ui.rotate($value)` | Sets CSS `scale` / `rotate` properties directly |
| `ui.translateInit` | Applies `translate: var(--sys-transform-translateX) var(--sys-transform-translateY)` |
| `ui.transformInit` | Applies combined `transform` (scales X by `--d-dir` for RTL support) |

```scss
@use '@dxtmisha/styles' as ui;

// Independent CSS translate / scale / rotate properties
.my-floating-chip {
  @include ui.initTransform;
  @include ui.translateY(-4px);
  @include ui.scale(1.02);
}

// Combined transform with RTL-aware horizontal translation
.my-slide-item {
  --sys-transform-translateX: 16px;
  @include ui.transformInit;
}
```

---

## 5. Scrollbar (`scrollbar.scss`)

`ui.scrollbarHide` hides scrollbars in Firefox (`scrollbar-width: none`) and WebKit (`::-webkit-scrollbar`) while preserving scrollability:

```scss
@use '@dxtmisha/styles' as ui;

.my-horizontal-tabs {
  overflow-x: auto;
  @include ui.scrollbarHide;
}
```
