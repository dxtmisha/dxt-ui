---
name: scss-flexbox-layout-and-alignment-mixins
description: Build flexbox and inline-flex containers, alignment presets, and shrinkable text-safe flex items via flex, flexInline, flexX, flexY, flexStretchX, flexStretchY, flexCenter, flexBetween, flexInlineX/Y/Center/Between, flexPosition, justifyContent, flexDynamic, and flexDynamicText (instead of repeating display: flex, align-items, justify-content, and flex: 1 rules). Use whenever laying out rows, columns, toolbars, centered blocks, or shrinking flex children with long text in CSS/SCSS.
---

# Flexbox Layout Mixins (`@dxtmisha/styles`)

Practical guide for flexbox containers, alignment presets, dynamic flex items, and text-safe flex children.

> **Rule**: Use `flexX`, `flexY`, `flexCenter`, `flexBetween`, `flexInline*`, and `flexDynamicText` instead of repeating `display: flex; align-items: center; ...` blocks manually.

---

## 1. Imports

```scss
@use '@dxtmisha/styles' as ui;
```

---

## 2. Container & Alignment Mixins

| Mixin | Output |
|---|---|
| `ui.flex` / `ui.flexInline` | `display: flex` / `display: inline-flex` |
| `ui.flexX` / `ui.flexInlineX` | Row flex + `align-items: center` |
| `ui.flexY` / `ui.flexInlineY` | Column flex (`flex-flow: column`) + `align-items: center` |
| `ui.flexStretchX` / `ui.flexStretchY` | Row / column flex + `align-items: stretch` |
| `ui.flexCenter` / `ui.flexInlineCenter` | `align-items: center; justify-content: center` |
| `ui.flexBetween` / `ui.flexInlineBetween` | `align-items: center; justify-content: space-between` |
| `ui.flexPosition($value)` | Preset dispatcher: `'x'`, `'y'`, `'center'`, `'between'`, `'inline-x'`, `'inline-y'`, `'inline-center'`, `'inline-between'` |
| `ui.justifyContent($value)` | Sets `justify-content: #{$value}` |
| `ui.flexDynamic` | `flex: 1 1 1px` (grows and shrinks evenly) |
| `ui.flexDynamicText` | `flexDynamic` + `min-width: 0; overflow-wrap: anywhere` (shrinks and wraps long text) |

---

## 3. Container Presets (`flexX`, `flexY`, `flexCenter`, `flexBetween`)

```scss
@use '@dxtmisha/styles' as ui;

// Horizontal toolbar with space-between alignment
.my-header {
  @include ui.flexBetween;
  gap: var(--sys-spacing-sm);
}

// Vertical centered stack
.my-empty-state {
  @include ui.flexY;
  @include ui.justifyContent(center);
  gap: var(--sys-spacing-md);
}

// Stretch children across full cross-axis width
.my-form-column {
  @include ui.flexStretchY;
  gap: var(--sys-spacing-md);
}

// Compact inline badge
.my-inline-tag {
  @include ui.flexInlineCenter;
  gap: var(--sys-spacing-x);
}
```

---

## 4. Dynamic Preset Selection (`flexPosition`)

```scss
@use '@dxtmisha/styles' as ui;

.my-group {
  &--row {
    @include ui.flexPosition('x');
  }

  &--column {
    @include ui.flexPosition('y');
  }

  &--inline-between {
    @include ui.flexPosition('inline-between');
  }
}
```

---

## 5. Flexible & Text-Safe Children (`flexDynamic`, `flexDynamicText`)

```scss
@use '@dxtmisha/styles' as ui;

.my-list-row {
  @include ui.flexX;
  gap: var(--sys-spacing-sm);

  // Grows to fill available space while shrinking properly
  &__spacer {
    @include ui.flexDynamic;
  }

  // Prevents long URLs or unbroken text from pushing siblings out of the row
  &__title {
    @include ui.flexDynamicText;
  }
}
```
