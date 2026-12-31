---
name: ui-data-tables-sort-filter-and-pagination
description: Data tables `Table` and `TableFlex` with sorting, search filtering, pagination, sticky headers/columns, lazy rows, and custom cell slots (`TableRecord`, `TableHeaderItem`) in UI libraries on @dxtmisha/constructor. Use when rendering tabular data, sortable columns, or wide tables.
---

# Data Tables (`Table` & `TableFlex`)

Practical guide for rendering structured tabular data with sorting, search, pagination, sticky headers/columns, lazy row rendering, and custom cell slots in Vue 3 UI libraries built on `@dxtmisha/constructor`.

> **Verify your active UI library first**:
> - `Ui*` (`<UiTable>`, `<UiTableFlex>`, `<UiPagination>`) is a placeholder prefix. Replace it with your project's active component prefix (`package.json`, `vite.config.ts`, `src/library/design.ts`, or `ai-types.md`).
> - Confirm each component exists in your active UI library before importing or rendering it.
> - **Design-system-specific props**: each concrete UI library component adds its own props (variants, sizes, palettes, rounding, tokens) on top of `@dxtmisha/constructor` — **always study that component's props in the active library's `ai-types.md` / `props.ts`**.

## Constructors in This Group

**Use ready components first.** A subcomponent is a part of a ready component and has **low priority**: take it only when the props and slots of the ready component cannot do the job.

### Ready Components

| Area | Constructors |
| :--- | :--- |
| Semantic table | `Table` |
| Grid table | `TableFlex` |
| Related row | `Cell` — list or settings row with leading and trailing parts |

### Subcomponents — Low Priority

| Subcomponent | Part of |
| :--- | :--- |
| `TableRecord` | `Table` — one row |
| `TableHeaderItem`, `TableItem` | `TableRecord` — header and data cell |
| `TableFlexRecord` | `TableFlex` — one row |
| `TableFlexHeaderItem`, `TableFlexItem` | `TableFlexRecord` — header and data cell |

Pagination — `ui-tabs-accordions-navigation-and-pagination.md`. Behaviour — `@dxtmisha/constructor:constructor-tables-mechanics.md`.

Related guides: `@dxtmisha/constructor:ui-page-layout-grids-and-galleries.md`, `@dxtmisha/constructor:ui-tabs-accordions-navigation-and-pagination.md`, `@dxtmisha/constructor:ui-scrollbar-sticky-and-headroom-controllers.md`, `@dxtmisha/functional:ui-skeleton-loading-states.md`.

---

## 1. Full Example (`UiTable` with Sort, Search, Sticky & Custom Slots)

```vue
<script setup lang="ts">
import { ref } from 'vue'
import type { SortColumnItem, SortDir } from '@dxtmisha/functional'
import type { TableHeader, TableList } from '@dxtmisha/constructor/Table'

const searchQuery = ref('')
const sortColumn = ref<string>('price')
const sortDir = ref<SortDir>('desc')
const page = ref(1)
const selectedIds = ref<string[]>(['sku-2'])

const header: TableHeader = {
  name: { label: 'Product', showSort: true },
  category: { label: 'Category', showSort: true },
  price: { label: 'Price', align: 'right', showSort: true },
  status: { label: 'Status' }
}

const rows: TableList = [
  { index: 'sku-1', name: 'Mechanical Keyboard', category: 'Peripherals', price: 149, status: 'In stock' },
  { index: 'sku-2', name: '4K Monitor', category: 'Displays', price: 599, status: 'Low stock' },
  { index: 'sku-3', name: 'USB-C Dock', category: 'Adapters', price: 89, status: '*none' }
]

function onSort(item: SortColumnItem) {
  // the third click has no direction: sorting is removed
  sortColumn.value = item.dir ? String(item.column ?? '') : ''
  sortDir.value = item.dir ?? 'asc'
}
</script>

<template>
  <UiTable
    caption="Inventory"
    :header="header"
    :list="rows"
    :columns-width="{ name: 240, price: '120px' }"
    :search="searchQuery"
    :search-columns="['name', 'category']"
    :sort="sortColumn"
    :sort-dir="sortDir"
    :page="page"
    :rows="25"
    :selected="selectedIds"
    :sticky-left="['name']"
    header-top
    sticky-scroll-bottom
    @sort="onSort"
  >
    <!-- Header slot: #header-<column> (fallback #header-default) -->
    <template #header-status="{ value }">
      <span>{{ value?.label ?? 'Status' }}</span>
    </template>

    <!-- Cell slot: #<column> (fallback #default) -->
    <template #price="{ value }">
      <strong>${{ value }}</strong>
    </template>
  </UiTable>
</template>
```

---

## 2. `Table` vs `TableFlex` & Architecture

| Component | DOM Semantics | Contract & Features |
|---|---|---|
| `Table` | HTML `<table>`, `<caption>`, `<colgroup>`, `<thead>`, `<tbody>`, `<tfoot>`, `<tr>`, `<th>`, `<td>` | Full props, events, and slots; best for semantic data tables and `colspan` / `rowspan` |
| `TableFlex` | Flex `<div>`-based grid (`TableFlexRecord`, `TableFlexHeaderItem`, `TableFlexItem`) | Shares `TablePropsBasic`, `TableEmits`, `TableExpose`, and `TableSlots`; supports `colspan` (up to 24) and `rowspan` (up to 12) in multi-row headers/footers with `aria-colspan` / `aria-rowspan` |

---

## 3. Columns, Data Pipeline & Sticky Behavior

### Columns & Cell Value Rules

- **Column resolution (`TableColumns`)**: specify `columns: string[]` explicitly, or omit it to infer keys automatically from `header` (specifically from the last header row object when `header` is an array of `TableHeaders`).
- **`columns-width`**: accepts `Record<string, string | number>`. Numbers convert to `px` (e.g. `240` -> `'240px'`); strings are applied as-is (`'20%'`, `'12rem'`, `'minmax(160px, 2fr)'`). In `Table`, widths apply via `<colgroup><col>`; in `TableFlex`, widths map to CSS Grid `grid-template-columns` tracks via `--<design>-tableFlex-sys-columns` (bare `fr` units and unspecified columns in partial maps become `minmax(<minimum>, <value>)`). In `TableFlex`, a column without a fixed width never gets narrower than `--<design>-tableFlex-columnMinWidth` (`80px` by default), so the table can be wider than its container. The table does not scroll by itself: wrap it in a container with `overflow-x: auto`, otherwise it spills out. Set the minimum to `0px` to squeeze the columns into the container instead.
- **Cell values**: each cell in `header`, `foot`, or `list` is a plain `string | number` (rendered as `label`) or an object of cell props (`TableItem` / `TableHeaderItem`, see `ai-types.md`).
- **Hiding a cell**: passing `'*none'` as a cell value adds the `--none` status class on that cell.
- **Row selection & keys**: the row key (`data-key`) is the `keyValue` field when set, else `item.index`, `item.value`, or the position in the list; `selected` accepts `string | string[]` of these keys.

### Built-in Search, Sort, Pagination & Performance

1. **Pipeline order**: `list` -> `SearchInclude` (`search`, `search-columns`, `search-options`) -> `TableSort` (`sort`, `sort-dir`, `sort-function`) -> `PaginationInclude` (`page`, `rows`).
2. **Sorting**: set `showSort: true` in `TableHeaderItem` entries. The sort control of a header cell cycles ascending → descending → unsorted, updates reactive `sortColumn`/`sortDir` provided to headers, and emits `@sort` with `SortColumnItem`.
3. **Pagination**: defaults `page: 1`. Combine with `<UiPagination>` (`v-model="page"` and `v-model:rows`) to control the active slice.
4. **Sticky & scrolling**:
   - `header-top`: sticks table headers to the top edge.
   - `sticky-left`: array of column keys (e.g. `['name']`) to stick horizontally on the left.
   - `sticky-top`: array of row keys/values to stick vertically.
   - `sticky-scroll-bottom` (default `true`): wraps the table in `ScrollSticky` + `StickyInclude` so a horizontal scrollbar stays pinned to the bottom of the viewport while scrolling tall tables.
5. **Lazy rows & virtualization**: lazy rows are off by default in `Table` (pass `lazy`; `default-height` estimates a row). Virtualization starts by itself above `virtual-threshold` (`64`) rows; `:lazy="false"` turns it off.

---

## 4. Slots & Cell Attributes Reference

| Slot / Prop | Scope & Behavior |
|---|---|
| `#<column>` (fallback `#default`) | Custom data cell renderer receiving `{ item, value, key, index, slotsName, classes }` (`TableRecordItemSlotProps`) |
| `#header-<column>` (fallback `#header-default`) | Custom header cell renderer (`TableRecordItemSlotProps`) |
| `#foot-<column>` (fallback `#foot-default`) | Custom footer cell renderer (`TableRecordItemSlotProps`) |
| `#caption` | Custom table caption content (`caption-bottom` moves caption below the table) |
| `#header` / `#foot` / `#items` / `#body` | Structural overrides receiving `{ columns }` (`#body` receives generic props) |
