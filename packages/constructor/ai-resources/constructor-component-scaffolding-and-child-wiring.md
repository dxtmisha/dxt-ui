---
name: constructor-component-scaffolding-and-child-wiring
description: Scaffolding UI components with `npm run ui` (`dxt-ui`), `PropsBasic` generics in props.ts, and wiring `DesignConstructorAbstract`, `ConstrOptions`, `defineRender`, `defineExpose` in <Prefix><Name>.vue. Use when creating, scaffolding, or integrating UI components with Design classes. For editing the constructor itself use `@dxtmisha/constructor:constructor-architecture-and-scaffolding.md`.
---

# Component Scaffolding & Child Wiring (`dxt-ui`, `@dxtmisha/constructor`)

Practical guide for generating UI components with `dxt-ui` (`npm run ui`) and wiring child component prop types and implementations in any UI library built on `@dxtmisha/constructor`.

> **Scaffold with `npm run ui` First**: When adding a new component (or regenerating library exports, styles, and `package.json` entries), run `npm run ui` (`dxt-ui [--name <component>]`) instead of creating component boilerplate manually. Never remove `// :values [!]`, `// :type [!]`, `// :default [!]`, `// :classes-values [!]`, or `// :styles-values [!]` generator markers. Then wire both sides for child elements: `*PropsBasic<...>` generics in `props.ts` and `components` in `<Prefix><Name>.vue` (removing unused imports such as `isFilled` or `inArray` to avoid `TS6133`).

---

## 1. Generating / Updating Components (`npm run ui` / `dxt-ui`)

UI libraries built with `@dxtmisha/scripts` expose `"ui": "dxt-ui"` in `package.json`:

```bash
# Scaffold or update a single component (name normalized to kebab-case)
npx dxt-ui --name dialog
# or via npm script:
npm run ui -- --name dialog

# Regenerate styles, all component structures, library exports, and package.json entries
npm run ui
```

- **What `dxt-ui` generates/updates**: SCSS design tokens & `ui-properties.scss`, component files (`<Prefix><Name>.vue`, `props.ts`, `styleToken.scss`, `index.ts`, `wiki.ts`, `wikiData.ts`, `*.stories.ts`, `*.mdx`, `*AiWiki.vue`), library barrels (`LibraryList`, `LibraryPlugin`, `LibraryMedia`, `LibraryTypes`, `LibraryAiWiki`), and `package.json` `exports` / `"web-types"` entry (the `web-types.json` file itself is generated separately by `dxt-wiki-storm`).

---

## 2. Connecting Property Types (`props.ts`)

When a component is based on a constructor from `@dxtmisha/constructor` (e.g., `Dialog`, `Modal`, `ListMenu`), its base type `*PropsBasic` accepts generic parameters to type child component props:

1. Import the `*Props` types of all dependent child components from their directories.
2. Pass them as generic arguments to `*PropsBasic<...>` in the exact order expected by the constructor, keeping the `propsValues`, `PropsToken`, and `defaults` blocks with their system markers intact.

```typescript
import { type DialogPropsBasic, defaultsDialog } from '@dxtmisha/constructor/Dialog'
import type { WindowProps } from '../Window'
import type { BarsProps } from '../Bars'
import type { IconProps } from '../Icon'
import type { ImageProps } from '../Image'
import type { ButtonProps } from '../Button'
import type { ActionsProps } from '../Actions'

export type DialogProps = DialogPropsBasic<
  WindowProps,
  BarsProps,
  IconProps,
  ImageProps,
  ButtonProps,
  ActionsProps
> & PropsToken
```

---

## 3. Connecting Child Components & `Design` Setup (`<Prefix><Name>.vue`)

Constructor `Design` classes render child elements dynamically and require references to the library's concrete child component implementations:

1. Keep `defineOptions({ name: '<Prefix><Name>', inheritAttrs: false })` so attributes are not duplicated directly onto the root element (`DesignConstructorAbstract` reads `useAttrs()`, merges `class` and `style`, and forwards the remaining attrs via `getAttrs()`).
2. Import the required child components from your UI library and pass them to `components` in the `Design` constructor options.
3. Remove any unused auto-generated imports (such as `isFilled` or `inArray` from `@dxtmisha/functional`) to prevent `TS6133` compilation errors.

```vue
<script setup lang="ts">
import { computed } from 'vue'
import {
  inArray,
  type ConstrClasses,
  type ConstrStyles
} from '@dxtmisha/functional'
import {
  DialogDesign,
  type DialogEmits,
  type DialogSlots
} from '@dxtmisha/constructor/Dialog'

import { UiActions } from '../Actions'
import { UiBars } from '../Bars'
import { UiIcon } from '../Icon'
import { UiWindow } from '../Window'

import { defaults, type DialogProps, propsValues } from './props'
import './styleToken.scss'

defineOptions({
  name: 'UiDialog',
  inheritAttrs: false
})

const emits = defineEmits<DialogEmits>()
const props = withDefaults(defineProps<DialogProps>(), defaults)

// ... classesToken, stylesToken ...

const design = new DialogDesign(
  'ui.dialog',
  props,
  {
    emits,
    classes: classesToken,
    styles: stylesToken,
    components: {
      window: UiWindow,
      bars: UiBars,
      actions: UiActions,
      icon: UiIcon
    }
  }
)

const render = design.render()

defineRender(render)
defineSlots<DialogSlots>()
defineExpose(design.expose())
</script>
```

### Constructor Parameters (`DesignConstructorAbstract`)

When instantiating `new <Name>Design(name, props, options)`, pass:

1. **`name: string`**: Fully qualified design system component name (e.g. `'ui.dialog'`), used as the namespace for generating unique classes and resolving tokens.
2. **`props: Readonly<P>`**: Reactive Vue `props` object passed into the constructor.
3. **`options: ConstrOptions`**: Binds Vue context into the constructor:
   - `components`: Dependency injection map for child Vue components required by the constructor's `Components` type (e.g. `window: UiWindow`).
   - `compMod`: Default/design-level prop modifications keyed by child render index (e.g. `buttonClose`, `iconTrailing`, `cancel`, not only `components` keys). Both an entire entry object (`{ cell: computed(() => ({ primary: props.primary })) }`) and individual properties (`{ buttonClose: { size: 'xs', secondary: true } }`) can be reactive (`Ref`/`ComputedRef`) or static. Merged via `mergeProps(compMod, props)` so explicit constructor/`*Attrs` scalar props override `compMod`, while `class`, `style`, and `on*` handlers merge.
   - **Never override embedded child styles when a prop applies**: do not patch an embedded child component's internal alignment, colors, or states from the parent's `properties.json` or `styleToken.scss` (e.g., styling a child `Button` via `[aria-pressed="true"]` or overriding its internal `justify-content`). Pass the child's props through `compMod` (e.g., `title: { text: true, inverse: true, textAlign: 'between', size: 'sm' }`); if the child lacks that reusable prop or its state (`selected`, `inverse`, etc.) is broken, add or fix it in the child component itself.
   - `emits`: The `defineEmits` function, allowing internal constructor logic to emit Vue events.
   - `classes`: `RefType<ConstrClasses>` (typically `computed`) mapping structural elements and state classes; merged with the constructor's `initClasses()` and external `attrs.class`.
   - `styles`: `RefType<ConstrStyles>` (typically `computed`) for dynamic inline styles; merged with the constructor's `initStyles()` and external `attrs.style`.

---

## 4. Extracting Vue APIs

After instantiation, delegate rendering, exposed methods, and slot typing to the design instance:

- `const render = design.render()` + `defineRender(render)`: Extracts the render function and registers it directly in `<script setup>` without a `<template>` block.
- `defineExpose(design.expose())`: Exposes public methods/state from `initExpose()` together with `elementHtml` (`ComputedRef<E | undefined>` root DOM reference).
- `defineSlots<DialogSlots>()`: Types component slots according to the constructor's contract.
