---
name: ui-page-layout-grids-and-galleries
description: Page layout (Page, PageMain, Footer, Section, Block, Group, Area), grids (Container, Grid, GridItem, Surface, Panel, Bleed, WidgetGrid), and galleries (`Collage`, `CollageItem`, `CollageBar`) in UI libraries on @dxtmisha/constructor. Use when structuring pages, nesting sections, building grids or widget dashboards, or rendering image collages.
---

# Layout Containers, Grids & Galleries

Practical guide for composing page landmarks, semantic area hierarchies, 12-column grids, surfaces, and image collages in Vue 3 UI libraries built on `@dxtmisha/constructor`.

> **Verify your active UI library first**:
> - `Ui*` (`<UiPage>`, `<UiGrid>`, `<UiCollage>`) is a placeholder prefix. Replace it with your project's active component prefix (`package.json`, `vite.config.ts`, `src/library/design.ts`, or `ai-types.md`).
> - Confirm each component exists in your active UI library before importing or rendering it.
> - **Design-system-specific props**: each concrete UI library component adds its own props (variants, sizes, palettes, rounding, tokens) on top of `@dxtmisha/constructor` — **always study that component's props in the active library's `ai-types.md` / `props.ts`**.

## Constructors in This Group

**Use ready components first.** A subcomponent is a part of a ready component and has **low priority**: take it only when the props and slots of the ready component cannot do the job.

### Ready Components

| Area | Constructors |
| :--- | :--- |
| Page hierarchy | `Page`, `Section`, `Block`, `Group`, `PageArea`, `Area` |
| Page landmarks | `PageMain`, `Footer` |
| Containers and grid | `Container`, `Grid`, `Bleed`, `Divider`, `Surface`, `Panel` |
| Dashboards | `WidgetGrid` |
| Galleries | `Collage` |
| Other | `Snippet` (copyable text) |

### Subcomponents — Low Priority

| Subcomponent | Part of |
| :--- | :--- |
| `Header` | Heading of `Page`, `Section`, `Block`, `Group` |
| `GridItem` | `Grid` — **required exception**: `Grid` has only a slot, so write `GridItem` yourself |
| `Widget` | `WidgetGrid` |
| `CollageItem`, `CollageBar` | `Collage` — item and its caption |
| `Dummy` | Technical empty wrapper for places where a component is required |

Behaviour — `@dxtmisha/constructor:constructor-page-layout-mechanics.md`.

Related guides: `@dxtmisha/constructor:ui-data-tables-sort-filter-and-pagination.md`, `@dxtmisha/constructor:ui-scrollbar-sticky-and-headroom-controllers.md`, `@dxtmisha/functional:ui-skeleton-loading-states.md`, `@dxtmisha/functional:a11y-web-ui-accessibility-wcag-and-aria.md`.

---

## Page Landmarks (`PageMain`, `Footer`)

- `PageMain` is a bare `<main>` with area `page`, without a heading. Use `Page` when the page needs its own headline.
- `Footer` is a `<footer>` with area `footer`; `divider` draws a top line, `align` (`start`, `center`, `end`) positions the content.

```vue
<UiPageMain>
  <UiSection label="Highlights" />
</UiPageMain>
<UiFooter divider>Footer content</UiFooter>
```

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

### Area Levels

| Component | Area | Tag | Heading |
|---|---|---|---|
| `Page` | `page` | `main` | `h1` |
| `Section` | `section` | `section` | `h2` |
| `Block` | `block` | `div` | `h3` |
| `Group` | `group` | `div` | `h4` |

- `PageArea` renders the next level under its parent area; `Area` renders the slot named after the area.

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

### Remember

- `Grid` has 12 columns; `GridItem` `base` is the span (`'1'` by default).
- `Bleed` needs the parent padding in the `marginX` CSS variable of the design.
- `WidgetGrid` uses `v-model:list`; `editable` turns on moving and resizing.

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
    imageAttrs: { alt: 'Mountain ridge' },
    label: 'Dolomites',
    description: 'Morning light',
    span: 'large',
    collageBarPosition: 'bottom'
  },
  {
    value: 'photo-2',
    image: '/images/coast.jpg',
    imageAttrs: { alt: 'Coastline' },
    label: 'Ha Long Bay',
    span: 'tall'
  },
  {
    value: 'photo-3',
    image: '/images/city.jpg',
    imageAttrs: { alt: 'Night skyline' },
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

### Remember

- **Selection needs `control`**: without it `selected` is read-only and arrow keys do nothing.
- A `CollageItem` is a link (`tag: 'a'`) by default; its caption is `CollageBar`.
- After changing sizes by hand, call `update()` on the collage ref.
