---
name: constructor-maps-properties
description: Per-component properties.json setup for Map, MapControls, MapControl*, MapMarker, MapOverlay. Use when configuring map screens in a UI library; for JSON syntax use `@dxtmisha/constructor:constructor-component-properties-json-and-design-tokens.md`.
---

# Maps: `properties.json`

Configure each component in the UI library file `src/components/Ui/<Name>/properties.json`, then run `npm run ui -- --name <Name>`.

Syntax: `@dxtmisha/constructor:constructor-component-properties-json-and-design-tokens.md`. Which component to take: `@dxtmisha/constructor:ui-maps.md`.

## 1. Rules

- Start with `"main": "{d.<name>}"` (camelCase name): it brings the constructor hooks. Never copy them by hand.
- Only set or extend the keys listed for the component. Tokens in examples are samples: use your library's tokens.
- A variable without default or fallback should get a value, otherwise its style has no effect.
- Control placement (`controlsPadding`, `controlsGap`) belongs to `Map`; button spacing belongs to `MapControls` and each control.

## 2. Components

### `Map`
Set `aspectRatio` (overridden by `~aspectRatio`), `minHeight` (fallback 240px), `controlsPadding`, `controlsGap`. Style `#loading`, `#error`, `#empty`, corner containers.
- Variables: `aspectRatio` (fallback `auto`), `minHeight` (fallback `240px`), `controlsPadding` (fallback `0`), `controlsGap` (fallback `0`)
- Elements: `#stage` `#canvas` `#controls` `#controlsTopStart` `#controlsTopEnd` `#controlsBottomStart` `#controlsBottomEnd` `#overlay` `#loading` `#error` `#empty`
- Modifiers: `~aspectRatio` (wide, standard, square, auto) default `wide`; `~disabled`
- A library usually adds: `~rounded` `~bordered` `~elevated`

```json
{
  "main": "{d.map}",
  "minHeight": "{ref.spacing.64}",
  "controlsPadding": "{sys.spacing.sm}",
  "controlsGap": "{sys.spacing.xs}"
}
```

## 3. Subcomponents

### `MapControls`
Set `gap` and `inset`; `~position` picks the corner.
- Variables: `gap` (fallback `0`), `inset` (fallback `0`)
- Elements: `#item` `#button`
- Modifiers: `~position` (topStart, topEnd, bottomStart, bottomEnd) default `topEnd`; `~direction` (vertical, horizontal) default `vertical`; `~disabled`

```json
{
  "main": "{d.mapControls}",
  "gap": "{sys.spacing.xs}",
  "inset": "{sys.spacing.sm}"
}
```

### `MapControlZoom`
Set `gap`; style `#button`, `#level`, `~direction`.
- Variables: `gap` (fallback `0`)
- Elements: `#button` `#level`
- Modifiers: `~direction` (vertical, horizontal) default `vertical`; `~disabled`

```json
{
  "main": "{d.mapControlZoom}",
  "gap": "{sys.spacing.x}"
}
```

### `MapControlGeolocation`
Style `#button`, `~disabled`.
- Elements: `#button`
- Modifiers: `~disabled`

### `MapControlMapType`
Set `gap`; style `#button`, `#menu`, `#group`.
- Variables: `gap` (fallback `0`)
- Elements: `#button` `#menu` `#group`
- Modifiers: `~direction` (vertical, horizontal) default `horizontal`; `~disabled`

```json
{
  "main": "{d.mapControlMapType}",
  "gap": "{sys.spacing.x}"
}
```

### `MapControlScale`
Set `borderWidth` (scale bar lines, fallback 2px) and `paddingX`.
- Variables: `borderWidth` (fallback `2px`), `paddingX` (fallback `0`)
- Elements: `#bar` `#label`

```json
{
  "main": "{d.mapControlScale}",
  "borderWidth": "{ref.spacing.2px}",
  "paddingX": "{sys.spacing.x}"
}
```

### `MapControlSearch`
Set `width` (fallback 280px) and `maxWidth`.
- Variables: `width` (fallback `280px`), `maxWidth` (fallback `100%`)
- Elements: `#input`
- Modifiers: `~disabled`

```json
{
  "main": "{d.mapControlSearch}",
  "width": "{ref.spacing.64}",
  "maxWidth": "100%"
}
```

### `MapMarker`, `MapOverlay`
No hooks: they draw through the map provider, not CSS.
