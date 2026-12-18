---
name: constructor-architecture
description: Architecture and scaffolding rules for component constructors in @dxtmisha/constructor — covering `npm run constructor` (`dxt-constructor`), file contracts, `DesignLogicAbstract` orchestrators, `DesignConstructorAbstract` design classes, reusable `src/classes/` primitives, constructor inheritance, structural SCSS, and test requirements. Use when creating, extending, or editing a component constructor, a DesignLogic orchestrator, or a reusable `src/classes/` primitive.
---

# Constructor Architecture & Scaffolding Guide

This guide defines the architecture, code generation workflow (`npm run constructor`), file contracts, lifecycle rules, and testing standards for component constructors in `@dxtmisha/constructor` (`packages/constructor`).

For related topics, see:
- `properties-json.md` — token definitions, modifiers (`state`), subclasses, and CSS variables in `properties.json`
- `constructor-components.md` — consuming constructors in derivative UI design libraries
- `component-implementation.md` — UI library Vue SFC and `*Design` integration rules
- `styling-and-colors.md` — SCSS variables, palettes, and `ui.v(...)` / `ui.n(...)` conventions
- `text-include-and-i18n.md` — `TextInclude`, global text registries, and localization
- `accessibility.md` and `skeleton.md` — ARIA patterns and skeleton loading standards

---

## 1. Role of `@dxtmisha/constructor` vs Derivative UI Packages

Component architecture is split into two distinct layers:

1. **Constructor Layer (`packages/constructor/src/constructors/<Name>/`)**:
   - Owns design-agnostic Vue logic (`<Name>.ts`), DOM/render orchestration (`<Name>Design.tsx`), ARIA/keyboard handling, state coordination, prop/type contracts (`props.ts`, `types.ts`, `basicTypes.ts`), inclusion adapters (`<Name>Include.ts`), structural SCSS mixins (`style.scss`), and unit/integration/SSR tests (`__tests__/`).
   - Never hardcodes design-system colors, typography scales, or spacing pixel tokens unless strictly structural.
2. **Design System Layer (e.g., `packages/<design>/src/components/Ui/<Name>/`)**:
   - Supplies concrete design tokens and subclasses (`properties.json`), generated token styles (`styleToken.scss`), UI library component maps (`components`), `defaults` (merging constructor `defaults*`), and Vue wrapper components (`<Prefix><Name>.vue`) instantiating `<Name>Design`.

---

## 2. Creating and Updating Constructors via `npm run constructor` (`dxt-constructor`)

In `packages/constructor/package.json` (`"scripts"`), constructor generation and synchronization are powered by `@dxtmisha/scripts`:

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

### Mandatory Workflow Rules for `dxt-constructor`

1. **Always Scaffold & Sync via `npm run constructor`**:
   - When introducing a new constructor, run (or instruct the user to run) `npm run constructor -- --name <Name>` instead of hand-creating `src/library/<camelName>.ts`, `src/library/style.scss`, or `package.json` `exports` entries.
   - After modifying `src/constructors/<Name>/properties.json`, regenerate tokens/types with `npm run constructor -- --name <Name>`.
2. **Never Manually Edit System Label Blocks**:
   - Never manually modify or delete lines inside paired marker comments:
     - `// :type [!] System label / Системная метка` (`props.ts`)
     - `// :default [!] System label / Системная метка` (`props.ts`)
     - `// :classes [!] System label / Системная метка` (`types.ts`, `<Name>Design.tsx`)
3. **Never Add Token/CSS Modifier Props Manually to `props.ts`**:
   - Root CSS states, modifiers, and subclasses belong in `properties.json` (see `properties-json.md`), which feeds `<Name>PropsToken` and `<Name>Classes`. Behavioral props, callbacks, DOM/router props, and sub-component `*Attrs` belong in `<Name>PropsBasic`.
4. **Update `index.ts` for Optional Files**:
   - The generated `index.ts` re-exports `./<Name>`, `./<Name>Design`, `./props`, `./types`, and `./basicTypes`. If you add `<Name>Include.ts`, manually export `export * from './<Name>Include'` in `index.ts`.
5. **Related Package Scripts & Safety Rule**:
   - `npm run library` (`dxt-library`) scans `classes`, `composables`, `functions`, `global`, `types`, and `components` to regenerate `src/library.ts` (and `src/library/_library.ts` with `--sub`; per-constructor `src/library/<camelName>.ts` barrels are generated by `dxt-constructor`). `npm run types` runs `npm run library && npm run constructor && npm run build && dxt-types`.
   - **Never run** `npm run constructor`, `npm run library`, `npm run build`, or `npm run types` automatically on your own unless explicitly requested by the user — describe what changed and instruct the user to run the command when ready.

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

### Orchestrator Structure & `constructorItems`

```typescript
import {
  type ConstrBind,
  type ConstrClassObject,
  type ConstrItems,
  DesignLogicAbstract
} from '@dxtmisha/functional'

import type { AriaList } from '../../types/ariaTypes'

export type ExampleConstructors = {
  enabled: typeof EnabledInclude
  icon: typeof IconTrailingInclude
  progress: typeof ProgressInclude
}

export class Example extends DesignLogicAbstract<
  HTMLDivElement,
  ExampleComponents,
  ExampleEmits,
  ExampleSlots,
  ExamplePropsBasic,
  ExampleConstructors
> {
  protected override readonly constructorItems: ConstrItems<ExampleConstructors> = {
    enabled: {
      item: EnabledInclude,
      parameters: () => [
        this.props,
        () => this.callInstance('progress', item => item)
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

  get aria(): AriaList {
    return {
      ...this.i('enabled').aria
    }
  }

  get binds(): ConstrBind {
    return {
      ...this.aria
    }
  }

  get classes(): ConstrClassObject {
    return {
      [this.naming.getStatusClass('icon')]: this.callInstance('icon', item => item.isIcon(), false)
    }
  }

  get tag(): string {
    return this.props.tag ?? 'div'
  }
}
```

### Mandatory Orchestrator Rules

1. **Alphabetical Ordering**:
   - Sort subordinate class imports, `<Name>Constructors` keys, and `constructorItems` entries alphabetically.
   - Use `camelCase` keys without any `Constructor` suffix (forbid `*LegacyConstructors` and `normalize*Constructors`).
2. **True Lazy Instantiation (`this.i` vs `this.callInstance`)**:
   - `this.i('key')` (`getInstance`) lazily constructs the helper inside the captured `getCurrentScope()`.
   - When an optional helper exposes `static is(...)` and is gated by `canCreate: () => SubClass.is(...)` in `constructorItems`, access it through `this.callInstance('key', item => ..., fallback?)` (or `this.item.callInstance(...)` in `<Name>Design.tsx`) instead of manual `if (SubClass.is(this.props))` guards around `this.i(...)`.
   - `callInstance` skips instantiation when `canCreate` is false and the instance does not yet exist; once created, later updates still invoke the callback cleanly.
   - If a dependency genuinely must instantiate during `setup`, call `this.i('key')` explicitly in the orchestrator constructor after `super(...)`.
3. **Choosing `conditions` vs `canCreate`**:
   - Use **`canCreate`** for normal on-demand guarded access (in `classes`, `aria`, `styles`, `binds`, `parameters`, or `initRender()`).
   - Use **`conditions`** (`watch(item.conditions, ...)`) **only** when a helper must automatically start its own mechanics when enabled (for instance `DesignLifecycleAbstract` observers/listeners in `onMounted`) without being triggered by an existing render/getter call site. Never add `conditions` solely because a helper is optional or has `static is`.
4. **Encapsulate Predicates on Subordinate Classes**:
   - Put feature checks in `static is(props)` on subordinate classes (`ProgressInclude.is(this.props)`), never ad-hoc `this.isIcon()` helper methods on the orchestrator.
   - When the result can be determined strictly from `this.props` using static guards without reading sub-instance state, short-circuit directly before calling `this.i(...)` or `this.callInstance(...)`.
5. **Standard Parameter Ordering (Orchestrators & Subordinates)**:
   1. Core context trio (when used): `props`, `element`, `naming`
   2. Dependent helper getters (strictly alphabetical by parameter name)
   3. Design infrastructure: `components`, `slots`, `emits`, `constructors`
   4. Custom options / refs / callbacks
6. **Pure Getter Factories & Strict Types**:
   - Never pass `this.i('other')` eagerly inside `parameters: () => [...]` — pass a lazy getter `() => this.i('other')` (or `() => this.callInstance('other', item => item)`).
   - Type unconditional dependent helper parameters strictly as pure functions `() => SubClass` (forbid raw instances and union types `SubClass | (() => SubClass)`), use `() => SubClass | undefined` when receiving a `callInstance` getter for a `canCreate`-gated dependency, and never call `this.other()` inside a subordinate constructor body.
   - Type `props` in subordinate constructors as `Readonly<Props>` because `DesignLogicAbstract.props` is `Readonly<P>` (subclasses extending `ComponentIncludeAbstract` are the exception and must preserve `ComponentIncludeProps<Props>`).
   - Internal orchestrator types must reuse ecosystem primitives (`ConstrBind`, `ConstrClassObject`, `ConstrStyles`) rather than inventing redundant custom interfaces like `*Binds`.
7. **No Proxy Getters & No Empty Stubs**:
   - Never add public getters on the orchestrator that merely forward a sub-instance (no `get event() { return this.i('event') }`).
   - Do not leave empty stub getters (`get binds() { return {} }`, `get classes() { return {} }`, `get styles() { return {} }`, `get tag() { return 'div' }`) when the orchestrator computes nothing for them; let `<Name>Design.tsx` use static defaults.
8. **Lifecycle, Reactivity & Client-Only Rules**:
   - Subordinate classes needing DOM listeners, `IntersectionObserver` / `ResizeObserver`, timers, or watchers must extend `DesignLifecycleAbstract` (or `DesignLifecycleDelayAbstract` for managed `startTimeout` / `stopTimeout` timers; never import/call Vue `onMounted` / `onUnmounted` directly) and place **all `watch(...)` calls inside `onMounted`** (registered via `this.registerWatch(...)` after `this.stopWatch()`), keeping constructors side-effect-free.
   - For `clientOnly` behavior inside `DesignLogicAbstract`, use native `this.isMounted.value` — do **not** register `ClientOnlyInclude` inside `DesignLogicAbstract`.
   - Translations / UI strings must come from props, slots, or `TextInclude` (never `useTranslate*` or hardcoded user-facing strings).

---

## 5. Design Class (`<Name>Design.tsx` & `DesignConstructorAbstract`)

`<Name>Design` connects the reactive `DesignLogicAbstract` instance (`this.item`) to Vue's VNode rendering, class/style token bindings, and `defineExpose`:

```tsx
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
  protected readonly item: Example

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

  protected initStyles(): ConstrStyles {
    return {}
  }

  protected initExpose(): EXPOSE {
    return {} as EXPOSE
  }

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

- **Root Element Ref (`ref: this.element`)**: Always bind `ref: this.element` in `initRender()` whenever the orchestrator, any helper (`*Coordinator`, `*Events`, `*Lazy`, `ControlAbstract`, `TabIndexInclude`, etc.), or `expose().elementHtml` reads the root DOM element. Leaf visuals that never inspect `this.element` or `elementHtml` may omit it.
- **Merging Props Safely**: Always combine external attributes (`this.getAttrs()`, `*Attrs`, dynamic `class`/`style`/`on*`) using Vue's `mergeProps(...)`, never `{ ...a, ...b }` spread or legacy `toBind`/`toBinds`. Use Vue's `unref(...)` instead of legacy `getRef(...)`.
- **Direct Inline Inclusion Rendering**: Render optional `*Include` helpers directly inside `initRender()` via `...this.item.callInstance('key', item => item.render(), [])`. Do not create `renderIcon()` / `renderProgress()` wrapper methods and do not use static `*Include.renderLazy(...)`.
- **Method Visibility**: `initRender` remains `protected`, whereas any public domain `render*()` methods on `<Name>Design.tsx` or `*Include.ts` must be `public` (no `protected`/`private`).

---

## 6. Reusable Primitives (`packages/constructor/src/classes/`)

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
- Keep constructor mixins structural (display, flex/grid layout, positioning, alignment). Use `ui.v('??...')` / `ui.v('?...')` CSS custom properties and `ui.n(...)` BEM helpers per `styling-and-colors.md`.
- Declare variant modifiers, states, and component classes in `properties.json` rather than hand-toggling token class names in JSX/TypeScript.

---

## 9. Code Quality & Mandatory Test Suite (`__tests__/`)

### Coding Invariants

- **No abbreviations**: Never use `el`, `val`, `idx`, `temp`, `dx` — use full descriptive names (`element`, `value`, `index`, `deltaX`).
- **Zero `any`**: Use generics and strict contracts everywhere.
- **Bilingual TSDoc**: Document all exported types, classes, constructors, methods, and getters in English and Russian (`English / Russian`).
- **Clean code hygiene**: Remove dead code, unused imports, and unreferenced constructor dependencies rather than keeping no-op code.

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
