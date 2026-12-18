---
name: d1-elevation-shadow-blur-and-z-index-tokens
description: Reference @dxtmisha/d1 elevation, shadow, backdrop-blur, and z-index tokens (--d1-sys-shadow-*, --d1-sys-blur-*, --d1-sys-index-*) and ready-made .d1-elevation--0..5 utility classes. Use when styling box-shadow depth, glassmorphism backdrop-filter, or stacking layers instead of hardcoded shadow/blur/z-index values.
---

# Elevation, Shadows, Blur & Utility Classes (`@dxtmisha/d1`)

D1-specific shadow levels, backdrop-filter blur tokens, z-index layers, and elevation utility classes.

> **Related `@dxtmisha/styles` Mixins**:
> Surface background/opacity mixins (`ui.backgroundColor`, `ui.backgroundOpacity`) and guarded hover states (`ui.hover`) live in `@dxtmisha/styles/ai-resources/scss-color-palette-opacity-and-border-mixins.md` and `@dxtmisha/styles/ai-resources/scss-interactive-state-and-accessible-selector-mixins.md`.

---

## 1. D1 Imports & Token Pairing

```scss
@use '@dxtmisha/d1/ui-properties' as ui;

// 1. Card elevation with interactive hover lift
.my-card {
  @include ui.backgroundColor(#{var(--d1-sys-palette-surface)});
  @include ui.backgroundOpacity(#{var(--d1-sys-opacity-surface-high)});
  border-radius: var(--d1-sys-rounded-lg);
  box-shadow: var(--d1-sys-shadow-sm);
  transition: box-shadow var(--d-sys-transitionDuration-standard);

  @include ui.hover {
    box-shadow: var(--d1-sys-shadow-md);
  }
}

// 2. Frosted glass modal & floating popover
.my-modal {
  @include ui.backgroundColor(#{var(--d1-sys-palette-surface)});
  @include ui.backgroundOpacity(#{var(--d1-sys-opacity-surface-high)});
  backdrop-filter: var(--d1-sys-blur-md);
  box-shadow: var(--d1-sys-shadow-lg);
  border-radius: var(--d1-sys-rounded-xl);
  z-index: var(--d1-sys-index-lg);
}

.my-tooltip {
  @include ui.backgroundColor(#{var(--d1-sys-palette-scrim)});
  @include ui.backgroundOpacity(#{var(--d1-sys-opacity-primary-medium)});
  @include ui.color(#{var(--d1-sys-palette-surface)});
  backdrop-filter: var(--d1-sys-blur-md);
  box-shadow: var(--d1-sys-shadow-md);
  border-radius: var(--d1-sys-rounded-md);
  z-index: var(--d1-sys-index-xl);
}
```

---

## 2. Ready-Made Utility Classes (`@dxtmisha/d1`)

- **`.d1-elevation--0`**: flat base (`z-index: --d1-sys-index-none`, `background: --d1-sys-background-0`, `box-shadow: --d1-sys-shadow-none`).
- **`.d1-elevation--1` / `--2`**: raised cards/surfaces (`z-index: --d1-sys-index-lg`, `background: --d1-sys-background-1` / `2`, `border-radius: --d1-sys-rounded-lg`, `box-shadow: --d1-sys-shadow-lg`).
- **`.d1-elevation--3` / `--4`**: high overlays (`z-index: --d1-sys-index-xl`, `background: --d1-sys-background-3` / `4`, `border-radius: --d1-sys-rounded-xl`, `box-shadow: --d1-sys-shadow-xl`).
- **`.d1-elevation--5`**: top-level floating layers (`z-index: --d1-sys-index-2xl`, `background: --d1-sys-background-5`, `border-radius: --d1-sys-rounded-2xl`, `box-shadow: --d1-sys-shadow-2xl`).

---

## 3. D1 System Shadow, Blur & Z-Index Tokens

- **Elevation shadows (`--d1-sys-shadow-*`)**: `none` (`0`), `xs` (chips/badges), `sm` (cards/buttons), `md` (dropdowns/tooltips), `lg` (dialogs/modals), `xl` (drawers/sheets), `2xl` (notifications/snackbars).
- **Backdrop blur (`--d1-sys-blur-*`)**: `none` (`blur(0)`), `x` (`blur(.4px)`), `xs` (`blur(.8px)`), `sm` (`blur(2.4px)`), `md` (`blur(4.8px)`), `lg` (`blur(6.4px)`), `xl` (`blur(8px)`).
- **Z-index layers (`--d1-sys-index-*`)**: `none` (`0`), `xs` (`200`), `sm` (`300`), `md` (`500`), `lg` (`700`), `xl` (`800`), `2xl` (`900`).
