---
name: vue-dynamic-component-registry-and-design-overrides
description: Register, swap, and render Vue components by logical name with `ComponentStorage`, `ComponentStorageInstance`, and `ComponentStorageOutlet`, overriding default props via toBind. Use when substituting UI component implementations, switching design/theme components, or building dynamic component outlets and VNode render factories.
---

# Dynamic Component & Design Registry (`ComponentStorage`, `ComponentStorageInstance`, `ComponentStorageOutlet`)

Practical guide for registering Vue components with default props and swapping component implementations or design defaults by name in `@dxtmisha/functional`.

> **Purpose**: `ComponentStorage` lets you quickly swap a component implementation or override its default props (e.g. switching design-system/theme components globally) by registering a component under a logical name. Use `<ComponentStorageOutlet />` in Vue SFC templates for wrapperless declarative rendering, or `new ComponentStorageInstance(list)` when you need an isolated local registry.

---

## 1. Registering, Swapping & Rendering Components

```typescript
import { ComponentStorage, ComponentStorageInstance } from '@dxtmisha/functional'
import MyButton from './MyButton.vue'
import CustomThemeButton from './CustomThemeButton.vue'

// 1. Register base component & default props
ComponentStorage.add('button', MyButton, { appearance: 'primary', size: 'md' })

// 2. Quickly swap the component/design by re-registering the same name
ComponentStorage.add('button', CustomThemeButton, { appearance: 'outlined', rounded: true })

// Or register multiple components at once (including lazy resolvers that delegate to a base entry)
ComponentStorage.addList([
  { name: 'button', component: CustomThemeButton, props: { appearance: 'outlined' } },
  { name: 'button-primary', component: () => ComponentStorage.getComponent('button'), props: { appearance: 'primary' } }
])

// 3. Check & resolve merged props (defaults + call-site overrides via `toBind`)
if (ComponentStorage.has('button')) {
  const resolved = ComponentStorage.get('button', { size: 'lg' })
  // resolved => { component: CustomThemeButton, props: { appearance: 'outlined', size: 'lg' } }
  const buttonComponent = ComponentStorage.getComponent('button')
}

// 4. Create a Vue render function `() => VNode | undefined`
const renderButton = ComponentStorage.render(
  'button',
  { class: 'extra-cls' },
  { default: () => 'Save' },
  'save-btn-key' // Optional key (defaults to component name `'button'`)
)

// 5. Isolated registry instance
const localRegistry = new ComponentStorageInstance([
  { name: 'button', component: MyButton }
])
```

## 2. Declarative Rendering with `ComponentStorageOutlet`

Use `ComponentStorageOutlet` inside Vue templates to render any component registered in `ComponentStorage` by `name` without extra wrapper DOM nodes:

```vue
<script setup lang="ts">
import { useTemplateRef } from 'vue'
import {
  ComponentStorageOutlet,
  type ComponentStorageOutletExpose
} from '@dxtmisha/functional'

const buttonOutlet = useTemplateRef<ComponentStorageOutletExpose<{ focus: () => void }>>('buttonOutlet')

const focusButton = (): void => {
  buttonOutlet.value?.getElement()?.focus()
}
</script>

<template>
  <ComponentStorageOutlet
    ref="buttonOutlet"
    name="button"
    class="extra-cls"
    :props="{ size: 'lg' }"
    @click="focusButton"
  >
    Fallback content when `button` is not registered
  </ComponentStorageOutlet>
</template>
```

### Key Behaviors
- **Override by Name**: Calling `add(name, component, props)` with an existing `name` replaces the stored component and its default `props`, enabling instant design/component substitution across the app.
- **Render Returns a Factory**: `render(...)` returns `() => VNode | undefined` (not an immediate `VNode`), resolving `get()` lazily when invoked inside Vue's render cycle.
- **Prop Merging (`toBind` & `mergeProps`)**: `get(name, props)` merges registered default `props` with incoming `props` via `toBind(item.props, props)`; `ComponentStorageOutlet` additionally merges fallthrough `$attrs` via Vue `mergeProps`, where a registered or `:props` value **wins** over a same-named attribute (`class`, `style`, and listeners are combined). Pass overrides through `:props`.
- **Slot Forwarding & Fallback**: `ComponentStorageOutlet` forwards default, named, and scoped slots to the resolved component, renders its `default` slot when `name` is unregistered/omitted, and exposes `getElement<T>()` for typed instance/DOM access.
- **Missing Components**: Both `get()` and the function returned by `render()` return `undefined` when `name` is not registered.
