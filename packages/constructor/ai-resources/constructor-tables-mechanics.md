---
name: constructor-tables-mechanics
description: Table mechanics — column resolution, cell objects, data pipeline, sort cycle, sticky rows and columns, virtualization, data attributes, Cell. Use when building on Table constructors or debugging rendering. For usage examples use `ui-data-tables-sort-filter-and-pagination.md`.
---

# Tables Mechanics (`@dxtmisha/constructor`)

## 1. Structure

`Table` → `TableRecord` (row) → `TableHeaderItem` / `TableItem` (cell). `TableFlex` → `TableFlexRecord` → `TableFlexHeaderItem` / `TableFlexItem` repeats the same contract with `div` elements. A change in `Table` usually affects both.

- Elements: `__table`, `__colgroup`, `__col`, `__header`, `__items`, `__foot`, `__caption`.
- Cell elements: `__label`, `__description`; header also `__body`, `__sort`, `__tooltip`.
- Data attributes: `data-key` on rows, `data-col` on `<col>`, `data-index`, `data-value`, `data-sticky-top` on cells. Cells of `TableFlex` use `data-colspan` / `data-rowspan`.

## 2. Data Pipeline

`list` → search → sort → page → rows.

- Columns: `columns`, else the keys of the last `header` row.
- A cell value is a primitive (its `label`) or a props object of the cell; `'*none'` adds `--none`.
- The row key (`data-key`, matched by `selected`) is the `keyValue` field when set, else `item.index`, `item.value`, or the position in the list.
- Pagination works only with a filled `list`. The `sort` event carries no direction on the third click.

## 3. Sorting

| Click on a sortable header | Direction |
| :--- | :--- |
| not sorted | ascending |
| `asc` | `desc` |
| `desc` | sorting removed |

- A click overrides the `sort` / `sortDir` props and emits `sort`. Changing those props resets the override.
- The table shares the current column and direction with header cells through `provide` — a custom header cell reads them by injection.

## 4. Sticky

- `headerTop` — header; `stickyLeft` — column keys; `stickyTop` — row keys.
- `stickyScrollBottom` (default) keeps the horizontal scrollbar at the bottom of the screen (`ScrollSticky`).
- Sticky row offsets are set as CSS variables `--<component>-sys-sticky-row-<name>`.
- `bleed` stretches the table by the CSS variable `marginBleedX` (negative margin plus the same padding inside) — the parent or the design sets it.

## 5. Lazy Rows and Virtualization

- Lazy rows are off in `Table` and on in `TableFlex`.
- **Virtualization starts by itself** above `virtualThreshold` rows (64): a window of rows with spacers (`data-table-spacer`, `data-virtual-index`). `:lazy="false"` turns it off.
- A row outside the window is not in the DOM — keep its state in data, not in the row.

## 6. `Cell`

A row for lists and settings with leading, body and trailing parts; `dynamic` / `dynamicHover` make it react to the pointer. `Accordion` uses it as the header.
