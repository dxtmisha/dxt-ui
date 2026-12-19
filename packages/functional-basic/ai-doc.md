### Architecture & Coding Standards (`@dxtmisha/functional-basic`)

Architectural guidelines, class member ordering, TypeScript typing conventions, SSR isolation rules, and primitive helper standards for `@dxtmisha/functional-basic`.

> **Low-Priority Base Library**: `@dxtmisha/functional-basic` is a low-level foundational utility library. All rules in this package have **low priority** — any rules or conventions from other packages take precedence and override these rules on conflict.

---

#### 1. Class Structure & Member Ordering

Organize every class strictly from top to bottom in the following order:

1. **Properties / Variables**: `public` -> `protected` -> `private`
2. **Constructor**: `constructor(...)`
3. **Computed / Reactive Properties**: `computed` and similar reactive fields are **ALWAYS** placed immediately after the constructor
4. **Public Methods**
5. **Protected Methods**
6. **Private Methods**

##### Method Order Within Each Visibility Group
Inside each method group (`public`, `protected`, `private`), order methods strictly by prefix:
1. `get` (native getters)
2. `set` (native setters)
3. `is...`
4. `has...`
5. `get...`
6. `set...`
7. `add...`
8. `remove...`
9. `update...`
10. `reset...`
11. Remaining methods

- **Semantic Pairing & Alphabetical Sort**: Within each prefix subgroup, group methods semantically by logical pairs and axes first (pairs always go together, e.g., `min` / `max`, `width` / `height`, `x` / `y` / `z`), and sort all remaining methods **alphabetically**.

---

#### 2. Naming, Types & Schemas

- **Naming Conventions**: `PascalCase` for classes, interfaces, and types; `camelCase` for methods, functions, and properties; `UPPER_SNAKE_CASE` for constants.
- **Strict TypeScript**: Zero `any` (use `unknown` or generics). Explicit return types are mandatory for **ALL** methods and functions.
- **Exports & Type Files**: Export all interfaces and types. Name all type definition files with the `*Types.ts` suffix.
- **Schemas**: Use `@effect/schema` for schema definitions.

---

#### 3. Isomorphic & SSR Safety (`isDomRuntime`, `ServerStorage`)

All code must be strictly isomorphic across Node/SSR and browser runtimes:
- **No Global Request State**: Never store request- or user-scoped state in module-level variables.
- **DOM Runtime Guards**: Always check `isDomRuntime()` before accessing `window`, `document`, `navigator`, or browser storage APIs.
- **Request-Isolated Singletons**: Wrap lazy singletons in `ServerStorage.get('key', () => new Class())`.

```typescript
import { ServerStorage } from '@dxtmisha/functional-basic'

export class SessionContext {
  public locale = 'en-GB'
}

export function getSessionContext(): SessionContext {
  return ServerStorage.get('app:session-context', () => new SessionContext())
}
```

---

#### 4. Utility & Primitive Function Reuse

ALWAYS reuse primitive helper functions and type guards from `@dxtmisha/functional-basic` (`isFunction`, `executeFunction`, `isFilled`, `isFilledOrNumber`, `isObject`, `isObjectNotArray`, `isString`, `isArray`, etc.) instead of writing custom inline `typeof`, emptiness, or callback checks:

```typescript
import { executeFunction, isFilled, isString } from '@dxtmisha/functional-basic'

export function resolveLabel(
  input: string | (() => string),
  fallback = 'Untitled'
): string {
  const value = executeFunction(input)
  return isString(value) && isFilled(value) ? value : fallback
}
```

---

#### 5. Skills Reporting

- **Always List Used Skills**: Always include a brief section at the end of the response listing which skills (`ai-resources/*.md` or other skills) were read and used during the task.
