---
name: constructor-data-tables-properties
description: Per-component properties.json setup for Table, TableFlex, Cell and table subcomponents. Use when configuring tables or list rows in a UI library; for JSON syntax use `@dxtmisha/constructor:constructor-component-properties-json-and-design-tokens.md`.
---

# Data Tables and Rows: `properties.json`

Configure each component in the UI library file `src/components/Ui/<Name>/properties.json`, then run `npm run ui -- --name <Name>`.

Syntax: `@dxtmisha/constructor:constructor-component-properties-json-and-design-tokens.md`. Which component to take: `@dxtmisha/constructor:ui-data-tables-sort-filter-and-pagination.md`.

## 1. Rules

- Start with `"main": "{d.<name>}"` (camelCase name): it brings the constructor hooks. Never copy them by hand.
- Only set or extend the keys listed for the component. Tokens in examples are samples: use your library's tokens.
- A variable without default or fallback should get a value, otherwise its style has no effect.
- `TableFlex*` constructors inherit their `Table*` twins (`link|table`, `link|tableRecord` and so on): configure cells and borders once in the `Table*` file.
- `Table` and `TableFlex` rows and cells are styled in the record and item files, not in `Table`.

## 2. Components

### `Table`
Set `marginBleedX` (negative side margin for `~bleed`); style `#header`, `#foot`, `#caption`.
- Variables: `marginBleedX`
- Elements: `#table` `#colgroup` `#col` `#header` `#foot` `#items` `#caption`
- Modifiers: `~headerTop`; `~captionBottom`; `~bleed`

```json
{
  "main": "{d.table}",
  "marginBleedX": "{?layout.marginX}"
}
```

### `TableFlex`
Inherits `Table`; add only grid specific styles.
- Inherits: `"link|table": "{d.table}"`

```json
{
  "main": "{d.tableFlex}",
  "link|table": "{?table}"
}
```

### `Cell`
Set `border-width`, `border-color` (divider) and state selectors; style `#contextLeading`, `#context`, `#contextTrailing`, `#label`, `#description`, `#caption`. `~dividerLabel` moves the divider under the text only.
- Variables: `border-width`, `border-color`
- Elements: `#contextLeading` `#context` `#contextTrailing` `#label` `#description` `#caption` `#icon` `#trailing` `#body` `#loading`
- Modifiers: `~focus`; `~selected`; `~readonly`; `~disabled`; `~dynamic`; `~dynamicHover`; `~divider` on by default; `~dividerLabel` (always, none); `~iconTop`
- A library usually adds: `~paddingByIndent` `~padding`

```json
{
  "main": "{d.cell}",
  "border-width": "{sys.spacing.outline}",
  "border-color": "{sys.palette.outline}"
}
```

## 3. Subcomponents

### `TableRecord`
Style row states `selected`, `disabled`.
- States: `selected` `disabled`

### `TableHeaderItem`
Inherits `TableItem`; style `#body`, `#sort`, `#tooltip`.
- Inherits: `"link|tableItem": "{d.tableItem}"`
- Elements: `#body` `#sort` `#tooltip`

```json
{
  "main": "{d.tableHeaderItem}",
  "link|tableItem": "{?tableItem}",
  "link|font": "{font.labelLarge}"
}
```

### `TableItem`
Set border variables (`border-styleX`, `border-styleY`, `border-width`, `border-color`, `border-opacity`); define `~selected`, `~dividerX`, `~dividerY`, `~stickyTop`, `~stickyLeft` (sticky cells need a background).
- Variables: `border-styleX` (fallback `solid`), `border-styleY` (fallback `solid`), `border-width`, `border-color`, `border-opacity`
- Elements: `#label` `#description`
- Modifiers: `~align` (left, center, right) default `left`; `~alignVertical` (top, center, bottom) default `center`; `~dividerX`; `~dividerY`; `~labelClamp`; `~stickyTop`; `~stickyLeft`
- States: `selected` `disabled`
- A library usually adds: `~selected` `~disabled`

```json
{
  "main": "{d.tableItem}",
  "link|font": "{font.bodyMedium}",
  "border-styleX": "dashed",
  "border-width": "{sys.spacing.outline}",
  "border-color": "{sys.palette.outline}",
  "border-opacity": "{sys.opacity.border}"
}
```

### `TableFlexRecord`
Set `minHeight` (intrinsic height for lazy rendering, fallback 32px).
- Variables: `minHeight` (fallback `32px`)
- Inherits: `"link|tableRecord": "{d.tableRecord}"`

```json
{
  "main": "{d.tableFlexRecord}",
  "link|tableRecord": "{?tableRecord}",
  "minHeight": "{ref.spacing.8}"
}
```

### `TableFlexHeaderItem`
Inherits `TableHeaderItem`.
- Inherits: `"link|tableHeaderItem": "{d.tableHeaderItem}"`

```json
{
  "main": "{d.tableFlexHeaderItem}",
  "link|tableHeaderItem": "{?tableHeaderItem}"
}
```

### `TableFlexItem`
Inherits `TableItem`.
- Inherits: `"link|tableItem": "{d.tableItem}"`

```json
{
  "main": "{d.tableFlexItem}",
  "link|tableItem": "{?tableItem}"
}
```
