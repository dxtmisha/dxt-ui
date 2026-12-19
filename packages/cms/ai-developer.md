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

#### 2. Component Registration & Usage (`ComponentStorage`)

- **No Direct Component Imports**: Components in `@dxtmisha/cms` **MUST NOT** be imported or connected directly in other components or views.
- **Mandatory Registration**: Every UI component used by the package must be registered in `src/media/components` (for example, in `cmsComponentBasicList.ts` and aggregated in `cmsComponentList.ts`).
- **Resolution via `ComponentStorage`**: Register and consume components exclusively through `ComponentStorage` from `@dxtmisha/functional` (using `ComponentStorage.addList`, `ComponentStorage.get`, `ComponentStorage.has`, or `ComponentStorage.render`), enabling global substitution and default prop overrides by logical name.

```typescript
// src/media/components/cmsComponentBasicList.ts
import type { ComponentStorageList } from '@dxtmisha/functional'
import { D1Button } from '@dxtmisha/d1/D1Button'

export const cmsComponentBasicList: ComponentStorageList = [
  {
    name: 'button',
    component: D1Button
  }
]
```

```typescript
// src/media/components/cmsComponentList.ts
import type { ComponentStorageList } from '@dxtmisha/functional'
import { cmsComponentBasicList } from './cmsComponentBasicList'

export const cmsComponentList: ComponentStorageList = [
  ...cmsComponentBasicList
]
```

```typescript
// Registering and consuming via ComponentStorage
import { ComponentStorage } from '@dxtmisha/functional'
import { cmsComponentList } from './media/components/cmsComponentList'

ComponentStorage.addList(cmsComponentList)

const renderButton = ComponentStorage.render('button', { label: 'Save' })
```

---

#### 3. Composable Naming Rules (`useCms<Entity>`)

- **Mandatory Entity Prefix**: Every property and method returned by a CMS composable (`useCms<Entity>`) **MUST** include the entity name as a prefix or qualifier:
  - State / values: `<entity><Field>` (e.g., `user`, `userSession`, `userRoles`, `userPermissions`, `userLoading`, `userErrorItem`)
  - Boolean flags: `is<Entity><State>` (e.g., `isUserAuthenticated`)
  - Predicates & actions: `<verb><Entity>[<Target>]` (e.g., `hasUserRole`, `hasUserPermission`, `initUser`, `resetUser`)
- **No Unprefixed Generic Names**: Never return bare names such as `loading`, `errorItem`, `session`, `roles`, `init`, or `reset` — this avoids collisions when destructuring multiple composables in the same scope.

```typescript
const {
  user,
  userSession,
  isUserAuthenticated,
  userRoles,
  userPermissions,
  userLoading,
  userErrorItem,
  hasUserRole,
  hasUserPermission,
  initUser,
  resetUser
} = useCmsUser()
```
