---
name: constructor-motion-properties
description: Per-component properties.json setup for MotionAxis, MotionFade, MotionFlip, MotionScroll, DraggableWrapper, SelectableArea, ClientOnly, ComponentOutlet. Use when configuring transitions, drag-and-drop or selection in a UI library; for JSON syntax use `@dxtmisha/constructor:constructor-component-properties-json-and-design-tokens.md`.
---

# Motion, Drag, Selection and Environment Wrappers: `properties.json`

Configure each component in the UI library file `src/components/Ui/<Name>/properties.json`, then run `npm run ui -- --name <Name>`.

Syntax: `@dxtmisha/constructor:constructor-component-properties-json-and-design-tokens.md`. Which component to take: `@dxtmisha/constructor:ui-motion-drag-selection-and-environment-wrappers.md`.

## 1. Rules

- Start with `"main": "{d.<name>}"` (camelCase name): it brings the constructor hooks. Never copy them by hand.
- Only set or extend the keys listed for the component. Tokens in examples are samples: use your library's tokens.
- A variable without default or fallback should get a value, otherwise its style has no effect.
- Transition timing is the only visual setting: use `{d.sys.transitionDuration.*}` / `{d.sys.transitionFunction.*}` or library tokens.

## 2. Components

### `MotionAxis`
Style `#slide`; `~axis` and `~direction` classes are set by code.
- Elements: `#slide`
- Modifiers: `~axis` (x, y, z) default `x` [class set by code]; `~direction` (next, back, auto) default `auto` [class set by code]

### `MotionFade`
Style `#slide` (fade duration).
- Elements: `#slide`

### `MotionFlip`
Style `#item` (reorder transition).
- Elements: `#item`

### `MotionScroll`
Style `#content`; `#sentinelTop` / `#sentinelBottom` are invisible load triggers, keep them unstyled.
- Elements: `#content` `#sentinelTop` `#sentinelBottom`
- Modifiers: `~disabled`

### `DraggableWrapper`
Style `#item` and `#square` (selection rectangle).
- Elements: `#item` `#square`

### `SelectableArea`
Style `#item` and `#square`.
- Elements: `#item` `#square`

### `ClientOnly`, `ComponentOutlet`
No hooks and no markup of their own to style.
