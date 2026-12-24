---
name: ui-motion-drag-selection-and-environment-wrappers
description: Motion transitions (`MotionAxis`, `MotionFlip`, `MotionSticky`), `DraggableWrapper`, `SelectableArea`, and SSR/dynamic wrappers (`ComponentOutlet`, `ClientOnly`, `Dummy`). Use when animating transitions, drag-and-drop sorting, marquee selection, or client-only rendering. For MotionTransform use `@dxtmisha/constructor:ui-overlays-menus-and-list-architecture.md`.
---

# Motion, Drag, Selection & Environment Wrappers

Practical guide for axis/FLIP/sticky transitions, drag-and-drop reordering, marquee multi-selection, dynamic component outlets, and SSR client-only wrappers in Vue 3 UI libraries built on `@dxtmisha/constructor`.

> **Verify your active UI library first**:
> - `Ui*` (`<UiMotionAxis>`, `<UiDraggableWrapper>`, `<UiClientOnly>`) is a placeholder prefix. Replace it with your project's active component prefix (`package.json`, `vite.config.ts`, `src/library/design.ts`, or `ai-types.md`).
> - Confirm each component exists in your active UI library before importing or rendering it.
> - **Design-system-specific props**: each concrete UI library component adds its own props (variants, sizes, palettes, rounding, tokens) on top of `@dxtmisha/constructor` — **always study that component's props in the active library's `ai-types.md` / `props.ts`**.

Related guides: `@dxtmisha/constructor:ui-overlays-menus-and-list-architecture.md` (`MotionTransform`), `@dxtmisha/constructor:ui-tabs-accordions-navigation-and-pagination.md`, `@dxtmisha/constructor:ui-scrollbar-sticky-and-headroom-controllers.md`.

---

## 1. Motion Transitions (`MotionAxis`, `MotionFlip`, `MotionSticky`)

```vue
<script setup lang="ts">
import { ref } from 'vue'
import type { MotionAxisExpose } from '@dxtmisha/constructor/MotionAxis'
import type { MotionFlipExpose } from '@dxtmisha/constructor/MotionFlip'

const step = ref<'step1' | 'step2' | 'step3'>('step1')
const axisRef = ref<MotionAxisExpose>()
const flipRef = ref<MotionFlipExpose>()
const isHeaderSticky = ref(false)
const items = ref(['Alpha', 'Beta', 'Gamma'])

async function shuffleItems() {
  await flipRef.value?.update(() => {
    items.value = [...items.value].reverse()
  })
}
</script>

<template>
  <!-- Directional multi-pane slide transition (one named slot per slide) -->
  <UiMotionAxis ref="axisRef" v-model:selected="step" axis="x" direction="auto" animation-height>
    <template #step1>Step 1 content</template>
    <template #step2>Step 2 content</template>
    <template #step3>Step 3 content</template>
  </UiMotionAxis>

  <!-- Automatic or manual FLIP layout animation -->
  <UiMotionFlip ref="flipRef" auto>
    <div v-for="entry in items" :key="entry">{{ entry }}</div>
  </UiMotionFlip>
  <button type="button" @click="shuffleItems">Reverse</button>

  <!-- Sticky observer applying CSS class & emitting sticky(status) -->
  <UiMotionSticky class-activity="is-pinned" @sticky="(status) => (isHeaderSticky = status)">
    <div>Sticky bar ({{ isHeaderSticky ? 'pinned' : 'normal' }})</div>
  </UiMotionSticky>
</template>
```

### Motion Components Reference

| Component | Key Props & Defaults | Events, Slots & Expose |
|---|---|---|
| `MotionAxis` | `selected` / `v-model:selected` (`string \| number`), `axis` (`'x'` default \| `'y'` \| `'z'`), `direction` (`'auto'` default \| `'next'` \| `'back'`), `animation-height`, `in-dom`, `in-dom-slide` | Dynamic named slots `#[slideKey]`; emits `update:selected`, `update:modelSelected`, `motion-axis`, `start`, `end`; `MotionAxisExpose`: `next()`, `back()`, `to(sel)`, `top(sel)`, `right(sel)`, `bottom(sel)`, `left(sel)`, `up(sel)`, `down(sel)` |
| `MotionFlip` | `auto` (`true` default), `disabled` | Slot `#default`; `MotionFlipExpose`: `update(callback: () => Promise<void> \| void)`, `stop()` |
| `MotionSticky` | `element-scroll` (`string \| HTMLElement \| Window`, defaults to `window`), `class-activity` (`string` toggled on sticky state), `tag` (`'div'`) | Emits `sticky(status: boolean)`; `#default` |
| `MotionTransform` | Morphing head/body collapse transition (used by `Accordion`) | Documented in `@dxtmisha/constructor:ui-overlays-menus-and-list-architecture.md` |

---

## 2. Drag-and-Drop & Marquee Selection (`DraggableWrapper`, `SelectableArea`)

Both components match child elements via `data-value="..."` attributes and expose scoped slot helper classes:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import type {
  DraggableWrapperEventParameters,
  DraggableWrapperExpose
} from '@dxtmisha/constructor/DraggableWrapper'
import type { SelectableAreaExpose } from '@dxtmisha/constructor/SelectableArea'

const draggableRef = ref<DraggableWrapperExpose>()
const selectableRef = ref<SelectableAreaExpose>()

const cards = ref([
  { value: 'c1', title: 'Design' },
  { value: 'c2', title: 'Build' },
  { value: 'c3', title: 'Test' }
])
const selectedCards = ref<string[]>(['c1'])

function onPosition(params: DraggableWrapperEventParameters) {
  if (draggableRef.value) {
    cards.value = draggableRef.value.toNewPosition(cards.value, params)
  }
}
</script>

<template>
  <!-- Drag-and-drop reordering -->
  <UiDraggableWrapper ref="draggableRef" :delay="120" @position="onPosition">
    <template #default="{ className, classClick }">
      <div v-for="card in cards" :key="card.value" :class="className" :data-value="card.value">
        <span :class="classClick">::</span>
        <span>{{ card.title }}</span>
      </div>
    </template>
  </UiDraggableWrapper>

  <!-- Pointer marquee & keyboard multi-selection -->
  <UiSelectableArea ref="selectableRef" v-model:selected="selectedCards">
    <template #default="{ className, classSelection, selected }">
      <div
        v-for="card in cards"
        :key="card.value"
        :class="[className, selected.includes(card.value) ? classSelection : '']"
        :data-value="card.value"
      >
        {{ card.title }}
      </div>
    </template>
  </UiSelectableArea>
</template>
```

### Interaction Wrappers Reference

- **`DraggableWrapper`**:
  - **Props**: `delay` (`number | string`), `disabled`, `classes-square`, `tag` (`'div'`).
  - **Scoped slot (`DraggableWrapperControl`)**: `{ className, classClick, classDrop, classPosition, classSelected }`. Add `className` and `data-value` to draggable items, `classClick` to drag handles, and `classDrop` to drop zones.
  - **Events & Expose**: emits `drop(params)` and `position(params)` (`DraggableWrapperEventParameters`: `{ active, selection, to, value, valueActive, valueSelection, valueTo, before }`); `DraggableWrapperExpose.toNewPosition(values, parameters)` returns the reordered array.
- **`SelectableArea`**:
  - **Marquee gesture**: a mouse starts the square at once; a finger has to rest for 400 ms first, so a swipe keeps scrolling the page. A gesture cancelled by the browser or by `Escape` restores the previous selection. An `Escape` press that cancels the square or clears the selection does not reach outer overlays.
  - **Props**: `selected` / `v-model:selected` (`string | string[]`), `active`, `disabled`, `tag` (`'div'`).
  - **Scoped slot (`SelectableAreaControl`)**: `{ className, classSelection, classClick, onClick, onKeydown, selected }`.
  - **Events & Expose**: emits `update:selected`, `update:modelSelected`, `selected(params: SelectableAreaEventParameters)`; `SelectableAreaExpose` provides `setSelected(value)` and `reset()`.

---

## 3. Dynamic & SSR Environment Wrappers (`ComponentOutlet`, `ClientOnly`, `Dummy`)

```vue
<script setup lang="ts">
import { ComponentStorage } from '@dxtmisha/functional'
import CustomCard from './CustomCard.vue'

// Register once at startup or plugin setup
ComponentStorage.add('custom-card', CustomCard, { variant: 'elevated' })
</script>

<template>
  <!-- Resolves 'custom-card' from ComponentStorage and forwards props & slots -->
  <UiComponentOutlet name="custom-card" :props="{ title: 'Dynamic widget' }" />

  <!-- Defers DOM-only widgets until client mount in SSR apps -->
  <UiClientOnly>
    <BrowserOnlyChart />
  </UiClientOnly>
</template>
```

- **`ComponentOutlet`**: looks up `name` in `ComponentStorage` (`@dxtmisha/functional`), merges stored default props with `:props`, forwards `#default` and named slots, falls back to `#default` if unregistered, and exposes `getElement()`.
- **`ClientOnly`**: defaults `client-only: true`; skips rendering `#default` during SSR / before mount unless `client-only` is set to `false`.
- **`Dummy`**: minimal placeholder constructor with an empty `DesignLogicAbstract` lifecycle contract.
