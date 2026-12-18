---
name: vue-dynamic-component-registry-and-design-overrides
description: Register, swap, override default props (via toBind), and lazily render Vue components by logical name using ComponentStorage and ComponentStorageInstance in @dxtmisha/functional. Use when substituting UI component implementations, switching design/theme components globally, or creating dynamic VNode render factories without modifying consumer templates.
---

# Dynamic Component & Design Registry (`ComponentStorage`, `ComponentStorageInstance`)

Practical guide for registering Vue components with default props and swapping component implementations or design defaults by name in `@dxtmisha/functional`.

> **Purpose**: `ComponentStorage` lets you quickly swap a component implementation or override its default props (e.g. switching design-system/theme components globally) by registering a component under a logical name. `ComponentStorage` is shared across the runtime; use `new ComponentStorageInstance(list)` when you need an isolated local registry.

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

// Or register multiple components at once
ComponentStorage.addList([
  { name: 'button', component: CustomThemeButton, props: { appearance: 'outlined' } }
])

// 3. Check & resolve merged props (defaults + call-site overrides via `toBind`)
if (ComponentStorage.has('button')) {
  const resolved = ComponentStorage.get('button', { size: 'lg' })
  // resolved => { component: CustomThemeButton, props: { appearance: 'outlined', size: 'lg' } }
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

### Key Behaviors
- **Override by Name**: Calling `add(name, component, props)` with an existing `name` replaces the stored component and its default `props`, enabling instant design/component substitution across the app.
- **Render Returns a Factory**: `render(...)` returns `() => VNode | undefined` (not an immediate `VNode`), resolving `get()` lazily when invoked inside Vue's render cycle.
- **Prop Merging (`toBind`)**: `get(name, props)` merges registered default `props` with incoming `props` via `toBind(item.props, props)`.
- **Missing Components**: Both `get()` and the function returned by `render()` return `undefined` when `name` is not registered.
