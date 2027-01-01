---
name: constructor-overlays-properties
description: Per-component properties.json setup for Window, Modal, Dialog, Drawer, ActionSheet, Tooltip, Snackbar, MotionTransform, List, Menu. Use when configuring overlays, menus or lists in a UI library; for JSON syntax use `@dxtmisha/constructor:constructor-component-properties-json-and-design-tokens.md`.
---

# Overlays, Menus and Lists: `properties.json`

Configure each component in the UI library file `src/components/Ui/<Name>/properties.json`, then run `npm run ui -- --name <Name>`.

Syntax: `@dxtmisha/constructor:constructor-component-properties-json-and-design-tokens.md`. Which component to take: `@dxtmisha/constructor:ui-overlays-menus-and-list-architecture.md`.

## 1. Rules

- Start with `"main": "{d.<name>}"` (camelCase name): it brings the constructor hooks. Never copy them by hand.
- Only set or extend the keys listed for the component. Tokens in examples are samples: use your library's tokens.
- A variable without default or fallback should get a value, otherwise its style has no effect.
- `Modal`, `Dialog`, `Drawer`, `ActionSheet` are built on `Window`: window behaviour and scrim are configured in `Window`, their files configure only content.
- `ListGroup` and `ListMenu` have their own files; the row look is in `ListItem`.

## 2. Components

### `Window`
Set `padding`, close-icon offsets, scrim `background-color` / `background-opacity`, `width` / `height`, `menuSizeMultiplier` (default 1). `~adaptive`, `~alignment`, `~origin`, `~fullscreen` are ready modes.
- Variables: `padding`, `iconPaddingX` (fallback `0`), `iconPaddingY` (fallback `0`), `sysMarginRight`, `width` (fallback `auto`), `height` (fallback `auto`), `imageSizeValue`, `iconPadding`, `background-color`, `background-opacity`, `transform` (default `none`), `transform-origin` (default `center`)
- Elements: `#body` `#group` `#context` `#control` `#image` `#close` `#teleport`
- Modifiers: `~hide`; `~axis` (x, y, on) default `y`; `~imagePosition` (top, left) default `top`; `~dense`; `~alignment` (center, top, topRight, topLeft, topFull, right, rightFull, bottom, bottomRight, bottomLeft, bottomFull, left, leftFull); `~origin` (center, top, right, bottom, left, topToBottom, rightToLeft, bottomToTop, leftToRight); `~adaptive` (menu, menuWindow, modal, modalDynamic, actionSheetRight, actionSheetBottom, static); `~fullscreen`; `~overscroll` on by default; `~closeButton`; `~closeMobileHide`; `~widthMatch`
- A library usually adds: `~imageSize`

```json
{
  "main": "{d.window}",
  "padding": "{layout.paddingX}",
  "iconPaddingX": "{layout.paddingX}",
  "iconPaddingY": "{layout.paddingY}",
  "width": {"sm": "{ref.spacing.px} * 512", "md": "{ref.spacing.px} * 768", "lg": "{ref.spacing.px} * 1024", "_default": "md"},
  "height": {"sm": "{ref.spacing.px} * 256", "md": "{ref.spacing.px} * 384", "lg": "{ref.spacing.px} * 512"},
  "background-color": "{sys.palette.scrim}",
  "background-opacity": "{sys.opacity.scrim}"
}
```

### `Modal`
Set `paddingX`, `paddingY`; style `#title`, `#header`, `#footer`.
- Variables: `paddingX`, `paddingY`
- Elements: `#title` `#header` `#body` `#footer`
- Modifiers: `~imagePosition` (top, left) default `top`

```json
{
  "main": "{d.modal}",
  "paddingX": "{layout.paddingX}",
  "paddingY": "{layout.paddingY}"
}
```

### `Dialog`
Set `paddingX`, `paddingY`; style `#icon`, `#label`, `~success`, `~error`.
- Variables: `paddingX`, `paddingY`
- Elements: `#title` `#header` `#information` `#icon` `#label` `#description` `#body` `#footer`
- Modifiers: `~success`; `~error`; `~imagePosition` (top, left) default `top`

```json
{
  "main": "{d.dialog}",
  "paddingX": "{layout.paddingX}",
  "paddingY": "{layout.paddingY}"
}
```

### `Drawer`
Set `paddingX`, `paddingY`; `~position` picks the side. Add width variants here.
- Variables: `paddingX`, `paddingY`
- Elements: `#title` `#header` `#body` `#footer`
- Modifiers: `~position` (right, left, top, bottom) default `right`; `~divider` on by default
- A library usually adds: `~width`

```json
{
  "main": "{d.drawer}",
  "paddingX": "{layout.paddingX}",
  "paddingY": "{layout.paddingY}"
}
```

### `ActionSheet`
Set `paddingX`, `paddingY`; style `#tab` (touch handle) and `#footer`.
- Variables: `paddingX`, `paddingY`
- Elements: `#title` `#header` `#body` `#footer` `#touch` `#tab`

```json
{
  "main": "{d.actionSheet}",
  "paddingX": "{layout.paddingX}",
  "paddingY": "{layout.paddingY}"
}
```

### `Tooltip`
Set `paddingX`, `paddingY`; style `#label`, `#description`. `arrowSize` is declared but the constructor styles do not read it.
- Variables: `arrowSize`, `paddingX`, `paddingY`
- Elements: `#label` `#description`
- Modifiers: `~interactive` on by default; `~embedded`

```json
{
  "main": "{d.tooltip}",
  "arrowSize": "{ref.spacing.3}",
  "paddingX": "{sys.spacing.md}",
  "paddingY": "{sys.spacing.sm}"
}
```

### `Snackbar`
Set `paddingX`, `paddingY` (screen offsets) and `transform-preparation` / `transform-origin` (set by `~origin`); `~limit` caps visible items.
- Variables: `paddingX`, `paddingY`, `transform-preparation` (fallback `none`), `transform-origin` (fallback `center`)
- Elements: `#item` `#space` `#priority`
- Modifiers: `~full`; `~all`; `~limit` (1, 2, 4, 6, 8); `~vertical` (top, bottom); `~horizontal` (right, left, block); `~origin` (topToBottom, bottomToTop, rightToLeft, leftToRight)

```json
{
  "main": "{d.snackbar}",
  "paddingX": "{layout.paddingX}",
  "paddingY": "{layout.paddingY}"
}
```

### `MotionTransform`
Set `z-index`, `background-full`, `background-color`, `box-shadow`; style `#head`, `#body`, `#scrim`, `#backdrop`.
- Variables: `z-index`, `background-full`, `background-color`, `box-shadow`
- Elements: `#context` `#head` `#body` `#backdrop` `#scrim` `#clickNone` `#close`
- Modifiers: `~section`; `~animationHeadPosition` (top, toBottom) default `top`; `~adaptive` (planeAlways)

```json
{
  "main": "{d.motionTransform}",
  "z-index": "{sys.index.xl}",
  "background-full": "{sys.background.4}",
  "box-shadow": "{sys.shadow.xl}"
}
```

### `List`
Style `#subtitle`, `#line`, `#space`, `#none`; `~axis`, `~divider`.
- Elements: `#space` `#line` `#subtitle` `#html` `#management` `#group` `#menu` `#filterInput` `#none`
- Modifiers: `~axis` (x, y) default `y`; `~divider`

```json
{
  "main": "{d.list}",
  "#space": {"height": "{sys.spacing.lg}"}
}
```

### `Menu`
`barsDisplay` toggles the top bar (`~barsAdaptive` shows it from the chosen breakpoint and wider); `~hideList` hides the list.
- Variables: `barsDisplay` (fallback `none`)
- Elements: `#bars` `#list`
- Modifiers: `~hideList`; `~barsAdaptive` (showAlways)

### `MenuButton`, `MenuChip`
Style `#label`, `#separator`, `#selected`.

### `MenuCountry`, `MenuLanguage`
No own hooks: style `Menu` and `ListItem`.

## 3. Subcomponents

### `Arrow`
Set `arrowWidth`, `arrowHeight` (both default 8px); style `#arrow` (fill), `#arrowLine` (outline), `#border`; `~position` default `auto` follows the anchor.
- Variables: `arrowWidth` (default `8px`), `arrowHeight` (default `8px`)
- Elements: `#arrow` `#arrowLine` `#arrowArea` `#border`
- Modifiers: `~position` (auto, top, bottom, left, right) default `auto`

### `SnackbarItem`
Style `#label`, `#description`, `#close`, `~success`, `~error`.
- Elements: `#tool` `#icon` `#trailing` `#context` `#label` `#description` `#body` `#button` `#close` `#actions`
- Modifiers: `~success`; `~error`

```json
{
  "main": "{d.snackbarItem}",
  "#context": {"gap": "{sys.spacing.xs}"}
}
```

### `ListItem`
Set `paddingX`, `paddingY`, `shift`, `height`, divider `border-*`; define `~selected`, `~iconAlign`, `~controlPosition`.
- Variables: `paddingX`, `paddingY`, `shift` (fallback `0`), `height`, `border-width`, `border-color`
- Elements: `#body` `#context` `#label` `#highlight` `#prefix` `#caption` `#description` `#icon` `#trailing` `#control` `#badge`
- Modifiers: `~focus`; `~open`; `~selected` [no prop]; `~selectedChild`; `~readonly`; `~disabled`; `~iconTop`; `~iconAlign` (center, edge) default `center`; `~controlPosition` (start, end) default `end`; `~fill`; `~divider`
- A library usually adds: `~size` `~dense`

```json
{
  "main": "{d.listItem}",
  "paddingX": "{layout.paddingX}",
  "paddingY": "{sys.spacing.xs}",
  "shift": "{sys.spacing.x} * -1",
  "border-width": "{sys.spacing.outline}",
  "border-color": "{sys.palette.outline}"
}
```

### `ListGroup`
Set the divider `border-width`, `border-color`, `border-opacity`; style `#head`, `~open`.
- Variables: `border-width`, `border-color`, `border-opacity`
- Elements: `#head` `#list`
- Modifiers: `~open`; `~divider`

```json
{
  "main": "{d.listGroup}",
  "border-width": "{sys.spacing.outline}",
  "border-color": "{sys.palette.outline}",
  "border-opacity": "{sys.opacity.border}"
}
```

### `ListMenu`
Same divider variables as `ListGroup`; style `#head`, `#list`.
- Variables: `border-width`, `border-color`, `border-opacity`
- Elements: `#head` `#list`
- Modifiers: `~open`; `~axis` (x, y); `~divider`
