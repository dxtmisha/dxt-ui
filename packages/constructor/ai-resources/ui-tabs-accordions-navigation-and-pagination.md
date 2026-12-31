---
name: ui-tabs-accordions-navigation-and-pagination
description: Navigation components — Tabs, SegmentControl, Accordion, Steps, Breadcrumbs, NavigationRail, NavigationPanel, Sidebar, Pagination, Carousel in UI libraries on @dxtmisha/constructor. Use when building navigation bars, tabs, accordions, steps, sidebars, breadcrumbs, pagination, or carousels.
---

# Navigation, Tabs, Accordions & Pagination

Practical guide for tabs, segmented controls, accordions, breadcrumbs, side navigation rails, pagination bars, and carousel controls in Vue 3 UI libraries built on `@dxtmisha/constructor`.

> **Verify your active UI library first**:
> - `Ui*` (`<UiTabs>`, `<UiAccordion>`, `<UiPagination>`) is a placeholder prefix. Replace it with your project's active component prefix (`package.json`, `vite.config.ts`, `src/library/design.ts`, or `ai-types.md`).
> - Confirm each component exists in your active UI library before importing or rendering it.
> - **Design-system-specific props**: each concrete UI library component adds its own props (variants, sizes, palettes, rounding, tokens) on top of `@dxtmisha/constructor` — **always study that component's props in the active library's `ai-types.md` / `props.ts`**.

## Constructors in This Group

**Use ready components first.** A subcomponent is a part of a ready component and has **low priority**: take it only when the props and slots of the ready component cannot do the job.

### Ready Components

| Area | Constructors |
| :--- | :--- |
| Tabs | `Tabs`, `TabsNavigation` |
| Disclosure and steps | `Accordion`, `Steps` |
| App navigation | `NavigationRail`, `NavigationList`, `NavigationPanel`, `Sidebar` |
| Page navigation | `Breadcrumbs`, `Pagination`, `Bars` (top bar), `Anchor` (heading link) |
| Carousels | `Carousel`, `CarouselMultiple` |

### Subcomponents — Low Priority

| Subcomponent | Part of |
| :--- | :--- |
| `TabItem` | `Tabs`, `TabsNavigation` |
| `NavigationRailItem` | `NavigationRail` |
| `NavigationItem` | `NavigationList`, `NavigationRail` |
| `BreadcrumbItem` | `Breadcrumbs` |
| `CarouselItem` | `Carousel`, `CarouselMultiple` — one slide |
| `CarouselPagination` | `Carousel`, `CarouselMultiple` |
| `CarouselPaginationItem` | `CarouselPagination` |

`SegmentControl` — forms group. Behaviour — `@dxtmisha/constructor:constructor-navigation-mechanics.md`.

Related guides: `@dxtmisha/constructor:ui-scrollbar-sticky-and-headroom-controllers.md`, `@dxtmisha/constructor:ui-motion-drag-selection-and-environment-wrappers.md`, `@dxtmisha/constructor:ui-overlays-menus-and-list-architecture.md`, `@dxtmisha/functional:a11y-web-ui-accessibility-wcag-and-aria.md`.

---

## 1. Tabs, Segment Controls & Accordions

```vue
<script setup lang="ts">
import { ref } from 'vue'
import type { ListSelectedList } from '@dxtmisha/functional'

const activeTab = ref<string>('general')
const mode = ref<ListSelectedList>('grid')
const isFaqOpen = ref(false)
</script>

<template>
  <!-- Tabs: TabsNavigation + animated MotionAxis panel -->
  <UiTabs
    :selected="activeTab"
    @update:selected="(value) => (activeTab = String(value))"
    :tabs="[
      { label: 'General', value: 'general' },
      { label: 'Security', value: 'security', badge: '2' },
      { label: 'Billing', value: 'billing' }
    ]"
    :tabs-navigation-attrs="{ divider: true }"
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

### Contracts

| Component | Model | Remember |
|---|---|---|
| `Tabs` | `v-model:selected` | the list is `tabs` (**there is no `list` prop**); panel slot name = tab `value`; TypeScript rejects `v-model:selected` — bind `:selected` + `@update:selected` |
| `TabsNavigation` | `v-model:selected` | tab bar without panels |
| `SegmentControl` | `v-model:selected` | `list`; the toggle variant of the tab bar |
| `Accordion` | `v-model:open` | `group` — accordions with one name close each other |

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

### Contracts

| Component | Model | Remember |
|---|---|---|
| `Breadcrumbs` | — | `list` of `BreadcrumbItem` props; mark the current page `readonly` |
| `NavigationRail` | `selected` | `list`; no `v-model`, update `selected` yourself |
| `NavigationList` | `selected` | a `List` of links |
| `NavigationPanel` | `v-model:menu`, `v-model:compact` | menus are slots named by menu id |
| `Sidebar` | `v-model:open` | overlay or static by screen size |
| `Steps` | `v-model` (from `0`) | `items` |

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

### Contracts

| Component | Model | Remember |
|---|---|---|
| `Pagination` | `v-model` (page from `1`), `v-model:rows` | `count` is the number of items, not pages |
| `CarouselPagination` | `v-model:selected` (from `1`) | `count` is the number of slides; subcomponent — `Carousel` already includes it |
| `Carousel`, `CarouselMultiple` | `v-model:selected` (from `1`) | `list`, or slides in slots |
