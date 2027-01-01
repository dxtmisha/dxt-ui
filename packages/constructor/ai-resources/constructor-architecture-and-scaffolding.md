---
name: constructor-architecture-and-scaffolding
description: Architecture of component constructors in @dxtmisha/constructor — `npm run constructor` (`dxt-constructor`), `DesignLogicAbstract`, `DesignConstructorAbstract`. Use when creating, extending, or editing a constructor or DesignLogic orchestrator. For UI-library wrappers use `@dxtmisha/constructor:constructor-component-scaffolding-and-child-wiring.md`.
---

# Constructor Architecture & Scaffolding Guide

This guide defines the architecture, code generation workflow (`npm run constructor`), file contracts, `DesignLogicAbstract` orchestration, lifecycle rules, and testing standards for component constructors built on `@dxtmisha/constructor` and `@dxtmisha/functional`.

For related topics, see:
- `@dxtmisha/constructor:constructor-component-properties-json-and-design-tokens.md` — token definitions, modifiers (`state`), subclasses, and CSS variables in `properties.json`
- `@dxtmisha/constructor:constructor-component-scaffolding-and-child-wiring.md` — consuming constructors in derivative UI design libraries
- `@dxtmisha/functional:vue-component-implementation-standards.md` — UI library Vue SFC and `*Design` integration rules
- `@dxtmisha/constructor:ui-scss-color-palette-and-opacity.md` — SCSS variables, palettes, and `ui.v(...)` / `ui.n(...)` conventions
- `@dxtmisha/constructor:ui-text-localization-and-templates.md` — `TextInclude`, global text registries, and localization
- `@dxtmisha/functional:a11y-web-ui-accessibility-wcag-and-aria.md` and `@dxtmisha/functional:ui-skeleton-loading-states.md` — ARIA patterns and skeleton loading standards

---

## 1. Role of `@dxtmisha/constructor` vs Derivative UI Packages

Component architecture is split into two distinct layers:

1. **Constructor Layer (`src/constructors/<Name>/`)**:
   - Owns design-agnostic Vue logic (`<Name>.ts`), DOM/render orchestration (`<Name>Design.tsx`), ARIA/keyboard handling, state coordination, prop/type contracts (`props.ts`, `types.ts`, `basicTypes.ts`), inclusion adapters (`<Name>Include.ts`), structural SCSS mixins (`style.scss`), and unit/integration/SSR tests (`__tests__/`).
   - Never hardcodes design-system colors, typography scales, or spacing pixel tokens unless strictly structural.
2. **Design System Layer (e.g., `src/components/Ui/<Name>/` or a derivative UI library package)**:
   - Supplies concrete design tokens and subclasses (`properties.json`), generated token styles (`styleToken.scss`), UI library component maps (`components`), `defaults` (merging constructor `defaults*`), and Vue wrapper components (`<Prefix><Name>.vue`) instantiating `<Name>Design`.

---

## 2. Creating and Updating Constructors via `npm run constructor` (`dxt-constructor`)

In the constructor package's `package.json` (`"scripts"`), constructor generation and synchronization are powered by `@dxtmisha/scripts`:

```json
"constructor": "dxt-constructor",
"library": "dxt-library",
"types": "npm run library && npm run constructor && npm run build && dxt-types"
```

### CLI Usage & Arguments

`dxt-constructor` uses strict CLI option parsing (`parseArgs` with `strict: true` — positional arguments are rejected):

- **Generate or update a single constructor:**
  ```bash
  npm run constructor -- --name MyComponent
  # short flag:
  npm run constructor -- -n MyComponent
  ```
- **Synchronize all constructors under `src/constructors/`:**
  ```bash
  npm run constructor
  ```

`DesignStructure` resolves properties through `PropertiesConfig` (loading the nearest `design.config.json` if present) and `Properties`: base transition tokens (`ref`, `sys`) from `@dxtmisha/scripts` (`src/media/properties.json`) are merged with constructor schemas collected from `src/constructors/<Name>/properties.json` under the configured design namespace (`{<design>.<component>}`, or `{d.<component>}` in constructor mode).

### Generator Pipeline (`DesignConstructor` + `DesignConstructors`)

When executed, `dxt-constructor` clears `PropertiesCache`, runs `DesignConstructor` for the target constructor(s), and rebuilds the shared SCSS barrel (`src/library/style.scss`):

| Step / Method | Target Path | Behavior on Create | Behavior on Subsequent Runs |
| :--- | :--- | :--- | :--- |
| `makeProperties` | `src/constructors/<Name>/properties.json` | Creates `{}` | Preserved (not overwritten) |
| `makeProps` | `src/constructors/<Name>/props.ts` | Creates from template | **Updates only** inside `// :type [!]` and `// :default [!]` markers (plus `// :prop [!]` if present) |
| `makeTypes` | `src/constructors/<Name>/types.ts` | Creates from template | **Updates only** inside `// :classes [!]` markers |
| `makeTypesBasic` | `src/constructors/<Name>/basicTypes.ts` | Creates empty file | Rewrites via `makeFileStandard` (content preserved when no `// :classes [!]` markers exist) |
| `makeStyle` | `src/constructors/<Name>/style.scss` | Creates empty `@mixin mixin<Name>` | Preserved (not overwritten) |
| `makeCode` | `src/constructors/<Name>/<Name>.ts` | Creates `DesignLogicAbstract` skeleton | Rewrites via `makeFileStandard` (content preserved when no `// :classes [!]` markers exist) |
| `makeMain` | `src/constructors/<Name>/<Name>Design.tsx` | Creates `DesignConstructorAbstract` skeleton | **Updates only** inside `// :classes [!]` markers |
| `makeIndex` | `src/constructors/<Name>/index.ts` | Creates barrel re-exports | Rewrites via `makeFileStandard` (content preserved when no `// :classes [!]` markers exist) |
| `makeFilePackage` | `package.json` | Adds `exports["./<Name>"]` | Updates `exports["./<Name>"]` -> `{ "types": "./dist/constructors/<Name>/index.d.ts", "default": "./dist/<camelName>.js" }` |
| `makeLibrary` | `src/library/<camelName>.ts` | Creates library re-export | Rewrites `export * from '../constructors/<Name>/index'` |
| `DesignConstructors.makeStyle` | `src/library/style.scss` | Regenerates all imports | Rewrites `@forward "../constructors/<Name>/style";` for every folder in `src/constructors/` |

### Creating a New Constructor (Order Is Mandatory)

A developer's request to create a constructor **includes permission** to run the generator for that one constructor. Run it yourself, without asking again.

1. **Generate first**: before writing or copying any file of the new constructor, run in `packages/constructor`:
   ```bash
   npm run constructor -- --name MyComponent
   ```
2. **Declare the schema**: add subclasses, modifiers, and variables to the generated `src/constructors/<Name>/properties.json`.
3. **Generate again**: run the same command so the script fills the `// :* [!]` marker blocks. Never write marker comments or their content by hand.
4. **Write the code**: fill the generated files and add the helper classes, styles, and tests.
5. **Verify**: check that `package.json` `exports["./<Name>"]`, `src/library/<camelName>.ts`, and the `@forward` line in `src/library/style.scss` exist.

If the command fails or cannot be run, **stop and report** it; do not create the files by hand instead.

### Mandatory Workflow Rules for `dxt-constructor`

1. **Always Scaffold & Sync via `npm run constructor`**:
   - Never hand-create `src/library/<camelName>.ts`, `src/library/style.scss`, or `package.json` `exports` entries.
   - After modifying `src/constructors/<Name>/properties.json` of an existing constructor, regenerate tokens/types with `npm run constructor -- --name <Name>` (ask first, see rule 5).
2. **Never Manually Edit System Label Blocks**:
   - Never manually modify or delete lines inside paired marker comments:
     - `// :type [!] System label / Системная метка` (`props.ts`)
     - `// :default [!] System label / Системная метка` (`props.ts`)
     - `// :classes [!] System label / Системная метка` (`types.ts`, `<Name>Design.tsx`)
3. **Never Add Token/CSS Modifier Props Manually to `props.ts`**:
   - Root CSS states, modifiers, and subclasses belong in `properties.json` (see `@dxtmisha/constructor:constructor-component-properties-json-and-design-tokens.md`), which feeds `<Name>PropsToken` and `<Name>Classes`. Behavioral props, callbacks, DOM/router props, and sub-component `*Attrs` belong in `<Name>PropsBasic`.
4. **Update `index.ts` for Optional Files**:
   - The generated `index.ts` re-exports `./<Name>`, `./<Name>Design`, `./props`, `./types`, and `./basicTypes`. If you add `<Name>Include.ts`, manually export `export * from './<Name>Include'` in `index.ts`.
5. **Related Package Scripts & Safety Rule**:
   - `npm run library` (`dxt-library`) scans `classes`, `composables`, `functions`, `global`, `types`, and `components` to regenerate `src/library.ts` (and `src/library/_library.ts` with `--sub`; per-constructor `src/library/<camelName>.ts` barrels are generated by `dxt-constructor`). `npm run types` runs `npm run library && npm run constructor && npm run build && dxt-types`.
   - **Never run** `npm run constructor`, `npm run library`, or `npm run types` automatically on your own unless explicitly requested by the user — describe what changed and instruct the user to run the command when ready. The only exception is `npm run constructor -- --name <Name>` while creating a new constructor (see **Creating a New Constructor**).

---

## 3. Constructor Directory & File Contracts

A complete constructor directory `src/constructors/<Name>/` uses this layout:

```text
src/constructors/<Name>/
├── __tests__/
│   ├── testWarnings.ts
│   ├── <Name>.unit.test.ts
│   ├── <Name>.test.ts
│   ├── <Name>Design.test.ts
│   ├── <Name>Include.test.ts   # if <Name>Include.ts exists
│   └── <Name>.ssr.test.ts
├── <Name>.ts                   # DesignLogicAbstract orchestrator + <Name>Constructors
├── <Name>Design.tsx            # DesignConstructorAbstract Vue adapter
├── <Name>Include.ts            # Optional ComponentIncludeAbstract embedding helper
├── <Name>*.ts                  # Single-responsibility subordinate helper classes
├── basicTypes.ts               # Auxiliary types/enums and inclusion contracts (<Name>ComponentInclude, <Name>PropsInclude)
├── index.ts                    # Barrel exports
├── properties.json             # Token & subclass schema under {d.<component>}
├── props.ts                    # <Name>PropsToken, <Name>PropsBasic, <Name>Props, defaults<Name>
├── style.scss                  # @mixin mixin<Name> structural SCSS
└── types.ts                    # <Name>Components, <Name>Emits, <Name>Expose, <Name>Slots, <Name>Classes
```

### Boundaries Between `types.ts`, `basicTypes.ts`, `props.ts`, and `<Name>.ts`

- **`props.ts`**:
  - `<Name>PropsToken`: strictly inside `// :type [!]` markers.
  - `<Name>PropsBasic<...>`: behavioral props plus child `*PropsInclude` intersections (genericized when child props vary across themes).
  - `<Name>Props`: `export type <Name>Props = <Name>PropsBasic & <Name>PropsToken`.
  - `defaults<Name>`: non-token manual defaults merged with `...{ // :default [!] ... }`.
  - **No auxiliary type declarations here.** A named type used by a prop (for example, a union of allowed values such as `MotionTransformHeadingLevel`) is declared in `basicTypes.ts` and brought into `props.ts` with `import type`.
- **`types.ts`**:
  - `<Name>Components`: sub-components required by this constructor (`object` stubs or composed `*ComponentInclude`).
  - `<Name>Emits`, `<Name>Expose`, `<Name>Slots`: external Vue component API contracts.
  - `<Name>Classes`: `main: ConstrClass` + system-generated subclass keys inside `// :classes [!]`.
- **`basicTypes.ts`**:
  - Stores auxiliary constructor types/enums (such as item, direction, or status types, keeping `<Name>Constructors` in `<Name>.ts`) and lightweight **consumer inclusion contracts** (`<Name>ComponentInclude`, `<Name>PropsInclude`, etc.) imported by *parent* components embedding `<Name>` without pulling heavy constructor implementations or creating circular dependencies.
- **`<Name>.ts`**:
  - Declares `export type <Name>Constructors = { ... }` directly in `<Name>.ts` (NOT in `basicTypes.ts`) and exports the orchestrator class extending `DesignLogicAbstract`.

---

## 4. Logic Orchestrator (`<Name>.ts` & `DesignLogicAbstract`)

The component logic layer isolates business logic, accessibility (`ARIA`), state coordination, and event dispatching from visual styles and Vue template rendering.

### Core Mechanics of `DesignLogicAbstract`

1. **True Lazy Loading (On-Demand Instantiation)**:
   - Subordinate helper classes are **not instantiated eagerly** on component creation unless their mechanics must start immediately during `setup`.
   - Dependencies are instantiated on first access via `this.getInstance(name)` (or its shorthand `this.i(name)`). To check whether a dependency has already been created without triggering instantiation, use `this.hasInstance(name)`.
   - For **any** situation where availability must be checked before calling a method or reading a property on a dependency (in getters, orchestrator methods, `parameters`, or design rendering), declare `canCreate?: boolean | (() => boolean)` in `constructorItems` and access the dependency via `this.callInstance(name, callback, defaultValue?)` (or `this.callInstanceArray(name, callback)` / `this.callInstanceBoolean(name, callback)`, and `this.item.callInstance(...)` in `<Name>Design.tsx`).
   - `callInstance` checks `this.hasInstance(name) || isNull(canCreate) || executeFunction(canCreate)`. If `canCreate` is false and the instance does not yet exist, `getInstance(name)` is skipped and `executeFunction(defaultValue)` (`undefined` if omitted) is returned. Once created, subsequent calls still invoke `callback` even if `canCreate()` later flips to `false`, allowing the existing sub-instance to update or hide cleanly.
   - If a feature is never used (e.g., image load events when rendering a plain icon, or scrollbar borders when borders are disabled), its sub-class is **never allocated in memory**.
   - If a dependency genuinely must start immediately during `setup`, call `this.i(name)` explicitly in the orchestrator constructor after `super(...)`.
2. **Captured Reactivity Scope (`getCurrentScope`)**:
   - `DesignLogicAbstract` captures the active Vue effect scope (`getCurrentScope()`) during constructor execution.
   - Any lazy dependency instantiated later runs inside `this.scope.run(...)`, ensuring full Vue reactivity context even during delayed execution.
3. **Coordinated Lifecycle (`DesignLifecycleAbstract` & `DesignLifecycleDelayAbstract`)**:
   - Subordinate classes never register raw Vue `onMounted` or `onUnmounted` hooks inside their own constructors.
   - Classes requiring lifecycle hooks, observers, DOM listeners, or watchers extend `DesignLifecycleAbstract` (or `DesignLifecycleDelayAbstract` for managed `startTimeout` / `stopTimeout` / `stopTimeoutAll` / `hasTimeout` timers).
   - `DesignLogicAbstract` automatically binds `instance.setScope(this.scope)` upon instantiation and orchestrates synchronous execution of `onMounted` and `onUnmounted` across all active instances (unless `hasLifecycle = false` is passed as the 8th parameter to `super(...)`).
   - If a lifecycle dependency is lazily instantiated *after* the component has already mounted (`this.isMounted.value === true`), `onMounted` is triggered on it immediately upon instantiation.
   - During `onUnmounted`, `DesignLogicAbstract` automatically calls `instance.stopAll()` (`stopWatch()`, `stopAnimationFrame()`, `stopEventAll()`, plus `stopTimeoutAll()` on `DesignLifecycleDelayAbstract`) before `instance.onUnmounted?.(this.scope)`.
4. **Declarative Conditional Startup (`conditions`)**:
   - Declare `conditions: () => SubClass.is(this.props)` in `constructorItems` **only** when a dependency must automatically start its own mechanics when enabled (for example, lifecycle work in `onMounted`) and no normal execution path already instantiates it at the required time.
   - On component mount, `initConditions()` establishes `watch(item.conditions, (active) => { if (active) this.getInstance(name) }, { immediate: true })`.
   - Being optional, having a `static is` predicate, or depending on a prop is **not** sufficient reason to add `conditions`. Helpers accessed naturally through rendering, getters, or event handlers stay lazy through those call sites. When `conditions` is false, explicit `this.i(name)` calls still instantiate it (`conditions` is an activation mechanism, not an access guard).
5. **Full Dependency Injection (DI)**:
   - All sub-constructors can be overridden via `constructors?: Partial<CONSTRUCTORS>`, enabling unit testing and subclass extension without mocking modules.

### Orchestrator Structure & Template

```typescript
import {
  type ConstrBind,
  type ConstrClassObject,
  type ConstrItems,
  DesignLogicAbstract
} from '@dxtmisha/functional'

// 1. Alphabetically sorted sub-constructors
// (Import shared primitives from '@dxtmisha/constructor' in external repos, or from '../../classes/...' inside the constructor package)
import { type AriaList, EnabledInclude } from '@dxtmisha/constructor'
import { IconTrailingInclude } from '../Icon'
import { ProgressInclude } from '../Progress'
import { ExampleBorder } from './ExampleBorder'
import { ExampleHelper } from './ExampleHelper'

import type { ExamplePropsBasic } from './props'
import type {
  ExampleComponents,
  ExampleEmits,
  ExampleSlots
} from './types'

/** Example dependency constructors type / Тип конструкторов зависимостей Example */
export type ExampleConstructors = {
  /** Border lifecycle helper constructor / Конструктор помощника границы */
  border: typeof ExampleBorder
  /** Enabled status constructor / Конструктор статуса активности */
  enabled: typeof EnabledInclude
  /** Internal helper constructor / Конструктор внутреннего помощника */
  helper: typeof ExampleHelper
  /** Icon trailing constructor / Конструктор иконки и завершающей иконки */
  icon: typeof IconTrailingInclude
  /** Progress constructor / Конструктор индикатора прогресса */
  progress: typeof ProgressInclude
}

/**
 * Orchestrator class for Example.
 *
 * Класс-оркестратор для Example.
 */
export class Example extends DesignLogicAbstract<
  HTMLDivElement,
  ExampleComponents,
  ExampleEmits,
  ExampleSlots,
  ExamplePropsBasic,
  ExampleConstructors
> {
  /** Item configurations and default constructors by constructor name / Конфигурации элементов и конструкторы по умолчанию по имени конструктора */
  protected override readonly constructorItems: ConstrItems<ExampleConstructors> = {
    border: {
      item: ExampleBorder,
      conditions: () => ExampleBorder.is(this.props),
      canCreate: () => ExampleBorder.is(this.props),
      parameters: () => [
        this.props,
        this.element
      ]
    },
    enabled: {
      item: EnabledInclude,
      parameters: () => [
        this.props,
        () => this.callInstance('progress', item => item)
      ]
    },
    helper: {
      item: ExampleHelper,
      parameters: () => [
        this.props,
        () => this.i('enabled'), // Lazy getter factory (never pass this.i('enabled') directly!)
        this.emits
      ]
    },
    icon: {
      item: IconTrailingInclude,
      canCreate: () => IconTrailingInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming,
        this.components,
        () => ({ disabled: this.props.disabled })
      ]
    },
    progress: {
      item: ProgressInclude,
      canCreate: () => ProgressInclude.is(this.props),
      parameters: () => [
        this.props,
        this.naming,
        this.components
      ]
    }
  }

  /**
   * ARIA attributes for the element.
   *
   * ARIA-атрибуты для элемента.
   * @returns ARIA attributes object / объект ARIA-атрибутов
   */
  get aria(): AriaList {
    return {
      ...this.i('enabled').aria
    }
  }

  /**
   * Computed bindings for the element.
   *
   * Вычисляемые привязки для элемента.
   * @returns element bindings / привязки элемента
   */
  get binds(): ConstrBind {
    return {
      key: 'example',
      ...this.aria
    }
  }

  /**
   * Values for the class.
   *
   * Значения для класса.
   * @returns classes values / значения классов
   */
  get classes(): ConstrClassObject {
    const icon = this.callInstanceBoolean('icon', item => item.isIcon())
    const borderClasses = this.callInstance('border', item => item.classes)
    const classes: ConstrClassObject = {
      [this.naming.getStatusClass('disabled')]: Boolean(this.props.disabled),
      [this.naming.getStatusClass('icon')]: icon
    }

    if (borderClasses) {
      Object.assign(classes, borderClasses)
    }

    return classes
  }

  /**
   * Tag name.
   *
   * Название тега.
   * @returns tag name / название тега
   */
  get tag(): string {
    return this.props.tag ?? 'div'
  }
}
```

### Mandatory Orchestrator & Subordinate Rules

#### 1. Alphabetical Ordering & Canonical Keys
- Sort subordinate class imports, `<Name>Constructors` keys, and `constructorItems` entries alphabetically.
- Keys in `<Name>Constructors` and `constructors?: Partial<...>` must be `camelCase` without any `Constructor` suffix (e.g., `actions`, `bars`, `window`, `model`, `client`, `coordinates`, `element`; never `WindowConstructor` or `BarsConstructor`).
- Legacy constructor types (`*LegacyConstructors`) and normalizer helpers (`normalize*Constructors`) are strictly forbidden. Pass `constructors?: Partial<MyComponentConstructors>` directly to `super(..., constructors)`:
  ```typescript
  constructor(
    // ...
    constructors?: Partial<MyComponentConstructors>
  ) {
    super(/* ... */, constructors)
  }
  ```

#### 2. Standard Parameter Ordering (Orchestrators & Subordinates)
All constructors in the logic layer, orchestrators, and subordinate classes must follow this exact sequence:
1. **Core Context Trio** (when used, in this order): `props`, `element`, `naming`.
2. **Subordinate / Connected Dependency Getters** (strictly alphabetical by parameter name, e.g., `client`, `coordinates`, `element`, `flash`, `open`, `status`, `tabIndex`, `verification`).
3. **Design Infrastructure Parameters** (when used, in this order): `components`, `slots`, `emits`, `constructors`.
4. **Custom Options, Flags & Lifecycles** (all remaining parameters, such as `isMounted: Ref<boolean>`, callbacks, extra configurations, or flags).

#### 3. Pure Getter Factories & Strict Parameter Typing
- **Lazy Getters in `parameters`**: Never call `this.i('other')` eagerly inside `parameters: () => [...]` when passing another sub-class. Always pass a lazy getter `() => this.i('other')` (or `() => this.callInstance('other', item => item)` when respecting `canCreate`).
- **Strict Function Typing in Subordinates**: Subordinate helper constructors must strictly type and receive dependencies as pure getter functions `() => SubClass` (or `() => SubClass | undefined` when receiving a `callInstance` getter for a `canCreate`-gated dependency). Using raw instances or union types such as `SubClass | (() => SubClass)` is **strictly forbidden**.
  ```typescript
  export class MyComponentB {
    constructor(
      protected readonly props: Readonly<MyComponentProps>,
      protected readonly a: () => MyComponentA
    ) {}

    someAction(): void {
      const aInstance = this.a()
      aInstance.doSomething()
    }
  }
  ```
- **No Eager Calls in Constructors**: Subordinate constructors must never call `this.a()` in their constructor body; invoke dependency getters strictly inside methods or computed properties.
- **`Readonly<Props>` in Subordinate Constructors**: Because `DesignLogicAbstract.props` is `Readonly<P>`, subordinate helper constructors receiving `this.props` must type the parameter as `props: Readonly<MyComponentProps>`.
- **Preserving Parent Contracts in `*Include` Subclasses (`ComponentIncludeAbstract`)**:
  - Subclasses extending `ComponentIncludeAbstract` (or another base `*Include` class) must **never** narrow parent constructor parameter types: always type `props` as `ComponentIncludeProps<Props>` (never `Readonly<Props>`), preserve `ComponentIncludeExtra<PropsExtra>` for `extra`, and read props via `this.getProps()`.
  - When an orchestrator needs computed, derived, or remapped properties for an `*Include` dependency inside `constructorItems.parameters`, pass a pure factory function directly (`() => ({ disabled: this.props.disabled })`), never getter-proxy workaround objects (`{ get prop() { ... } }`).
- **Canonical Generics for Inclusion Dependencies (`TabIndexInclude`, `ModelInclude`)**:
  - Register inclusion classes in `<Name>Constructors` using their base constructor type (e.g., `tabIndex: typeof TabIndexInclude`). Type parameters in subordinate helper constructors using the canonical base type (`tabIndex: () => TabIndexInclude`), not over-specialized derived DOM element types (`TabIndexInclude<HTMLDivElement>`), to avoid TypeScript variance errors.
- **Component Boundary Types**: For internal properties and element bindings that do not escape the component boundary, reuse ecosystem types from `@dxtmisha/functional` (`ConstrBind`, `ConstrClassObject`, `ConstrStyles`, `ConstrItem`) instead of inventing redundant strict interfaces like `[Name]Binds` in `basicTypes.ts`. Reserve specialized interfaces for external contracts (`Props`, `Emits`, `Expose`, `Slots`, `Components`, `*PropsInclude`).

#### 4. Choosing `conditions` vs `canCreate` & Guarded Access
First identify when a dependency must start and which call site instantiates it:
- **Normal on-demand access**: Rendering, getters, or event handlers already instantiate the helper when needed. Omit `conditions`.
- **Automatic lifecycle startup**: The dependency must start its own mechanics when enabled (e.g., observers or listeners in `onMounted`) without waiting for normal access. Declare `conditions: () => SubClass.is(...)` and ensure the helper extends `DesignLifecycleAbstract`.
- **Immediate setup startup**: The dependency must instantiate during `setup`. Call `this.i('name')` directly in the orchestrator constructor after `super(...)`; do not use `conditions` for setup-time startup.

Follow these rules for predicates and guarded access:
- **Static `is*` Predicates**: Encapsulate prop-based feature and mode checks in static methods on subordinate classes (e.g., `IconTrailingInclude.is(this.props)`, `ProgressInclude.is(this.props)`, `ImageAdaptiveItem.is(this.props)`). Never define ad-hoc instance helper methods on the orchestrator (`this.isIcon()`, `this.isProgress()`). For classes inheriting from base includes (e.g., `IconTrailingInclude` extending `IconInclude`), only override `static is` when extending the property conditions.
- **`canCreate` + `callInstance` Over Manual Guards**: Whenever availability must be checked before calling a method or reading a property (in `classes`, `aria`, `styles`, `binds`, `parameters`, orchestrator methods, or `<Name>Design.tsx`), declare `canCreate` in `constructorItems` and access via `this.callInstance(name, item => ..., defaultValue?)` / `this.callInstanceArray(...)` / `this.callInstanceBoolean(...)` (or `this.item.callInstance(...)`). Never repeat manual `if (SubClass.is(this.props))` / `SubClass.is(...) && this.i(...)` guards around `this.i(...)` or inline ternary object spreads (`...(cond ? this.i('foo').classes : {})`).
- **Direct Prop Short-Circuits**: When a state can be resolved purely from `this.props` via static guards without touching any sub-instance method or property (e.g., fixed direction in `Arrow`), return immediately without calling `this.i(...)` or `this.callInstance(...)`.

#### 5. Encapsulation, No Proxy Getters & No Empty Stubs
- **No Subordinate Getter Proxies**: Never declare public getters on the orchestrator that merely forward a `constructorItems` sub-instance (e.g., no `get event() { return this.i('event') }`, `get elementTarget()`, `get window()`, `get bars()`, `get model()`). Subordinate helpers are internal mechanics accessed via `this.i(...)` or `this.callInstance(...)`.
- **Clean Public Surface**: Expose only aggregated getters (`binds`, `classes`, `slotData`, `styles`, `aria`, `tag`) and domain predicate/action methods (`isMenu()`, `isRender()`). Reference: `Window` (`src/constructors/Window/Window.ts`).
- **Unified Access**: Use `this.callInstance(...)` / `this.item.callInstance(...)` for `canCreate`-gated dependencies, and direct `this.i('name')` / `this.item.i('name')` only when an unconditional call is required (e.g., `this.item.i('type').get()` in `ImageDesign.tsx`, `this.item.i('item').add(...)` in `RippleDesign.tsx`, or unit tests inspecting `instance.i('name')` / `instance.hasInstance('name')`).
- **No Empty / Redundant Stub Getters**: Never declare empty or trivial stub getters (`get binds(): ConstrBind { return {} }`, `get classes(): ConstrClassObject { return {} }`, `get styles(): ConstrStyles { return {} }`, `get tag(): string { return 'div' }`) when an orchestrator computes no dynamic values for them. References: `Ripple` (`src/constructors/Ripple/Ripple.ts`), `ComponentOutlet` (`src/constructors/ComponentOutlet/ComponentOutlet.ts`), `Actions` (`src/constructors/Actions/Actions.ts`). When omitted:
  - `binds`: `initRender()` omits `this.item.binds` from `mergeProps(...)`.
  - `classes`: `initClasses()` returns `main: {}`.
  - `styles`: `initStyles()` returns `{}`.
  - `tag`: `initRender()` renders the literal element directly (e.g., `h('div', ...)` or `h('span', ...)`).

#### 6. Lifecycle, Reactivity, Client-Only & Localization Rules
- **No `computed()` for Simple Calculations**: Never wrap trivial prop fallbacks, proxy reads, boolean checks, string interpolation, or O(1) arithmetic in Vue `computed()` (each `computed()` allocates a `ComputedRefImpl` and dependency links with zero memoization benefit).
  - Use a plain **`get` getter** for simple derived values, proxies, and O(1) arithmetic (`get viewBox(): string`, `get strokeWidth(): number`).
  - Use a **standard method** (`is*(): boolean`, `has*(): boolean`) for simple boolean state/condition checks (`isReady(): boolean`, `hasPoints(): boolean`).
  - Reserve `computed()` / `computedByLanguage()` strictly for expensive reactive computations (iterating, filtering, or mapping arrays, coordinate or SVG path generation, min/max scans, locale formatting, or shared array/object allocations).
  ```typescript
  // Correct
  get viewBox(): string {
    return this.context().getViewBox()
  }

  get strokeWidth(): number {
    return 1 / this.context().getResolution()
  }

  hasPoints(): boolean {
    return this.points.value.length > 0
  }

  // Incorrect — unnecessary ComputedRefImpl overhead for O(1) reads and checks
  readonly viewBox = computed<string>(() => this.context().getViewBox())
  readonly strokeWidth = computed<number>(() => 1 / this.context().getResolution())
  readonly hasPoints = computed<boolean>(() => this.points.value.length > 0)
  ```
- **Subordinate Lifecycle (`DesignLifecycleAbstract`)**:
  - Subordinate classes binding DOM listeners, `IntersectionObserver` / `ResizeObserver`, timers, or watchers must extend `DesignLifecycleAbstract` (or `DesignLifecycleDelayAbstract` for managed `startTimeout` / `stopTimeout` timers) and **never** import or call Vue's `onMounted` / `onUnmounted` directly.
  - **All `watch(...)` calls must be placed strictly inside `onMounted`** (registered via `this.registerWatch(...)` after `this.stopWatch()` when re-initializing), keeping the class constructor completely side-effect-free (`super()` and property assignments only):
    ```typescript
    import { watch } from 'vue'
    import { DesignLifecycleAbstract } from '@dxtmisha/functional'

    /**
     * Class for managing component event listeners and lifecycle watchers.
     *
     * Класс для управления слушателями событий и наблюдателями жизненного цикла компонента.
     */
    export class MyComponentEvents extends DesignLifecycleAbstract {
      /**
       * Constructor.
       *
       * Конструктор.
       * @param props component properties / свойства компонента
       * @param elementTarget target element getter / геттер целевого элемента
       */
      constructor(
        protected readonly props: Readonly<MyComponentProps>,
        protected readonly elementTarget: () => MyComponentElementTarget
      ) {
        super()
      }

      /**
       * Setup lifecycle listeners and watchers on mount.
       *
       * Настройка слушателей и наблюдателей при монтировании.
       */
      override readonly onMounted = (): void => {
        this.start()
        this.stopWatch()
        this.registerWatch(
          watch(() => this.elementTarget().element.value, this.makeEvents)
        )
      }

      /**
       * Cleanup lifecycle listeners on unmount.
       *
       * Очистка слушателей при размонтировании.
       */
      override readonly onUnmounted = (): void => {
        this.stop()
      }

      /** Reconnects listeners when the target element changes / Переподключает слушатели при смене целевого элемента */
      private readonly makeEvents = (): void => {
        this.stop()
        this.start()
      }

      /** Adds listeners / Добавляет слушатели */
      private start(): void {
        // addEventListener on this.elementTarget().element.value
      }

      /** Removes listeners / Удаляет слушатели */
      private stop(): void {
        // removeEventListener for everything added in start()
      }
    }
    ```
- **Standalone Helpers / `*Include` Lifecycle & `isDomRuntime()`**:
  - Vue's `onMounted` and `onUnmounted` never execute during SSR, so guarding them with `if (... && isDomRuntime())` is redundant.
  - In standalone `*Include` or helper classes that do not extend `DesignLifecycleAbstract`, do not wrap `watch(...)` in `onMounted(() => { watch(...) })` unless setup-time mutation suppression is genuinely required (calling `watch()` inside `onMounted` detaches it from Vue's `EffectScope` and emits `[Vue warn]` in `effectScope()` unit tests). Prefer direct `watch(...)` when non-immediate and SSR-safe; if `onMounted` is genuinely needed for DOM access, guard registration with `getCurrentInstance()` and clean up created watchers/listeners in `onUnmounted()` / `destroy()`.
- **Native Client-Only Handling (`DesignLogicAbstract.isMounted`)**:
  - Never use `ClientOnlyInclude` inside `DesignLogicAbstract` (`ClientOnlyInclude` calls Vue's `onMounted` in its constructor, which triggers `[Vue warn]` on lazy instantiation and breaks SSR hydration).
  - `DesignLogicAbstract` exposes `readonly isMounted = ref(false)`. Resolve `clientOnly?: boolean` directly via `!this.props.clientOnly || this.isMounted.value` (e.g., inside `isRender()`).
- **UI Strings & Localization**:
  - Translations and UI strings must come from props, slots, or `TextInclude` (never `useTranslate*` or hardcoded user-facing strings).

### Reference Implementations

- **Multi-Dependency Lazy Coordination (`DraggableWrapper`)** (`src/constructors/DraggableWrapper/DraggableWrapper.ts`): Coordinates 13 sub-constructors via lazy getters `() => this.i(...)` without circular instantiation, with `DraggableWrapperEvents` extending `DesignLifecycleAbstract`.
- **Conditional Lifecycle Dependencies (`Image`)** (`src/constructors/Image/Image.ts`): Uses `conditions: () => ImageAdaptiveItem.is(this.props)` for automatic lifecycle activation and `canCreate` for guarded helpers (`background`), while `ImageLazy` manages `IntersectionObserver` inside `DesignLifecycleAbstract`.
- **Reactive Boundary Monitoring (`Scrollbar`)** (`src/constructors/Scrollbar/Scrollbar.ts`): Uses `conditions: () => ScrollbarBorder.is(this.props)` + `canCreate: () => ScrollbarBorder.is(this.props)` on `border`, `canCreate: () => this.isWidth()` on `width`, and `this.isWidth() && this.callInstanceBoolean('width', item => Boolean(item.item.value))` in `classes`.
- **Lightweight Delegation (`Ripple`)** (`src/constructors/Ripple/Ripple.ts`): Single dependency `item: RippleItem`, no stub getters (`binds`, `classes`, `styles`, `tag` omitted), delegates pointerdown wave creation to `this.i('item').add(...)`.
- **Lazy Short-Circuits & Guarded Style Aggregation (`Arrow`)** (`src/constructors/Arrow/Arrow.ts`): Short-circuits `direction` using `ArrowPosition.is(this.props)` and `!ArrowElementTarget.isAuto(this.props)`, and guards `styles` via `parent.isBorder()` and `this.callInstance('elementTarget', item => item.is(), false)`.
- **Complete Subordinate Inclusions (`Button`)** (`src/constructors/Button/Button.ts`, `ButtonDesign.tsx`): Uses `canCreate: () => SubClass.is(...)` on optional inclusions (`icon`, `label`, `progress`, `ripple`, `skeleton`) and renders them inline in `initRender()` via `...this.item.callInstance('<name>', item => item.render(), [])`.

---

## 5. Design Class (`<Name>Design.tsx` & `DesignConstructorAbstract`)

`<Name>Design` connects the `DesignLogicAbstract` orchestrator (`this.item`) to Vue's VNode rendering, class/style token bindings, and `defineExpose`:

```tsx
import { h, mergeProps, type VNode } from 'vue'
import {
  type ConstrOptions,
  type ConstrStyles,
  DesignConstructorAbstract
} from '@dxtmisha/functional'

import { Example } from './Example'

import type { ExamplePropsBasic } from './props'
import type {
  ExampleClasses,
  ExampleComponents,
  ExampleEmits,
  ExampleExpose,
  ExampleSlots
} from './types'

/**
 * Design constructor class for Example.
 *
 * Класс-конструктор дизайна для Example.
 */
export class ExampleDesign<
  COMP extends ExampleComponents,
  EXPOSE extends ExampleExpose,
  CLASSES extends ExampleClasses,
  P extends ExamplePropsBasic
> extends DesignConstructorAbstract<
  HTMLDivElement,
  COMP,
  ExampleEmits,
  EXPOSE,
  ExampleSlots,
  CLASSES,
  P
> {
  /** Logic orchestrator instance / Экземпляр оркестратора логики */
  protected readonly item: Example

  /**
   * Constructor.
   *
   * Конструктор.
   * @param name component name / название компонента
   * @param props component properties / свойства компонента
   * @param options constructor options / параметры конструктора
   * @param ItemConstructor logic constructor class / класс конструктора логики
   */
  constructor(
    name: string,
    props: Readonly<P>,
    options?: ConstrOptions<COMP, ExampleEmits, P>,
    ItemConstructor: typeof Example = Example
  ) {
    super(name, props, options)

    this.item = new ItemConstructor(
      this.props,
      this.element,
      this.naming,
      this.components,
      this.slots,
      this.emits
    )
  }

  /**
   * Initializes class names for the component.
   *
   * Инициализирует имена классов для компонента.
   * @returns class object / объект классов
   */
  protected initClasses(): Partial<CLASSES> {
    return {
      main: this.item.classes,
      ...{
        // :classes [!] System label / Системная метка
        label: this.naming.getSubClass('label')
        // :classes [!] System label / Системная метка
      }
    } as Partial<CLASSES>
  }

  /**
   * Initializes styles for the component.
   *
   * Инициализирует стили для компонента.
   * @returns styles object / объект стилей
   */
  protected initStyles(): ConstrStyles {
    return {}
  }

  /**
   * Initializes exposed properties and methods.
   *
   * Инициализирует экспортируемые свойства и методы.
   * @returns exposed object / экспортируемый объект
   */
  protected initExpose(): EXPOSE {
    return {} as EXPOSE
  }

  /**
   * Initializes component render function.
   *
   * Инициализирует функцию рендеринга компонента.
   * @returns VNode element / VNode элемент
   */
  protected initRender(): VNode {
    return h(
      this.item.tag,
      mergeProps(
        this.getAttrs(),
        this.item.binds,
        {
          ref: this.element,
          class: this.classes?.value.main,
          style: this.styles?.value
        }
      ),
      [
        ...this.item.callInstance('progress', item => item.render(), []),
        ...this.item.callInstance('icon', item => item.render(), [])
      ]
    )
  }
}
```

### Design Class Rules

1. **Root Element Ref (`ref: this.element`)**:
   - `this.element` is initialized by `DesignConstructorAbstract` and exposed via `expose().elementHtml`.
   - Always bind `ref: this.element` in `initRender()` whenever the orchestrator or any helper (`*Coordinator`, `*Events`, `*Lazy`, `*Client`, `*Scroll`, `ControlAbstract`, `TabIndexInclude`, etc.) reads `this.element` for DOM measurements, listeners, observers, or coordinate calculations, or when external consumers/includes read `.elementHtml`.
   - Pure leaf visual primitives (such as `Icon`) where neither internal logic nor external consumers ever inspect `this.element` or `elementHtml` may omit `ref: this.element`.
2. **Merging Props Safely (`mergeProps` vs Object Spread & `toBind`/`toBinds`)**:
   - Always combine external attributes (`this.getAttrs()`, user-supplied `props.*Attrs`, dynamic `class`/`style`/`on*`) using Vue's `mergeProps(...)` (`import { mergeProps } from 'vue'`).
   - Use object spread `{ ...a, ...b }` **only** when all merged sources contain strictly internal, predictable data with no external attributes or colliding `class`/`style`/`on*` handlers (e.g., spreading static ARIA attributes like `...AriaStaticInclude.hidden()`, as in `RippleDesign.tsx`).
   - Do not use legacy `toBind(...)` / `toBinds(...)` from `@dxtmisha/functional`. When auditing existing code, note that `toBind`/`toBinds` overwrites earlier `on*` handlers and stores `[extra.class, value.class]` arrays whereas `mergeProps` composes `on*` handlers into arrays, normalizes `class`/`style`, and expects non-nullish objects (`attrs ?? {}`); verify those semantics before replacing existing calls.
3. **Native `unref` Instead of `getRef`**:
   - Always use Vue's native `unref(...)` (`import { unref } from 'vue'`), never legacy `getRef(...)` from `@dxtmisha/functional`.
4. **Direct Inline Inclusion Rendering**:
   - Render optional `*Include` helpers directly inside `initRender()` via `...this.item.callInstance('key', item => item.render(), [])` (or the corresponding `item.render*()` method when an inclusion exposes multiple render methods).
   - Never create boilerplate wrapper methods (`renderProgress()`, `renderLabel()`, `renderIcon()`, `renderRipple()`, `renderIconTrailing()`, etc.) in `<Name>Design.tsx`, and never use static `*Include.renderLazy(...)` or `*IncludeItem` helpers.
5. **Method Visibility**:
   - `initRender` remains `protected` per `DesignConstructorAbstract`, whereas all domain `render*()` methods on `<Name>Design.tsx` and `*Include.ts` (e.g., `renderImg`, `renderPicture`, `renderValue`, `renderBody`) must be `public` (omit `protected` / `private` modifiers).

---

## 6. Reusable Primitives (`@dxtmisha/constructor` / `src/classes/`)

Check `src/classes/` before implementing common mechanics from scratch:

| Class / Abstract Base | Purpose & Key Usage Rules |
| :--- | :--- |
| `ComponentIncludeAbstract` | Base class for `<Name>Include.ts` embedding adapters. Resolves `propsAttrsName` (e.g. `buttonAttrs`), `extra`, BEM subclass (`naming.getSubClass(name)`), optional element ref (`hasInitElement`), exposed method proxies (`exposeItems`), `toBinds()`, `getAttrs()`, and `initRender()`. Subclasses override `get is(): boolean` and must **preserve** parent constructor parameter types (`ComponentIncludeProps<Props>`, `ComponentIncludeExtra<PropsExtra>`) and read via `this.getProps()`. |
| `FrameAbstract` | Extends `DesignLifecycleAbstract`. Provides SSR-safe `requestAnimationFrame` scheduling (`startFrame`, `stopFrame`) guarded by `isDomRuntime()` with automatic cancellation in `onUnmounted`. |
| `ControlAbstract` | Extends `FrameAbstract`. Keyboard navigation and focus delegation across indexed items via abstract `getIndex`, `getMin`, `getMax`, `getSelector`, `setIndex`; RTL-aware (`isRtl`), `ControlAbstract.is(props)`, and `binds` (`{ onKeydown }`). |
| `AriaStaticInclude` | Stateless, SSR-safe static ARIA builders (`isTrueOrFalse`, `activedescendant`, `ariaModal`, `atomic`, `busy`, `checked`, etc.) returning `AriaList` records for orchestrator `get aria()` getters. |
| `EnabledInclude` | Coordinates `disabled`, `readonly`, `dynamic`, and `progress` states (`isEnabled`, `isDisabled`, `isDisabledOrUndefined`, `isReadonly`, `aria`). |
| `EventClickInclude` | Unifies click & Enter keyboard triggers, router (`RouterItemRef`) vs native `href` resolution (`binds`), `value`/`detail` handling, and `expose` (`getValue`, `getDetail`). |
| `TabIndexInclude` | Extends `DesignLifecycleAbstract`. Focus save/restore and tabindex management (`updateOldElement`, `destroy`). When typed as a dependency in helper constructors, use the canonical base type `() => TabIndexInclude` (not derived element generics like `TabIndexInclude<HTMLDivElement>`). |
| `TextInclude` / `TextIncludeInstance` | Request-isolated shared UI text catalog (`TextIndex`, `TextList` in `src/types/textTypes.ts`) using bracketed placeholders (e.g. `'Remaining [left] characters'`, `'Slide [index]'`). |
| `ModelInclude` / `ModelValueInclude` | Reactive `v-model` and internal/external value synchronization helpers. |

---

## 7. Extending an Existing Constructor

When a constructor specializes an existing one (for example `Chip` extending `Button`):

1. **Logic (`Chip.ts`)**: `export class Chip extends Button {}` — inherits `constructorItems`, `binds`, `classes`, `aria`, and overrides only specialized behavior.
2. **Design (`ChipDesign.tsx`)**: Extend the parent design class (`ButtonDesign<COMP, EXPOSE, CLASSES, P>`) and pass `ItemConstructor: typeof Chip = Chip` to `super(...)`.
3. **Props (`props.ts`)**: Alias or extend the parent basic props (`export type ChipPropsBasic<...> = ButtonPropsBasic<...>`) while declaring `<Name>PropsToken` and `defaults<Name>` for its own `properties.json` (e.g. overriding `tag: 'span'`).
4. **Types (`types.ts`)**: Reuse `ButtonComponents`, `ButtonEmits`, extend `ButtonExpose` / `ButtonSlots`, and let `npm run constructor` populate `<Name>Classes` from the child's own `properties.json`.
5. **Include (`ChipInclude.ts`)**: Extend `ComponentIncludeAbstract` with child-specific `name`, `propsAttrsName`, and `get is()`.

---

## 8. Structural Styles (`style.scss`)

- Always start with `@use "@dxtmisha/styles/properties" as ui;` and wrap structural CSS in `@mixin mixin<Name> { ... }` (auto-forwarded into `src/library/style.scss` by `npm run constructor`).
- Keep constructor mixins structural (display, flex/grid layout, positioning, alignment). Use `ui.v('??...')` / `ui.v('?...')` CSS custom properties and `ui.n(...)` BEM helpers per `@dxtmisha/constructor:ui-scss-color-palette-and-opacity.md`.
- Declare variant modifiers, states, and component classes in `properties.json` rather than hand-toggling token class names in JSX/TypeScript.
- **Never override internal styles of embedded child components**: never override an embedded child component's internal alignment, colors, or states (such as a `Button`'s `justify-content` or `selected` appearance) from the parent's `style.scss`. Configure the child through its own props or `compMod`; if a reusable alignment, variant, or state prop is missing, add or fix it on the child constructor instead. Parent `style.scss` may only control the parent's own layout placement (`flex`, `grid`, sizing, spacing).

---

## 9. Code Quality & Mandatory Test Suite (`__tests__/`)

### Coding Invariants

- **No abbreviations**: Never use `el`, `val`, `idx`, `temp`, `dx` — use full descriptive names (`element`, `value`, `index`, `deltaX`).
- **Zero `any`**: Use generics and strict contracts everywhere. In unit tests using `reactive<PropsInclude>`, avoid passing reactive objects with recursive constructor types into test constructors to prevent `TS2589` infinite type instantiation.
- **JSDoc/TSDoc**: Document all exported types, classes, constructors, methods, and getters following the repository's JSDoc/TSDoc conventions (e.g., bilingual `English / Russian` where configured).
- **Clean code hygiene**: Keep zero dead code (unused imports, variables, methods, getters, `constructorItems` entries, unreachable branches, obsolete types/helpers) and zero pointless/no-op logic. If removing a symbol or branch could affect a public contract or downstream package, verify usage or ask the developer before deleting it.

### Test Files per Constructor (`src/constructors/<Name>/__tests__/`)

1. **`testWarnings.ts`**: Spies on `console.warn` and `console.error` in `beforeEach` and fails in `afterEach` if any framework/Vue/infrastructure warning occurred. Import at the top of test files.
2. **`<Name>.unit.test.ts`** (`// @vitest-environment jsdom`):
   - Tests the orchestrator in `effectScope()` with `reactive()` props and verifies `scope.stop()` cleanup.
   - Verifies lazy dependency instantiation (often via a lightweight subclass exposing `this.instances` or checking `hasInstance(...)`) alongside `binds`, `classes`, `aria`, `tag`, `styles`, and DI overrides (`constructors?: Partial<...>`).
3. **`<Name>.test.ts`** (`// @vitest-environment jsdom`):
   - Full component integration mounting `<Name>Design` via Vue `createApp` with mock sub-components (`MockIcon`, `MockProgress`, `MockRipple`), verifying rendered DOM, events, slots, `expose`, and reactive prop transitions, with clean unmounting in `afterEach`.
4. **`<Name>Design.test.ts`** (`// @vitest-environment jsdom`):
   - Verifies `<Name>Design` initialization (`ref: this.element` / `elementHtml` binding, `initClasses()`, `initExpose()`).
5. **`<Name>Include.test.ts`** (`// @vitest-environment jsdom`, when `<Name>Include.ts` exists):
   - Verifies `is` truthiness/falsy boundaries (`0`, `false`, `''`), `binds`, `extra` merging, and reactive updates inside a mounted host component.
6. **`<Name>.ssr.test.ts`** (`// @vitest-environment node`):
   - Asserts `typeof window === 'undefined'` and `typeof document === 'undefined'`.
   - Evaluates the orchestrator inside `effectScope()`, initializes `ServerStorage.init(() => storage)`, and renders `<Name>Design` across prop variants via `renderToString(createSSRApp(...))` with zero DOM errors or warnings.

- Always use `vi.useFakeTimers()` instead of real `setTimeout` delays, restore mocks/timers in `afterEach`, and test falsy boundary inputs (`0`, `false`, `''`, `undefined`) directly against the TypeScript contract rather than duplicating bugs into test expectations.
