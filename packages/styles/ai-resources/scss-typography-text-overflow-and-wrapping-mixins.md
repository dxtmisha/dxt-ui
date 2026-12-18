---
name: scss-typography-text-overflow-and-wrapping-mixins
description: Style font sizes, line heights, RTL-aware text alignment, text case, single-line ellipsis truncation, multi-line clamping, long-word wrapping, paragraph spacing, and selection lock via fontSize, lineHeight, textAlign, textCase, textOverflow, truncate, clamp, wrapAnywhere, textSelectNone, paragraphSpacing, and initParagraphSpacing (instead of raw font-size, line-height, text-align: left/right, or manual -webkit-line-clamp blocks). Use whenever styling text, headings, truncated labels, clamped descriptions, or article paragraphs in CSS/SCSS.
---

# Typography & Text Mixins (`@dxtmisha/styles`)

Practical guide for applying typography, direction-aware text alignment, overflow truncation, wrapping, and paragraph spacing mixins from `font.scss` in `@dxtmisha/styles`.

> **Rule**: Prefer `@dxtmisha/styles` typography mixins over raw `font-size`, `line-height`, `text-align: left/right`, or manual `-webkit-line-clamp` blocks so CSS variables (`--sys-font-size`, `--sys-line-height`, `--sys-paragraph-spacing`) and RTL/LTR directionality stay consistent.

---

## 1. Imports

```scss
@use '@dxtmisha/styles' as ui;
```

---

## 2. Mixins Reference (`font.scss`)

| Mixin | Output / Behavior |
|---|---|
| `ui.fontSize($value)` | Sets `--sys-font-size` and `font-size` |
| `ui.lineHeight($value)` | Sets `--sys-line-height` and `line-height` |
| `ui.textAlign($value)` | Direction-aware `text-align` (`'left'` / `'right'` swap in RTL) |
| `ui.textCase($value)` | Sets `text-transform` |
| `ui.textOverflow($value)` | Delegates `'truncate'` to `ui.truncate`, else sets `text-overflow` |
| `ui.truncate` | Single-line ellipsis (`overflow: hidden; text-overflow: ellipsis; white-space: nowrap`) |
| `ui.clamp($clamp)` | Multi-line clamping via `-webkit-line-clamp` |
| `ui.wrapAnywhere` | Prevents flex/grid overflow (`min-width: 0; overflow-wrap: anywhere`) |
| `ui.textSelectNone` | Disables text selection (`user-select: none; touch-callout: none`) |
| `ui.paragraphSpacing($value)` | Sets `--sys-paragraph-spacing` |
| `ui.initParagraphSpacing` | Applies `padding-top: var(--sys-paragraph-spacing, 0)` on `p + p` |

---

## 3. Font Size, Line Height, Alignment & Case

```scss
@use '@dxtmisha/styles' as ui;

.my-heading {
  @include ui.fontSize(var(--sys-font-size-lg));
  @include ui.lineHeight(var(--sys-lineHeight-lg));
  @include ui.textAlign('left'); // flips to right in RTL
}

.my-eyebrow {
  @include ui.fontSize(var(--sys-font-size-xs));
  @include ui.lineHeight(var(--sys-lineHeight-xs));
  @include ui.textCase(uppercase);
}
```

---

## 4. Truncation, Clamping & Long-Word Wrapping

```scss
@use '@dxtmisha/styles' as ui;

// Single-line ellipsis
.my-title {
  @include ui.truncate;
  // Or via textOverflow:
  // @include ui.textOverflow('truncate');
}

// Multi-line clamping (e.g., 2 lines)
.my-excerpt {
  @include ui.clamp(2);
}

// Prevent long unbroken strings (URLs, IDs) from overflowing flex/grid containers
.my-token-cell {
  @include ui.wrapAnywhere;
}
```

---

## 5. Paragraph Spacing & Selection Control

```scss
@use '@dxtmisha/styles' as ui;

.my-article {
  @include ui.paragraphSpacing(var(--sys-spacing-md));
  @include ui.initParagraphSpacing; // adds spacing between consecutive <p> tags
}

.my-badge {
  @include ui.textSelectNone;
}
```
