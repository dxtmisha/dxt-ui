---
name: ui-scrollbar-sticky-and-headroom-controllers
description: Example-driven guide for scroll and sticky controllers (Scrollbar, HorizontalScroll, ScrollToXInclude, ScrollSticky, StickyInclude, Headroom) in Vue 3 UI libraries built on @dxtmisha/constructor. Use when adding custom scrollbars with edge dividers, wheel-assisted horizontal scrollers, sticky bottom scrollbars, or scroll-aware hiding headers.
---

# Scroll, Sticky & Headroom Controllers

Practical guide for custom scroll containers, horizontal scroll strips, sticky scrollbars, and scroll-reactive headers in Vue 3 UI libraries built on `@dxtmisha/constructor`.

> **Verify your active UI library first**:
> - `Ui*` (`<UiScrollbar>`, `<UiHorizontalScroll>`, `<UiHeadroom>`) is a placeholder prefix. Replace it with your project's active component prefix (`package.json`, `vite.config.ts`, `src/library/design.ts`, or `ai-types.md`).
> - Confirm each component exists in your active UI library before importing or rendering it.
> - **Design-system-specific props**: each concrete UI library component adds its own props (variants, sizes, palettes, rounding, tokens) on top of `@dxtmisha/constructor` — **always study that component's props in the active library's `ai-types.md` / `props.ts`**.

Related guides: `@dxtmisha/constructor:ui-page-layout-grids-and-galleries.md`, `@dxtmisha/constructor:ui-data-tables-sort-filter-and-pagination.md`, `@dxtmisha/constructor:ui-tabs-accordions-navigation-and-pagination.md`, `@dxtmisha/constructor:ui-motion-drag-selection-and-environment-wrappers.md`.

---

## 1. Custom Scroll Containers (`Scrollbar` & `HorizontalScroll`)

```vue
<script setup lang="ts">
import { ref } from 'vue'
import type { HorizontalScrollExpose } from '@dxtmisha/constructor/HorizontalScroll'
import type { ScrollbarEdgeType } from '@dxtmisha/constructor/Scrollbar'

const hScrollRef = ref<HorizontalScrollExpose>()

function onEdge(_isTop: boolean, _isBottom: boolean, edge: ScrollbarEdgeType) {
  console.info('Reached edge:', edge)
}
</script>

<template>
  <!-- Vertical custom scrollbar with edge dividers -->
  <UiScrollbar
    visible
    divider
    divider-hide
    @reach-top="() => console.info('At top')"
    @reach-bottom="() => console.info('At bottom')"
    @edge="onEdge"
  >
    <div style="height: 320px">Scrollable content</div>
  </UiScrollbar>

  <!-- Horizontal wheel-assisted strip -->
  <UiHorizontalScroll ref="hScrollRef" align="left" bleed v-slot="{ classItem, classItemSelected }">
    <button type="button" :class="[classItem, classItemSelected]" @click="hScrollRef?.toSelected()">
      Active Pill
    </button>
    <button type="button" :class="classItem">Second Pill</button>
  </UiHorizontalScroll>
</template>
```

### Scrollbar & HorizontalScroll Reference

| Component / Helper | Key Props & Defaults | Events, Slots & Expose |
|---|---|---|
| `Scrollbar` | `visible`, `divider`, `divider-top`, `divider-bottom`, `divider-hide`, `inverse`, `standard` (disables custom scrollbar styling/width detection), `tag` (`'div'`) | Emits `top(isTop)`, `reach-top()`, `leave-top()`, `bottom(isBottom)`, `reach-bottom()`, `leave-bottom()`, `edge(isTop, isBottom, edge)`; `#default`. Border tracking activates only when `divider`, `divider-top`, or `divider-bottom` is enabled. |
| `HorizontalScroll` | `bleed` (`true`), `align` (`'stretch'` default; `'block' \| 'center' \| 'left' \| 'right'`), `tag` (`'div'`) | Slot `#default="{ classItem, classItemSelected, binds }"`; `HorizontalScrollExpose`: `getElement()`, `toSelected()` |
| `ScrollToXInclude` | Constructor helper (`new ScrollToXInclude(elementRef)`) | Converts vertical mouse-wheel `deltaY` into horizontal `scrollLeft` movement while respecting `scroll-snap-type: x mandatory` (used internally by `HorizontalScroll`) |

---

## 2. Sticky Scrollbars (`ScrollSticky` & `StickyInclude`)

`ScrollSticky` keeps an overflow container's horizontal scrollbar visible inside the viewport while scrolling past tall content (used automatically by `Table` and `TableFlex` when `sticky-scroll-bottom` is enabled):

```vue
<script setup lang="ts">
import { UiScrollSticky } from '@scope/ui-lib'
</script>

<template>
  <UiScrollSticky visible>
    <template #default="{ onResize }">
      <div style="width: 1200px" @click="onResize">Wide content</div>
    </template>
  </UiScrollSticky>
</template>
```

- **Props & slots**: `visible` (`true` default); `#default` receives `{ onResize }`, plus optional `#context` and `#scroll` slots receiving `ScrollStickyBindItem` (`{ ref, class, binds, bindsScroll, bindsContext }`).
- **`StickyInclude` (for constructors)**: checks `StickyInclude.is({ stickyScrollBottom, stickyEnable })` and updates `--*-sys-sticky-top` and height variables on container scroll and resize events.

---

## 3. Scroll-Reactive Header (`Headroom`)

`Headroom` tracks scroll direction and threshold on `scrollElement` (`window`, `HTMLElement`, or CSS selector) to pin or collapse headers as the user scrolls:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import type { HeadroomEventItem } from '@dxtmisha/constructor'
import type { HeadroomExpose } from '@dxtmisha/constructor/Headroom'

const headroomRef = ref<HeadroomExpose>()

function onHeadroomSticky(metrics: HeadroomEventItem) {
  console.info('Sticky:', metrics.isSticky, 'progress:', metrics.transformPercent)
}
</script>

<template>
  <UiHeadroom
    ref="headroomRef"
    disappears
    :transform-threshold="64"
    @headroom-sticky="onHeadroomSticky"
  >
    <header>Top navigation bar</header>
  </UiHeadroom>
</template>
```

- **Props**: `scroll-element` (`ElementOrWindow | string`), `disappears` (`boolean` — hide on scroll down, reveal on scroll up), `transform-threshold` (`number`, default `0`), `tag` (`'div'`).
- **Events**: `headroom-scroll(event: HeadroomEventItem)` and `headroom-sticky(event: HeadroomEventItem)` where `HeadroomEventItem` provides `{ value, disappearsValue, isSticky, transformThreshold, transformValue, transformPercent, valueDifference }`.
- **Expose (`HeadroomExpose`)**: `isSticky()`, `getValues()`, `update()`.
