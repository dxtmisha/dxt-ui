---
name: ui-tabs-accordions-navigation-and-pagination
description: Example-driven guide for tabs (Tabs, TabsNavigation, TabItem, SegmentControl, SegmentControlItem), expandable accordions (Accordion), breadcrumbs (Breadcrumbs, BreadcrumbItem), side rails (NavigationRail, NavigationRailItem, NavigationItem, NavigationList), full pagination (Pagination), and carousel indicators (CarouselPagination, CarouselPaginationItem, CarouselItem) in Vue 3 UI libraries built on @dxtmisha/constructor. Use when building navigation bars, tabs, accordions, breadcrumbs, pagination, or carousels.
---

# Navigation, Tabs, Accordions & Pagination

Practical guide for tabs, segmented controls, accordions, breadcrumbs, side navigation rails, pagination bars, and carousel controls in Vue 3 UI libraries built on `@dxtmisha/constructor`.

> **Verify your active UI library first**:
> - `Ui*` (`<UiTabs>`, `<UiAccordion>`, `<UiPagination>`) is a placeholder prefix. Replace it with your project's active component prefix (`package.json`, `vite.config.ts`, `src/library/design.ts`, or `ai-types.md`).
> - Confirm each component exists in your active UI library before importing or rendering it.
> - **Design-system-specific props**: each concrete UI library component adds its own props (variants, sizes, palettes, rounding, tokens) on top of `@dxtmisha/constructor` — **always study that component's props in the active library's `ai-types.md` / `props.ts`**.

Related guides: `@dxtmisha/constructor:ui-scrollbar-sticky-and-headroom-controllers.md`, `@dxtmisha/constructor:ui-motion-drag-selection-and-environment-wrappers.md`, `@dxtmisha/constructor:ui-overlays-menus-and-list-architecture.md`, `@dxtmisha/functional:a11y-web-ui-accessibility-wcag-and-aria.md`.

---

## 1. Tabs, Segment Controls & Accordions

```vue
<script setup lang="ts">
import { ref } from 'vue'
import type { ListSelectedList } from '@dxtmisha/functional'

const activeTab = ref<ListSelectedList>('general')
const mode = ref<ListSelectedList>('grid')
const isFaqOpen = ref(false)
</script>

<template>
  <!-- Tabs: TabsNavigation + animated MotionAxis panel -->
  <UiTabs
    v-model:selected="activeTab"
    divider
    :list="[
      { label: 'General', value: 'general' },
      { label: 'Security', value: 'security', badge: '2' },
      { label: 'Billing', value: 'billing' }
    ]"
  >
    <template #general>General settings panel</template>
    <template #security>Security & 2FA panel</template>
    <template #billing>Invoices and cards</template>
  </UiTabs>

  <!-- Segmented toggle strip (no panel body) -->
  <UiSegmentControl
    v-model:selected="mode"
    :list="[
      { label: 'Grid', value: 'grid', icon: 'grid_view' },
      { label: 'List', value: 'list', icon: 'view_list' }
    ]"
  />

  <!-- Expandable Accordion (composes Cell + MotionTransform) -->
  <UiAccordion
    v-model:open="isFaqOpen"
    label="Shipping details"
    description="Standard delivery takes 2-4 business days."
    divider
  >
    <p>Orders placed before 16:00 ship the same day.</p>
  </UiAccordion>
</template>
```

### Tabs, SegmentControl & Accordion Reference

| Component | Composition & Model | Key Props, Slots & Expose |
|---|---|---|
| `Tabs` | `TabsNavigation` + `MotionAxis` + `TabItem`; `v-model:selected` | `list`, `selected`, `divider`, `axis`, `direction`, `animation-height`, `in-dom`; dynamic `#<value>` panel slots rendered with `role="tabpanel"` and `aria-labelledby`; `getValue()`, `getDetail()` |
| `TabsNavigation` | Standalone scrollable tab bar (`HorizontalScroll` + `TabItem`); `v-model:selected` | `horizontal-scroll-bleed: true`, `horizontal-scroll-align: 'left'`, `list`, `divider`, `item-attrs`, `key-label`, `key-value`; `#leading`, `#trailing`; `TabsNavigationExpose.ids()` |
| `SegmentControl` | Specializes `TabsNavigation` with `SegmentControlItem` | Overrides defaults to `horizontal-scroll-align: 'block'`, `horizontal-scroll-bleed: false` |
| `Accordion` | `Cell` head + `MotionTransform` body; `v-model:open` / `open` | `divider: true`, `click-open: true`, `auto-close: true`, `icon-arrow-down`, `cell-attrs`, `motion-transform-attrs`; emits `open`, `update:open`, `update:modelOpen`, `click`, `clickLite`; `AccordionExpose` (`MotionTransformExposeInclude`) |

---

## 2. Breadcrumbs & Navigation Rails

```vue
<script setup lang="ts">
import { UiBreadcrumbs, UiNavigationRail } from '@scope/ui-lib'
</script>

<template>
  <UiBreadcrumbs
    :list="[
      { label: 'Home', to: '/' },
      { label: 'Products', to: '/products' },
      { label: 'Keyboards' }
    ]"
  />

  <UiNavigationRail
    selected="dashboard"
    :list="[
      { label: 'Dashboard', value: 'dashboard', icon: 'dashboard' },
      { label: 'Orders', value: 'orders', icon: 'receipt_long', badge: 4 },
      { label: 'Settings', value: 'settings', icon: 'settings' }
    ]"
    divider
    @click="(_event, item) => console.info('Navigate:', item.value)"
  />
</template>
```

### Navigation Components Reference

| Component | Purpose | Key Props & Behavior |
|---|---|---|
| `Breadcrumbs` | `<nav>` breadcrumb landmark (`aria-label` via `TextBreadcrumbPropsInclude`) | `list` (`BreadcrumbItemProps[]`), `item-attrs`, `is-skeleton`; `BreadcrumbItem` supports `label`, `icon`, `to`, `href`, `back`, `disabled`, `readonly`, `icon-arrow-left`, `icon-arrow-right`; emits `click`, `clickLite` |
| `NavigationRail` | Vertical rail navigation (`NavigationRailItem` / `NavigationItem`, `ListMenu`) | `list`, `selected`, `focus`, `disabled`, `divider`, `tag` (`'div'`), `role` (`'listbox'`), `role-item`, `tabindex` (`0`), `control`, `item-attrs`; emits `click`, `clickLite`, `close`; `NavigationRailExpose` extends `ListExpose` |
| `NavigationList` | Specialized `List` for vertical or horizontal navigation links | Inherits `ListPropsBasic` with `tag: 'a'`, `axis: 'y'` (`'x' \| 'y'`), `divider`; `NavigationItem` defaults `tag: 'a'`, `role: 'option'`, `selection-style: 'none'` |

---

## 3. Full Pagination & Carousel Pagination

```vue
<script setup lang="ts">
import { ref } from 'vue'
import type { CarouselPaginationExpose } from '@dxtmisha/constructor/CarouselPagination'

const currentPage = ref(1)
const rowsPerPage = ref(20)
const activeSlide = ref(1)
const carouselPaginationRef = ref<CarouselPaginationExpose>()
</script>

<template>
  <!-- Table / list pagination -->
  <UiPagination
    v-model="currentPage"
    v-model:rows="rowsPerPage"
    :count="240"
    :menu-rows="[10, 20, 50, 100]"
    show-info
    show-ends
    show-more
  />

  <!-- Carousel indicator + slide controls -->
  <UiCarouselPagination
    ref="carouselPaginationRef"
    v-model:selected="activeSlide"
    type="bullet"
    :count="6"
    :visible="5"
    dynamic
    @change="(index) => console.info('Slide:', index)"
  />
</template>
```

### Pagination & Carousel Reference

| Component | Model & Events | Key Props, Defaults, Slots & Expose |
|---|---|---|
| `Pagination` | `v-model` / `value` (`number`, default `1`), `v-model:rows` (`number`); emits `update:value`, `update:modelValue`, `update:rows`, `update:modelRows`, `click`, `clickLite`, `more`, `moreLite`, `morePrev`, `morePrevLite`, `rows`, `rowsLite` | `count`, `rows`, `menu-rows`, `visible` (`3`), `ends` (`1`), `ellipsis` (`'...'`), `hide-if-one` (`true`), `show-pagination` (`true`), `show-arrows` (`true`), `show-first-last` (`true`), `show-ends`, `show-more`, `show-more-prev`, `show-info`, `show-rows-per-page-label` (`true`), `area`; slots `#leading`, `#info`, `#trailing` |
| `CarouselPagination` | `v-model:selected` / `selected` (`number`, **1-based** `1..count`, clamped automatically); emits `update:selected`, `update:modelSelected`, `change` | `type` (`'bullet' \| 'dot' \| 'line' \| 'fraction' \| 'progressbar'`, default `'bullet'`), `count` (`0`), `visible` (`5`), `hide-if-one` (`true`), `vertical`, `dynamic`, `control` (`true`), `template` (`'[active] / [total]'`), `tag` (`'div'`); slots `#item`, `#fraction`, `#progress`; `CarouselPaginationExpose`: `getSelected()`, `getCount()`, `set(n)`, `next()`, `previous()` |
| `CarouselItem` | Click/keyboard slide item | `image` (`ImagePropsInclude`), `slide`, `total`, `selected`, `snap` (`'start' \| 'center' \| 'end' \| 'none'`, default `'start'`), `hide-unselected`, `click`, `tag` |
