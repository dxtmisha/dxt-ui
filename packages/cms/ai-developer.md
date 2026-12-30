### Architecture & Development Standards (`@dxtmisha/cms`)

Architectural guidelines, scope boundaries, and mandatory component registration rules for `@dxtmisha/cms`.

> **Frontend-Only Package**: `@dxtmisha/cms` provides the ready-made frontend part for low-level building of a CMS system. Only client-side functionality belongs here.

---

#### 1. Scope

Only frontend-related functionality is implemented in this package:
- Working with the API
- UI components
- Other client-side CMS building blocks

- **Strict Isolation from Backend Packages**: It is **STRICTLY FORBIDDEN** to import, reference, reuse, or depend on anything from `@dxtmisha/cms-api` or `@dxtmisha/cms-nitro`.

---

#### 2. Component Registration & Usage (`ComponentStorageOutlet` & `ComponentStorage`)

- **No Direct Component Imports or `ComponentStorage` Calls in SFCs**: UI library components (such as `@dxtmisha/d1`) **MUST NOT** be imported directly in `@dxtmisha/cms` views/components, and `ComponentStorage.get(...)` / `ComponentStorage.render(...)` **MUST NOT** be called directly inside Vue components.
- **No Direct `@dxtmisha/d1` Usage — Stop & Ask When Missing**: Nothing from `@dxtmisha/d1` may be used directly inside `@dxtmisha/cms` components or views (no direct component imports, classes, or utilities), and raw HTML tags or custom markup must never be used as a substitute for a UI component. Everything **MUST** be rendered through `<ComponentStorageOutlet name="..." />` from `@dxtmisha/functional`. If a required component is missing from `src/media/components/`, **STOP and ask the developer to add it** to `src/media/components/cmsComponentBasicList.ts` (and, when modified appearance/variant `props` are needed, to `src/media/components/cmsComponentAppearanceList.ts`).
- **Render via `ComponentStorageOutlet`**: Every registered UI component used inside `@dxtmisha/cms` components/views **MUST** be rendered via `ComponentStorageOutlet` from `@dxtmisha/functional` (`<ComponentStorageOutlet name="..." :props="{ ... }" />`), accessing the inner component instance or DOM element through `getElement()` when needed.
- **Pure Base Registry (`cmsComponentBasicList.ts`)**: `src/media/components/cmsComponentBasicList.ts` **MUST** always contain only pure, unmodified base UI components (`name` and `component`, without any `props` modifications).
- **Separate Entry for Appearance Overrides**: Whenever a component requires modified appearance-related `props` (e.g., `palette`, `primary`, `secondary`, `outline`, `size`, `roundedFull`), do **NOT** pass those props in templates and do **NOT** modify `cmsComponentBasicList.ts`. Register a separate entry with a dedicated `name` and `props` in `src/media/components/` (for example, in `src/media/components/cmsComponentAppearanceList.ts`, aggregated in `src/media/components/cmsComponentList.ts`) and render it via `<ComponentStorageOutlet name="..." />`.
- **App Registration**: Register `cmsComponentList` at application startup via `ComponentStorage.addList(cmsComponentList)` so `ComponentStorageOutlet` can resolve all registered names globally.
- **Mandatory Subcomponent Decomposition**: Never build monolithic mega-components — split multi-step flows, distinct UI regions, action bars, or large SFCs into focused `.vue` files inside `subcomponents/` with narrow `defineExpose` focus helpers (see `@dxtmisha/functional:vue-component-implementation-standards.md`).
- **Keep Subcomponent Props Inline**: Do **NOT** extract `props` types for internal subcomponents (`subcomponents/*.vue`) into the parent component's `types.ts`. Define them inline directly in `defineProps<{ ... }>()` inside the subcomponent SFC.

```typescript
// src/media/components/cmsComponentBasicList.ts (always pure, no props overrides)
import type { ComponentStorageList } from '@dxtmisha/functional'
import { D1Alert } from '@dxtmisha/d1/D1Alert'
import { D1Button } from '@dxtmisha/d1/D1Button'

export const cmsComponentBasicList: ComponentStorageList = [
  {
    name: 'alert',
    component: D1Alert
  },
  {
    name: 'button',
    component: D1Button
  }
]
```

```typescript
// src/media/components/cmsComponentAppearanceList.ts (separate entries for appearance props)
import {
  ComponentStorage,
  type ComponentStorageList
} from '@dxtmisha/functional'

export const cmsComponentAppearanceList: ComponentStorageList = [
  {
    name: 'alert-error',
    component: () => ComponentStorage.getComponent('alert'),
    props: {
      palette: 'red'
    }
  }
]
```

```typescript
// src/media/components/cmsComponentList.ts
import type { ComponentStorageList } from '@dxtmisha/functional'
import { cmsComponentAppearanceList } from './cmsComponentAppearanceList'
import { cmsComponentBasicList } from './cmsComponentBasicList'

export const cmsComponentList: ComponentStorageList = [
  ...cmsComponentBasicList,
  ...cmsComponentAppearanceList
]
```

```typescript
// Registering the component list at app initialization
import { ComponentStorage } from '@dxtmisha/functional'
import { cmsComponentList } from './media/components/cmsComponentList'

ComponentStorage.addList(cmsComponentList)
```

```vue
<!-- Consuming components inside @dxtmisha/cms SFCs -->
<ComponentStorageOutlet
  name="alert-error"
  :props="{ label: errorMessage }"
/>
```

---

#### 3. Logical Icon Registry (`CmsIcon` & `cmsIconList`)

- **No Hardcoded Icon Names in Components**: Never hardcode icon names (e.g., `'light_mode'`, `'dark_mode'`) directly inside `@dxtmisha/cms` components. Register logical icon mappings in `src/media/icons/cmsIconList.ts` and resolve them via `CmsIcon.get('<name>')`.
- **Overriding Icons**: Applications can override any CMS icon via `initCms({ icons: { ... } })`, `initCmsIcons({ ... })`, or `CmsIcon.set(...)` / `CmsIcon.setList(...)`.

---

#### 4. Localization & UI Text (`useTranslateRef`)

- **All UI Texts via `useTranslateRef`**: Every user-visible string in `@dxtmisha/cms` components (headings, descriptions, field labels, button labels, error messages, empty states, ARIA attributes, and defaults) **MUST** be resolved reactively through `useTranslateRef` (or its shorthand `t`) from `@dxtmisha/functional`.
- **No Hardcoded Copy**: Do not hardcode user-visible strings directly in templates, props defaults, or script logic.
- **Strict Key Typing**: Always pass translation key arrays with `as const` (e.g., `useTranslateRef(['cms-auth-title', 'cms-auth-submit'] as const)`) so TypeScript infers exact keys on the returned `ShallowRef`.
- **Dynamic Replacements**: For dynamic or reactive placeholders, load the template key via `useTranslateRef` and format it with `applyTemplate` inside `computed()`.
- **Subcomponents Resolve Their Own Translations**: Subcomponents inside `subcomponents/` **MUST** resolve their own user-visible strings directly via `useTranslateRef` (and `applyTemplate` inside `computed()` for dynamic placeholders) instead of receiving pre-translated label, message, or notice props from the parent component.

---

#### 5. Import Grouping & Ordering

In `@dxtmisha/cms` components and TypeScript files, organize `import` statements into four distinct groups separated by a single blank line (omitting empty groups), preferably sorted alphabetically within each group:

1. **External & workspace libraries**: `vue` first, followed by external and workspace packages (`@dxtmisha/functional`, `@dxtmisha/functional-basic`, etc.) in alphabetical order.
2. **Local composables, classes, and media/data**: `composables/*`, `classes/*`, `media/*` in alphabetical order.
3. **Vue components**: local/subcomponent `.vue` imports in alphabetical order.
4. **Types, enums, and local `./types`**: `types/*`, `../types`, and `./types` in alphabetical order.

```typescript
import { computed } from 'vue'
import { ComponentStorageOutlet, useTranslateRef } from '@dxtmisha/functional'
import { applyTemplate } from '@dxtmisha/functional-basic'

import { useCmsPasswordReset } from '../../../composables/useCmsPasswordReset'
import { useCmsPasswordResetFormChannel } from '../../../composables/useCmsPasswordResetForm/useCmsPasswordResetFormChannel'
import { useCmsPasswordResetFormStepRequest } from '../../../composables/useCmsPasswordResetForm/useCmsPasswordResetFormStepRequest'

import CmsPasswordResetFormChannel from './CmsPasswordResetFormChannel.vue'
import CmsPasswordResetFormError from './CmsPasswordResetFormError.vue'
import CmsPasswordResetFormInputEmail from './CmsPasswordResetFormInputEmail.vue'
import CmsPasswordResetFormInputPhone from './CmsPasswordResetFormInputPhone.vue'
import CmsPasswordResetFormSubmitButton from './CmsPasswordResetFormSubmitButton.vue'

import { CmsPasswordResetChannel } from '../../../types/user/cmsPasswordResetTypes'
```
