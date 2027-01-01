---
name: constructor-scroll-properties
description: Per-component properties.json setup for Scrollbar, HorizontalScroll, ScrollSticky, Headroom, MotionSticky. Use when configuring custom scrollbars, horizontal strips or sticky headers in a UI library; for JSON syntax use `@dxtmisha/constructor:constructor-component-properties-json-and-design-tokens.md`.
---

# Scrollbar, Sticky and Headroom: `properties.json`

Configure each component in the UI library file `src/components/Ui/<Name>/properties.json`, then run `npm run ui -- --name <Name>`.

Syntax: `@dxtmisha/constructor:constructor-component-properties-json-and-design-tokens.md`. Which component to take: `@dxtmisha/constructor:ui-scrollbar-sticky-and-headroom-controllers.md`.

## 1. Rules

- Start with `"main": "{d.<name>}"` (camelCase name): it brings the constructor hooks. Never copy them by hand.
- Only set or extend the keys listed for the component. Tokens in examples are samples: use your library's tokens.
- A variable without default or fallback should get a value, otherwise its style has no effect.
- `Headroom` and `MotionSticky` change data attributes and classes; the visible reaction is styled by the library or the caller.

## 2. Components

### `Scrollbar`
Set `size`, `background`, `backgroundOpacity` and the `thumb` / `outline` variable groups; `~divider*` show edge lines.
- Variables: `size`, `background`, `backgroundOpacity`, `thumb`, `outline`
- Modifiers: `~visible`; `~divider`; `~divider-top`; `~divider-bottom`; `~divider-hide`; `~inverse`; `~standard`

```json
{
  "main": "{d.scrollbar}",
  "size": "{sys.spacing.xs}",
  "background": "transparent",
  "thumb": {"background": "{sys.palette.scrim}", "opacity": "0", "rounded": "{sys.rounded.full}", "hover": {"opacity": "{sys.opacity.scrim}"}},
  "outline": {"width": "{sys.spacing.outline}", "color": "{sys.palette.outline}", "opacity": "{sys.opacity.border}"}
}
```

### `HorizontalScroll`
Set `marginLeft` (scroll padding) and `marginBleedX` (edge bleed, used by `~bleed`, on by default).
- Variables: `marginLeft` (default `0`), `marginBleedX` (fallback `0`)
- Modifiers: `~bleed` on by default; `~align` (block, center, left, right) default `stretch`

```json
{
  "main": "{d.horizontalScroll}",
  "marginLeft": "{ref.spacing.8}",
  "marginBleedX": "{?layout.marginX}"
}
```

### `ScrollSticky`
Style `#context`, `#scroll`.
- Elements: `#context` `#scroll`

### `Headroom`
Style `~disappears` (the hidden state).
- Modifiers: `~disappears`

### `MotionSticky`
No hooks.
