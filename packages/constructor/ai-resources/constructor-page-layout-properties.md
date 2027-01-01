---
name: constructor-page-layout-properties
description: Per-component properties.json setup for Page, Section, Block, Group, Grid, Container, Panel, WidgetGrid, Collage and others. Use when configuring page structure, grids or galleries in a UI library; for JSON syntax use `@dxtmisha/constructor:constructor-component-properties-json-and-design-tokens.md`.
---

# Page Layout, Grids and Galleries: `properties.json`

Configure each component in the UI library file `src/components/Ui/<Name>/properties.json`, then run `npm run ui -- --name <Name>`.

Syntax: `@dxtmisha/constructor:constructor-component-properties-json-and-design-tokens.md`. Which component to take: `@dxtmisha/constructor:ui-page-layout-grids-and-galleries.md`.

## 1. Rules

- Start with `"main": "{d.<name>}"` (camelCase name): it brings the constructor hooks. Never copy them by hand.
- Only set or extend the keys listed for the component. Tokens in examples are samples: use your library's tokens.
- A variable without default or fallback should get a value, otherwise its style has no effect.
- `Page`, `Section` and `Group` inherit `Block` (`link|block`): configure headline, header and body once in `Block`.
- Page spacing values usually come from layout tokens (`{layout.paddingX}`, `{layout.gapY}`).

## 2. Components

### `Page`, `Section`, `Group`
Inherit `Block`; add only differences.

### `Block`
Style `#headline`, `#header`, `#description`, `#body`.
- Elements: `#headline` `#header` `#description` `#body`

```json
{
  "main": "{d.block}",
  "#header": {"gap": "{sys.spacing.x}"}
}
```

### `PageArea`, `Area`
No hooks: `{"main": "{d.pageArea}"}` (own name) is enough.

### `PageMain`
Set `paddingX`, `paddingY`, `gap`.
- Variables: `paddingX` (default `0`), `paddingY` (default `0`), `gap` (default `0`)

```json
{
  "main": "{d.pageMain}",
  "paddingX": "{layout.paddingX}",
  "paddingY": "{layout.paddingY}",
  "gap": "{layout.gapY}"
}
```

### `Footer`
Set `paddingX`, `paddingY`, `gap`, `borderWidth` (line for `~divider`); `~align`.
- Variables: `paddingX` (default `0`), `paddingY` (default `0`), `gap` (default `0`), `borderWidth`
- Modifiers: `~align` (stretch, start, center, end) default `stretch`; `~divider`

```json
{
  "main": "{d.footer}",
  "paddingX": "{layout.paddingX}",
  "paddingY": "{layout.paddingY}",
  "gap": "{layout.gapY}",
  "borderWidth": "{sys.spacing.outline}"
}
```

### `Container`
Set `width` and `paddingX`; `~align`.
- Variables: `paddingX` (default `0`), `width` (default `auto`)
- Modifiers: `~align` (left, center, right) default `center`

```json
{
  "main": "{d.container}",
  "paddingX": "{?layout.marginX}",
  "width": "{?layout.width}"
}
```

### `Grid`
Set `columns` (fallback 12); add gap on the root; `~align`.
- Variables: `columns` (fallback `12`)
- Modifiers: `~align` (center, top, bottom, stretch, baseline, start, end)

### `Bleed`
Set `marginX`: how far the content goes outside the padding (applied negative).
- Variables: `marginX` (default `0`)

```json
{
  "main": "{d.bleed}",
  "marginX": "{?layout.bleed}"
}
```

### `Divider`
Set `borderWidth`; add colour, `~size` and margin variants.
- Variables: `borderWidth`
- A library usually adds: `~size` `~margin`

### `Surface`
Style `#body`; add colour, blur and elevation variants.
- Elements: `#body`
- A library usually adds: `~primary` `~secondary` `~inverse` `~blur` `~elevation`

```json
{
  "main": "{d.surface}",
  "#body": {"paddingX": "{layout.paddingX}", "paddingY": "{layout.paddingY}"}
}
```

### `Panel`
Set `paddingX`, `paddingY`, `borderWidth` (line for `~divider`).
- Variables: `paddingX` (default `0`), `paddingY` (default `0`), `borderWidth`
- Modifiers: `~divider`
- A library usually adds: `~padding` `~paddingByIndent`

```json
{
  "main": "{d.panel}",
  "borderWidth": "{sys.spacing.outline}"
}
```

### `WidgetGrid`
Set `cellHeight`, `gap`, `guideOpacity`, `placeholderOpacity`; style `#placeholder`, `#hint`; `editable` is the edit state.
- Variables: `cellHeight` (fallback `96px`), `guideOpacity` (fallback `0`), `placeholderOpacity` (fallback `1`), `gap` (fallback `0px`)
- Elements: `#body` `#widget` `#placeholder` `#status` `#hint`
- Modifiers: `~mode` (auto, dense, free, rows, compact) default `auto`
- States: `editable`

```json
{
  "main": "{d.widgetGrid}",
  "cellHeight": "{ref.spacing.96}",
  "guideOpacity": "{sys.opacity.overlay}",
  "placeholderOpacity": "{ref.opacity.48}",
  "gap": "{layout.gapX}"
}
```

### `Collage`
Set `columns` and `gap`; `~columns` presets override `columns`, `~variant` picks the layout.
- Variables: `columns` (default `4`), `gap` (default `8px`)
- Elements: `#body` `#item`
- Modifiers: `~variant` (standard, quilted, woven, masonryHorizontal, masonryVertical) default `standard`; `~columns` (1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12) default `4`

```json
{
  "main": "{d.collage}",
  "gap": "{sys.spacing.xs}"
}
```

### `Snippet`
Style `#content`, `#button`, `#status`, `~code`.
- Elements: `#content` `#button` `#status`
- Modifiers: `~code`

## 3. Subcomponents

### `Header`
Style `#label`, `#caption`, `#icon`, `#space`; `~tag` variants give each heading level its typography.
- Elements: `#label` `#caption` `#icon` `#space`
- Modifiers: `~tag` (h1, h2, h3, h4, h5, h6) default `h3`; `~align` (stretch, start, center, end) default `stretch`

```json
{
  "main": "{d.header}",
  "#caption": {"color-opacity": "{sys.opacity.surface.medium}"}
}
```

### `GridItem`
`base` holds the column spans 1-12 (library defines them as `grid-column`); `~align`.
- Modifiers: `~align` (center, top, bottom, stretch, baseline, start, end)
- States: `base`

### `Widget`
Set `handleSize` (drag handle width); style `#handle`, `editing`.
- Variables: `handleSize` (fallback `24px`)
- Elements: `#body` `#handle`
- States: `editing`

```json
{
  "main": "{d.widget}",
  "handleSize": "24px"
}
```

### `CollageItem`
Set `iconPaddingX`, `iconPaddingY` (icon offset); style `~selected`, `~focus`, `~span`.
- Variables: `iconPaddingX` (fallback `0`), `iconPaddingY` (fallback `0`)
- Elements: `#body` `#image` `#icon` `#collageBar`
- Modifiers: `~compact`; `~focus`; `~selected`; `~span` (standard, banner, huge, large, tall, wide) default `standard`

```json
{
  "main": "{d.collageItem}",
  "iconPaddingX": "{sys.spacing.xs}",
  "iconPaddingY": "{sys.spacing.xs}"
}
```

### `CollageBar`
Style `#label`, `#description`, `#button`; `~position`, `~textAlign`.
- Elements: `#context` `#label` `#description` `#button`
- Modifiers: `~selected`; `~textAlign` (left, center, right) default `left`; `~position` (top, bottom, static) default `static`

```json
{
  "main": "{d.collageBar}",
  "#label": {"link|font": "{font.labelLarge}"}
}
```

### `Dummy`
Technical block: the library may give it size and colour to make placeholders visible.
