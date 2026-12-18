---
name: d1-sizing-spacing-grid-and-border-radius-tokens
description: Reference @dxtmisha/d1 sizing, spacing, grid, and border-radius tokens (--d1-sys-spacing-size-*, --d1-sys-spacing-*, --d1-sys-spacing-block-*, --d1-sys-spacing-grid-*, --d1-sys-spacing-adaptive-*, --d1-sys-rounded-*, --d1-sys-rounded-adaptive-*, --d1-layout-*, --d1-grid-*, --d1-ref-screen-*, --d1-ref-spacing-*), --sys-width/--sys-height pairing, and ready-made padding/margin/layout/grid utility classes. General dimension & spacing mixins live in `@dxtmisha/styles:scss-sizing-spacing-scrollbar-and-transform-mixins.md`. Use when setting sizes, paddings, margins, gaps, grids, or border radius with D1 tokens and utility classes.
---

# Sizes, Spacing, Rounding & Utility Classes (`@dxtmisha/d1`)

D1-specific component size scales, spacing tokens, corner radii, responsive layout dimensions, and utility classes.

> **Core Dimension & Spacing Mixins (`@dxtmisha/styles`)**:
> All general SCSS sizing and spacing mixins — `width`, `height`, `widthDevice`, `heightDevice`, `maxWidthDevice`, `maxHeightDevice`, `widthBasis`, `heightBasis`, `aspectRatio`, `squared`, `circle`, `fluid`, `padding*`, and `margin*` — are defined in `@dxtmisha/styles:scss-sizing-spacing-scrollbar-and-transform-mixins.md`.

---

## 1. D1 Imports & Token Pairing

```scss
@use '@dxtmisha/d1/ui-properties' as ui;

// 1. Component size, proportional padding & adaptive border-radius via --sys-height
.my-button {
  @include ui.height(var(--d1-sys-spacing-size-md)); // 40px
  @include ui.paddingX(calc(var(--sys-height) * var(--d1-sys-spacing-adaptive-md)));
  border-radius: calc(var(--sys-height) * var(--d1-sys-rounded-adaptive-md)); // 40px * 0.24 = 9.6px
  box-sizing: border-box;

  &--large {
    @include ui.height(var(--d1-sys-spacing-size-xl)); // 56px
  }

  &--pill {
    border-radius: var(--d1-sys-rounded-full);
  }

  &--icon-only {
    @include ui.width(var(--sys-height));
    @include ui.aspectRatio(1 / 1);
  }

  &__icon {
    @include ui.marginRight(var(--d1-sys-spacing-xs)); // margin-inline-end (RTL-safe)
  }
}

// 2. Card spacing, corner rounding, flex/grid gaps & responsive layout container
.my-card {
  @include ui.paddingX(var(--d1-sys-spacing-md)); // 16px
  @include ui.paddingY(var(--d1-sys-spacing-sm)); // 12px
  border-radius: var(--d1-sys-rounded-lg); // 8px
  gap: var(--d1-sys-spacing-xs); // 8px
}

.my-top-sheet {
  border-top-left-radius: var(--d1-sys-rounded-xl); // 16px
  border-top-right-radius: var(--d1-sys-rounded-xl);
}

.my-modal {
  @include ui.maxWidthDevice(90); // 90dvw
  @include ui.maxHeightDevice(85); // 85dvh
  @include ui.widthBasis(calc(var(--d1-ref-spacing-px) * 480)); // 480px fallback
}

.my-page {
  max-width: var(--d1-layout-width); // auto -> 1280px at xl (inside .d1-layout/.d1-system/.d1-main)
  gap: var(--d1-layout-gapX); // 16px -> 24px at md
}
```

---

## 2. Ready-Made Utility Classes (`@dxtmisha/d1`)

- **Padding**:
  - `.d1-padding--{sm, md, lg, xl, smToMd, smToLg, mdToLg, mdToXl}`
  - `.d1-paddingX--{sm, md, lg, smToMd, smToLg}`
  - `.d1-paddingY--{md, lg, xl, mdToLg, mdToXl}`
- **Margin**:
  - `.d1-margin--{sm, md, lg, xl, 2xl, smToMd, smToLg, mdToLg, mdToXl}`
  - `.d1-marginX--{sm, md, lg, smToMd, smToLg}`
  - `.d1-marginY--{md, lg, xl, 2xl, mdToLg, mdToXl, lgToXl, lgTo2xl}`
- **Layout & Grid scopes**:
  - `.d1-layout` — provides responsive `--d1-layout-*` tokens only.
  - `.d1-system` — `.d1-layout` tokens + base typography (`Roboto`, `16px/24px`) and `onSurface` text color.
  - `.d1-main` — `.d1-system` + `background: var(--d1-sys-background-0)` (also applied to `body` automatically).
  - `.d1-grid` — provides responsive `--d1-grid-*` tokens (`12` columns, grid padding/gap/margin).

---

## 3. D1 System Size, Spacing, Rounding, Layout & Grid Tokens

- **Component sizes (`--d1-sys-spacing-size-*`)**: `xs` (`1rem` / `16px`), `sm` (`1.5rem` / `24px`), `md` (`2.5rem` / `40px`), `lg` (`3rem` / `48px`), `xl` (`3.5rem` / `56px`), `2xl` (`4rem` / `64px`), `3xl` (`4.5rem` / `72px`), `4xl` (`5rem` / `80px`), `5xl` (`5.5rem` / `88px`), `6xl` (`6rem` / `96px`).
- **General spacing (`--d1-sys-spacing-*`)**: `x` (`0.25rem` / `4px`), `xs` (`0.5rem` / `8px`), `sm` (`0.75rem` / `12px`), `md` (`1rem` / `16px`), `lg` (`1.25rem` / `20px`), `xl` (`1.5rem` / `24px`), `outline` (`1px`).
- **Block & grid spacing**: `--d1-sys-spacing-block-{x, xs, sm, md, lg, xl}` (`0.25rem`..`2.5rem`), `--d1-sys-spacing-grid-{paddingX-md, paddingX-lg, paddingY, gapX-md, gapX-lg, gapY-md, gapY-lg}`.
- **Border radius (`--d1-sys-rounded-*`)**: `none` (`0`), `xs` (`2px`), `sm` (`4px`), `md` (`6px`), `lg` (`8px`), `xl` (`1rem` / `16px`), `2xl` (`1.5rem` / `24px`), `full` (`8rem` / `128px`).
- **Adaptive multipliers**: `--d1-sys-spacing-adaptive-{sm, md, lg}` (`0.2`, `0.4`, `0.6`) and `--d1-sys-rounded-adaptive-{sm, md, lg, xl}` (`0.12`, `0.24`, `0.32`, `0.48`).
- **Responsive layout (`.d1-layout`, `.d1-system`, `.d1-main`)**: `--d1-layout-paddingX`, `--d1-layout-paddingY`, `--d1-layout-gapX`, `--d1-layout-gapY`, `--d1-layout-marginX`, `--d1-layout-marginY`, `--d1-layout-bleed`, `--d1-layout-width`.
- **Responsive grid (`.d1-grid`)**: `--d1-grid-columns` (`12`), `--d1-grid-paddingX`, `--d1-grid-paddingY`, `--d1-grid-gapX`, `--d1-grid-gapY`, `--d1-grid-marginX`, `--d1-grid-marginY`.
- **Fallback reference tokens**: `--d1-ref-screen-{sm, md, lg, xl, 2xl}` (`640px`..`1536px`) and `--d1-ref-spacing-*` (use only when no `sys.*` token fits).
