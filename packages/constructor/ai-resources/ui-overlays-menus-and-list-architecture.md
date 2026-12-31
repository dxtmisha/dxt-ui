---
name: ui-overlays-menus-and-list-architecture
description: Overlays (`Window`, `Modal`, `Dialog`, `Drawer`, `ActionSheet`, `Tooltip`, `Snackbar`, `MotionTransform`) and lists/menus (`List`, `Menu`). Use when choosing or wiring modals, dialogs, drawers, action sheets, tooltips, snackbars, popup menus or item lists.
---

# Overlays, Menus and Lists

Which constructor to take and how to use its UI-library counterpart. Behaviour is described in `@dxtmisha/constructor:constructor-overlays-menus-and-list-mechanics.md`, props and types in `ai-types.md`.

## Constructors in This Group

**Use ready components first.** A subcomponent is a part of a ready component and has **low priority**: take it only when the props and slots of the ready component cannot do the job.

### Ready Components

| Area | Constructors |
| :--- | :--- |
| Windows | `Window`, `Modal`, `Dialog`, `Drawer`, `ActionSheet` |
| Hints and messages | `Tooltip`, `Snackbar` |
| Expanding block | `MotionTransform` |
| Lists | `List` |
| Menus | `Menu`, `MenuButton`, `MenuChip`, `MenuCountry`, `MenuLanguage` |

### Subcomponents — Low Priority

| Subcomponent | Part of |
| :--- | :--- |
| `Arrow` | Pointer of a popup, used by `Tooltip` |
| `SnackbarItem` | `Snackbar` |
| `ListItem`, `ListGroup`, `ListMenu` | `List` — row, group and submenu |

## 1. Components of the Active UI Library

Constructors are not imported into application code.

1. Find the UI package and its component prefix (`package.json`, `vite.config.ts`, the library's `ai-types.md`); the component is `<Prefix><Constructor>`.
2. With the library's Vite plugin use the tags directly, otherwise import `<Prefix><Constructor>`.
3. Check the component's own props in the library: variants, sizes and tokens are added there.

`Ui*` below is a placeholder prefix.

## 2. Choosing

| Need | Take |
| :--- | :--- |
| Popup next to a button, own content | `Window` |
| Window with a title bar and action buttons | `Modal` |
| Confirm or notify with OK / Close | `Dialog` |
| Side or edge panel | `Drawer` |
| Sheet closed by a swipe | `ActionSheet` |
| Short hint on hover or focus | `Tooltip` |
| Temporary notifications | `Snackbar` |
| Block that expands in place or to full screen | `MotionTransform` |
| Rows with groups, search and keyboard | `List` |
| Dropdown list of actions or values | `Menu` (form field with a trigger: `MenuButton`, `MenuChip`) |
| Country or language picker | `MenuCountry`, `MenuLanguage` |

## 3. Examples

```vue
<script setup lang="ts">
import { ref } from 'vue'

const isOpen = ref(false)
const theme = ref('light')
const list = [{ label: 'Light', value: 'light' }, { label: 'Dark', value: 'dark' }]
const snackbar = ref<{ add(item: { data: { label: string } }): void }>()
</script>

<template>
  <UiModal v-model:open="isOpen" bars-label="Settings">
    <template #control="{ binds }">
      <UiButton v-bind="binds" label="Settings" />
    </template>
    <UiMenu v-model:selected="theme" is-selected-by-value :list="list">
      <template #control="{ binds }">
        <UiButton v-bind="binds" :label="theme" />
      </template>
    </UiMenu>
  </UiModal>

  <UiDialog label="Save changes?" @ok="snackbar?.add({ data: { label: 'Saved' } })">
    <template #control="{ binds }">
      <UiButton v-bind="binds" label="Save" />
    </template>
  </UiDialog>

  <UiSnackbar ref="snackbar" />
</template>
```

## Related

- `@dxtmisha/constructor:constructor-component-scaffolding-and-child-wiring.md` — wrapping constructors into `.vue` components
- `@dxtmisha/constructor:constructor-vite-vue-ssr-design-system-setup.md` — auto-imports and SSR teleport setup
- `@dxtmisha/functional:a11y-web-ui-accessibility-wcag-and-aria.md` — ARIA patterns and focus management
