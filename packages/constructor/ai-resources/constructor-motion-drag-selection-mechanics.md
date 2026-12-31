---
name: constructor-motion-drag-selection-mechanics
description: Motion, drag and selection mechanics — slide slots, FLIP, infinite scroll, data-value items, control classes, SSR wrappers. Use when building on these constructors or debugging them. For usage use `ui-motion-drag-selection-and-environment-wrappers.md`.
---

# Motion, Drag and Selection Mechanics (`@dxtmisha/constructor`)

## 1. Slide Transitions

- `MotionAxis` and `MotionFade`: each slide is a slot named by its key; `selected` picks it.
- Only the needed slides are in the DOM — `inDom` (or `inDomSlide`) keeps them.
- `MotionAxis`: `axis` `x` / `y` / `z`, `direction` `auto` / `next` / `back`, `animationHeight`. A change is finished on `transitionend` — check this when a design removes transitions.
- Expose of `MotionAxis`: `next`, `back`, `to`, directional methods.

## 2. FLIP and Infinite Scroll

- `MotionFlip`: animates position and size changes of its items. `auto` watches by itself; with `auto` off call `update(callback)`.
- `MotionScroll`: two sentinels report `reachTop` / `reachBottom`; `v-model:page`, `minPage`, `maxPage`, `step`, `threshold`, `preserveScroll`. Mark page blocks with `data-motion-scroll-page`. You load the data.

## 3. Items of Drag and Selection

Both take the items from your slot content:

```vue
<UiSelectableArea v-model:selected="ids">
  <template #default="{ className }">
    <div v-for="card in cards" :key="card.id" :class="className" :data-value="card.id" />
  </template>
</UiSelectableArea>
```

- An item needs both the class from the slot and `data-value`.
- `DraggableWrapper` control: `className`, `classClick` (handle), `classDrop` (zone), `classPosition`, `classSelected`. `delay` separates a drag from a click or scroll. Events `drop`, `position` — reorder your data yourself (expose `toNewPosition(values, params)` returns the new order).
- `SelectableArea`: frame selection with the pointer (a finger has to rest first, so a swipe still scrolls), `Shift` for a range, `Ctrl` / `⌘` to add, keyboard with `Enter` / `Space`, `Escape` cancels. Expose `reset`, `setSelected`.
- Both ignore input while `disabled`.

## 4. SSR Wrappers

- `ClientOnly` renders the slot after mount; `clientOnly: false` renders at once. The server output is empty — reserve the space.
- `ComponentOutlet` renders a component registered in `ComponentStorage` by `name` with `props`; slots are passed through.
