---
name: d1-typography-responsive-breakpoints-and-utilities
description: Reference @dxtmisha/d1 typography tokens (--d1-sys-font-*, --d1-sys-lineHeight-*, --d1-sys-letterSpacing-*), ready-made .d1-font--* utility classes, BEM class naming, and registered D1 responsive breakpoints (sm, md, lg, xl, 2xl). General font & media mixins live in `@dxtmisha/styles:scss-typography-text-overflow-and-wrapping-mixins.md` and `@dxtmisha/styles:scss-responsive-media-container-and-accessibility-mixins.md`. Use when applying D1 fonts, line heights, typography utility classes, or responsive breakpoints.
---

# Typography, Responsive Breakpoints & Utility Classes (`@dxtmisha/d1`)

D1-specific typography tokens, `.d1-font--*` utility classes, BEM naming, and registered responsive breakpoints.

> **Core Font & Media Mixins (`@dxtmisha/styles`)**:
> All general SCSS typography mixins (`fontSize`, `lineHeight`, `textAlign`, `truncate`, `clamp`, `wrapAnywhere`, `textSelectNone`) and media/container query mixins (`mediaMinWidth`, `mediaMaxWidth`, `mediaMinMaxWidth`, `containerMinWidth`) are defined in `@dxtmisha/styles:scss-typography-text-overflow-and-wrapping-mixins.md` and `@dxtmisha/styles:scss-responsive-media-container-and-accessibility-mixins.md`.

---

## 1. D1 Imports, Responsive Breakpoints & Token Pairing

- Root CSS class name must match the component name in kebab-case with BEM structure (`.component-name__element--modifier`).
- Never write raw `@media screen { ... }` queries — use `@dxtmisha/d1/ui-properties` with `ui.mediaMinWidth` / `ui.mediaMaxWidth` / `ui.mediaMinMaxWidth`.

```scss
@use '@dxtmisha/d1/ui-properties' as ui;

// 1. Single-line truncated title with responsive font scaling
.my-title {
  @include ui.truncate;
  font-family: var(--d1-sys-font-family-basic);
  font-weight: var(--d1-sys-font-weight-medium);
  @include ui.fontSize(var(--d1-sys-font-size-md));
  @include ui.lineHeight(var(--d1-sys-lineHeight-md));

  @include ui.mediaMinWidth('md') {
    @include ui.fontSize(var(--d1-sys-font-size-lg));
    @include ui.lineHeight(var(--d1-sys-lineHeight-lg));
  }
}

// 2. Multi-line clamped description & non-selectable label
.my-description {
  @include ui.clamp(2);
  font-family: var(--d1-sys-font-family-basic);
  @include ui.fontSize(var(--d1-sys-font-size-sm));
  @include ui.lineHeight(var(--d1-sys-lineHeight-sm));
  letter-spacing: var(--d1-sys-letterSpacing-md);
}

.my-button-label {
  @include ui.textSelectNone;
  font-family: var(--d1-sys-font-family-basic);
  font-weight: var(--d1-sys-font-weight-medium);
  @include ui.fontSize(var(--d1-sys-font-size-sm));
}
```

---

## 2. Ready-Made Typography Classes (`@dxtmisha/d1`)

Prefer `.d1-font--*` classes during layout instead of writing custom `font-size` rules:

- **Body**: `.d1-font--bodySmall` (`12px/16px`), `.d1-font--bodyMedium` (`14px/20px`), `.d1-font--bodyLarge` (`16px/24px`) + `*Emphasized`.
- **Label**: `.d1-font--labelSmall` (`11px/16px`), `.d1-font--labelMedium` (`12px/16px`), `.d1-font--labelLarge` (`14px/20px`) + `*Emphasized`.
- **Title**: `.d1-font--titleSmall` (`14px/20px`), `.d1-font--titleMedium` (`16px/24px`), `.d1-font--titleLarge` (`22px/28px`) + `*Emphasized`.
- **Headline**: `.d1-font--headlineSmall` (`24px/32px`), `.d1-font--headlineMedium` (`28px/36px`), `.d1-font--headlineLarge` (`32px/40px`) + `*Emphasized`.
- **Display**: `.d1-font--displaySmall` (`36px/44px`), `.d1-font--displayMedium` (`45px/52px`), `.d1-font--displayLarge` (`57px/64px`) + `*Emphasized`.

---

## 3. D1 System Typography & Breakpoint Tokens

- **Font family**: `--d1-sys-font-family-basic` (`Roboto`).
- **Font weights (`--d1-sys-font-weight-*`)**: `regular` (`400`), `medium` (`500`), `bold` (`600`).
- **Font sizes (`--d1-sys-font-size-*`)**: `x` (`11px`), `xs` (`12px`), `sm` (`14px`), `md` (`16px`), `lg` (`22px`), `xl` (`24px`), `headlineSmall` (`24px`), `headlineMedium` (`28px`), `headlineLarge` (`32px`), `displaySmall` (`36px`), `displayMedium` (`45px`), `displayLarge` (`57px`).
- **Line heights (`--d1-sys-lineHeight-*`)**: `xs` (`16px`), `sm` (`20px`), `md` (`24px`), `lg` (`28px`), `headlineSmall` (`32px`), `headlineMedium` (`36px`), `headlineLarge` (`40px`), `displaySmall` (`44px`), `displayMedium` (`52px`), `displayLarge` (`64px`).
- **Letter spacing (`--d1-sys-letterSpacing-*`)**: `none` (`0`), `xs` (`0.1px`), `sm` (`0.15px`), `md` (`0.25px`), `lg` (`0.4px`), `xl` (`0.5px`), `compress` (`-0.25px`).
- **Registered breakpoints**: `'sm'` (`640px`), `'md'` (`768px`), `'lg'` (`1024px`), `'xl'` (`1280px`), `'2xl'` (`1536px`).
