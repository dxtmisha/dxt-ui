---
name: ui-page-layout-grids-and-galleries
description: Example-driven guide for page layout hierarchy (Page, Section, Block, Group, PageArea, Area, AreaInclude), structural containers and 12-column grids (Container, Grid, GridItem, Surface, Bleed, Divider), and responsive photo galleries (Collage, CollageItem, CollageBar) in Vue 3 UI libraries built on @dxtmisha/constructor. Use when structuring pages, nesting semantic sections, building 12-column grids, or rendering image collages.
---

# Layout Containers, Grids & Galleries

Practical guide for composing page landmarks, semantic area hierarchies, 12-column grids, surfaces, and image collages in Vue 3 UI libraries built on `@dxtmisha/constructor`.

> **Verify your active UI library first**:
> - `Ui*` (`<UiPage>`, `<UiGrid>`, `<UiCollage>`) is a placeholder prefix. Replace it with your project's active component prefix (`package.json`, `vite.config.ts`, `src/library/design.ts`, or `ai-types.md`).
> - Confirm each component exists in your active UI library before importing or rendering it.
> - **Design-system-specific props**: each concrete UI library component adds its own props (variants, sizes, palettes, rounding, tokens) on top of `@dxtmisha/constructor` — **always study that component's props in the active library's `ai-types.md` / `props.ts`**.

Related guides: `@dxtmisha/constructor:ui-data-tables-sort-filter-and-pagination.md`, `@dxtmisha/constructor:ui-scrollbar-sticky-and-headroom-controllers.md`, `@dxtmisha/functional:ui-skeleton-loading-states.md`, `@dxtmisha/functional:a11y-web-ui-accessibility-wcag-and-aria.md`.

---

## 1. Semantic Area Hierarchy (`Page`, `Section`, `Block`, `Group`, `PageArea`, `Area`)

`Page`, `Section`, `Block`, `Group`, and `Container` inject their current `area` name downward via `AreaInclude` (`setAreaValue` / `AREA_PROP_NAME`). Child components such as `PageArea`, `Area`, `Header`, and `Pagination` read the nearest injected area via `getAreaValue()`.

```vue
<script setup lang="ts">
import { UiArea, UiBlock, UiContainer, UiPage, UiPageArea, UiSection } from '@scope/ui-lib'
</script>

<template>
  <UiPage label="Catalog" description="Browse featured collections.">
    <UiSection label="Highlights" headline="Season 2026">
      <UiBlock label="Filters">
        <!-- PageArea resolves ancestor area ('block') and renders Group -->
        <UiPageArea label="Price Range">
          <UiContainer align="center">
            <UiArea area-default="fallback">
              <template #container>Inside Container</template>
              <template #fallback>Fallback slot</template>
            </UiArea>
          </UiContainer>
        </UiPageArea>
      </UiBlock>
    </UiSection>
  </UiPage>
</template>
```

### Hierarchy & Area Mapping Reference

| Component | Default `area` | Default `tag` | Default `tag-header` | Slots & Key Props |
|---|---|---|---|---|
| `Page` | `'page'` | `'main'` | `'h1'` | Inherits `BlockPropsBasic` & `BlockSlots` (`#headline`, `#label`, `#caption`, `#trailing`, `#description`, `#default`) |
| `Section` | `'section'` | `'section'` | `'h2'` | Inherits `BlockPropsBasic` & `BlockSlots` |
| `Block` | `'block'` | `'div'` | `'h3'` | `label`, `headline`, `description`, `caption`, `icon`, `header-attrs`, `area`, `tag`, `tag-header` |
| `Group` | `'group'` | `'div'` | `'h4'` | Inherits `BlockPropsBasic` & `BlockSlots` |
| `PageArea` | Reads injected area | Delegated | Delegated | Maps parent area: `'container' -> page`, `'page' -> section`, `'section' -> block`, `'block' -> group` (default fallback `'group'`) |
| `Area` | Reads injected area | Slot output | — | Renders slot matching injected area (`#[areaName]`), falling back to `#default`; `area-default` sets a fallback slot name when injected area is empty |

---

## 2. Structural Containers, 12-Column Grid & Surfaces

```vue
<script setup lang="ts">
import { UiBleed, UiContainer, UiDivider, UiGrid, UiGridItem, UiSurface } from '@scope/ui-lib'
</script>

<template>
  <UiContainer align="center">
    <UiGrid align="stretch">
      <UiGridItem base="8" align="start">
        <UiSurface label="Overview" description="Account metrics" tag="article" :cell-attrs="{ divider: true }">
          <p>Main column content</p>
        </UiSurface>
      </UiGridItem>

      <UiGridItem base="4">
        <UiSurface label="Quick Info">
          <p>Sidebar card</p>
          <UiDivider />
          <p>Secondary notes</p>
        </UiSurface>
      </UiGridItem>
    </UiGrid>

    <!-- Full-bleed breakout wrapper inside a centered container -->
    <UiBleed tag="section">
      Full-width banner content
    </UiBleed>
  </UiContainer>
</template>
```

### Containers & Grid Reference

| Component | Key Props & Defaults | Slots & Behavior |
|---|---|---|
| `Container` | `area` (`'container'`), `align` (`'center'` \| `'left'` \| `'right'`) | Centered or aligned max-width wrapper providing `'container'` area context |
| `Grid` | `align` (`'center'` \| `'top'` \| `'bottom'` \| `'stretch'` \| `'baseline'` \| `'start'` \| `'end'`) | 12-column grid container (`#default`) |
| `GridItem` | `base` (`'1'`..`'12'`, default `'1'`), `align` (same values as `Grid`) | Sets `grid-column: span <base>` and `align-self` |
| `Surface` | `tag` (`'div'`), inherits `CellPropsInclude` (`label`, `description`, `caption`, `icon`, `icon-trailing`, etc.) | Surface card wrapper with `#default`, `#body`, `#trailing`, `#label`, `#description`, `#caption` |
| `Bleed` | `tag` (`'div'`) | Breaks child content out of padded parent containers (`#default`) |
| `Divider` | No required props | Renders a visual `<div role="separator">` hairline divider |

---

## 3. Image Galleries (`Collage`, `CollageItem`, `CollageBar`)

`Collage` arranges media items into grid, quilted, woven, or horizontal/vertical masonry layouts and optionally tracks selection via `v-model:selected`:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import type { ListSelectedList } from '@dxtmisha/functional'
import type { CollageExpose } from '@dxtmisha/constructor/Collage'
import type { CollageItemProps } from '@dxtmisha/constructor/CollageItem'

const collageRef = ref<CollageExpose>()
const selectedIds = ref<ListSelectedList>(['photo-1'])

const gallery: CollageItemProps[] = [
  {
    value: 'photo-1',
    image: '/images/mountain.jpg',
    alt: 'Mountain ridge',
    label: 'Dolomites',
    description: 'Morning light',
    span: 'large',
    collageBarPosition: 'bottom'
  },
  {
    value: 'photo-2',
    image: '/images/coast.jpg',
    alt: 'Coastline',
    label: 'Ha Long Bay',
    span: 'tall'
  },
  {
    value: 'photo-3',
    image: '/images/city.jpg',
    alt: 'Night skyline',
    label: 'Hanoi'
  }
]
</script>

<template>
  <UiCollage
    ref="collageRef"
    v-model:selected="selectedIds"
    :images="gallery"
    columns="4"
    variant="quilted"
    :cell-size="180"
    control
    @click="(_event, item) => console.info('Clicked item:', item.value)"
  />
</template>
```

### Collage Reference & Caveats

- **`Collage` props**: `images` (`ListRecord<CollageItem>`), `columns` (`'1'`..`'12'`, default `'4'`), `variant` (`'standard' | 'quilted' | 'woven' | 'masonryHorizontal' | 'masonryVertical'`, default `'standard'`), `cell-size` (`string | number`), `key-value`, `key-label`, `control` (`boolean`), `selected` / `v-model:selected`, `collage-item-attrs`.
- **Interactive selection requires `control`**: without `control`, `Collage` treats selection as read-only (`ModelValueInclude` receives `readonly: !props.control`) and disables `FocusDirectionInclude` arrow-key navigation. When `control` is enabled, selection operates in multi-select toggle mode.
- **`Collage` expose & events**: emits `update:selected`, `update:modelSelected`, `click`, `clickLite`; `CollageExpose` provides `update()` (recalculates masonry/woven/grow layout), `getValue()`, and `getDetail()`.
- **`CollageItem` & `CollageBar`**: each `CollageItem` defaults `tag: 'a'`, `span: 'standard'` (`'standard' | 'banner' | 'huge' | 'large' | 'tall' | 'wide'`), forwards `size` / `coordinator` / `x` / `y` to `Image` (`tagImg: true`), displays check icon `icon-check` (default `'check_circle'`) when selected, and renders `CollageBar` (`tag: 'figcaption'`, `position: 'static' | 'top' | 'bottom'`, `label`, `description`, `button`).
