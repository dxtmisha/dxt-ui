# AI Guide: Creating Component Logic Constructors

This is a professional technical guide for AI developers. The document details the process of creating the abstract business logic layer (Constructors) in the dxt-ui project. Forget about final UI components — here we design only the "skeleton", independent of styles and frameworks.

## Constructor Statistics

- **Canonical Report**: When the developer refers to constructor statistics, the constructor status table, review or visual testing progress across constructors, constructor dependency statistics, or any semantically similar request, interpret it as referring to [00-constructors-dependencies.md](ai-tests/00-constructors-dependencies.md).
- Always open and study this report first and use it as the primary source for answering or updating the requested statistics.

## STEP 0: MANDATORY REQUIREMENT BEFORE STARTING
**CRITICALLY IMPORTANT:** Before starting the implementation of any new constructor, the AI developer must randomly open and analyze **at least 10 existing constructors** (e.g.: Select, Tabs, Scrollbar, Snackbar, Switch, Menu, etc.) and their internal classes in the `src/constructors/` directory. This is necessary to fully understand how the project architecture works in real code. Without this step, starting code generation is prohibited!

## 1. What is the Constructor for?
The Constructor is the pure business logic of a component written in TypeScript. Its goals:
- Isolate the generation of ARIA attributes, event handling, and internal states (focus, opening, validation).
- Divide monolithic code into independent, reusable `Include` entities.
- Ensure maximum flexibility through Dependency Injection.
The Constructor knows nothing about visual styles, colors, sizes, or paddings.

---

## 2. How to properly divide logic into classes
The architecture requires deep decomposition. **Creating monolithic classes is STRICTLY FORBIDDEN.**

### Division Rules (Separation of Concerns):
1. **Atomic features (`Include` classes):** Each isolated mechanic of the component is a separate class.
   - Text handling — `LabelInclude`.
   - Clickability and links — `EventClickInclude`.
   - Opening/closing menus — `MenuInclude`.
   - Interaction with an input field — `FieldInclude` (which internally splits into `FieldValueInclude`, `FieldValidationInclude`, etc.).
2. **VNode Encapsulation:** If a sub-element (label, icon, loader) needs to be rendered in the DOM, it must have its own class with a `render(): VNode[]` method. The class itself calculates its attributes and CSS modifiers.
3. **Local component classes:** If the logic is unique to a specific component (e.g., `TabsNavigation` or `SelectInput`), it is moved to separate classes inside the component's directory (e.g., `src/constructors/Select/SelectInput.ts`), rather than being written in the main `Select.ts` class.

### Properties and Methods Design (computed vs get vs methods):
- **Computed Properties (`computed`):** Use for heavy calculations, list filtering, dynamic object mapping, and other state transformations that depend on reactive values.
  *Example:* `readonly maxPage = computed(() => Math.ceil(this.props.count / this.props.rows))`
- **Simple Getters (`get`):** Use for simple proxy properties, referencing sub-instances, or quick static lookups that do not run expensive logic.
  *Example:* `get cancel() { return this.get('textCancel') }`
- **Standard Methods (`is()`, `has()`, etc.):** Use standard class methods (e.g. `is(): boolean`, `has(): boolean`, or trigger actions like `toggle(): void`) for checking state conditions, executing event checks, or running side-effects, rather than using getters or computed properties.
  *Example:* `is(): boolean { return this.props.counter !== undefined }`

---

## 3. How to correctly create and link classes

Any main component class (e.g., `Select.ts` or `Tabs.ts`) acts only as an **Orchestrator**. It links `Include` classes together.

### A. Dependency Injection
When instantiating the constructor class, ALL nested classes must be passed through the `constructors` parameter. This allows their behavior to be overridden from the outside.
```typescript
constructor(
  protected readonly props: ButtonPropsBasic,
  // ... other parameters
  constructors: {
    LabelConstructor?: typeof LabelInclude;
    EventConstructor?: typeof EventClickInclude;
  } = {}
) {
  // Initialization with default values
  const {
    LabelConstructor = LabelInclude,
    EventConstructor = EventClickInclude
  } = constructors;

  // Instantiation
  this.label = new LabelConstructor(props, ...);
}
```

### B. Reactivity and callbacks between classes
Classes should not be tightly coupled. If one class needs data or methods from another, they are passed via **getter functions (callbacks)**.
For example, in `Select.ts`, passing the menu opening method to the `FieldInclude` class:
```typescript
this.field = new FieldIncludeConstructor(
  // ...
  () => this.menu.getElement()?.toggle() // Pass a function, not a result!
)
```

### C. Building the public API (Orchestrator getters)
The main class (Orchestrator) does not render anything itself. Its task is to aggregate data for the root HTML element:
- `get aria()`: Merges ARIA attributes from all included classes (e.g., `this.progress.aria` + `this.enabled.aria`).
- `get classes()`: Merges state classes (`--disabled`, `--focus`).
- `get binds()`: Collects all HTML attributes and event listeners (e.g., from `EventClickInclude`).

---

## 4. Working with Text and Translations (TextInclude)

The framework uses a unified mechanism for handling component texts and translations via the `TextInclude` class.

### Rules for Text Handling:
1. **No direct translations/useTranslateRef:** It is forbidden to use `useTranslate` or `useTranslateRef` directly in local component classes or design components.
2. **Use TextInclude:** Every component that has configurable labels or texts must utilize the `TextInclude` class.
3. **Registering Text Properties:**
   - Define text properties (e.g. `textFirst?: TextValue`, `textCancel?: TextValue`) in `packages/constructor/src/types/textTypes.ts` using interfaces (e.g. `TextFirstPropsInclude`) and merge them into `TextAllPropsInclude`.
   - Add default translations to the static registry `TextInclude.list` in alphabetical order.
   - Implement getters (e.g. `get first() { return this.get('textFirst') }`) inside the `TextInclude` class in alphabetical order.
4. **Integration in Component:**
   - In `props.ts`, extend the component's basic properties with the respective text interfaces (e.g. `TextFirstPropsInclude`).
   - Instantiate `TextInclude` in the orchestrator constructor (e.g., `this.text = new TextIncludeConstructor(props)`) supporting Dependency Injection.
   - Pass the `TextInclude` instance to logical helper classes for text resolution.

---

## 5. Component Assembly (`[Name]Design.tsx` class)

This is the only class that knows about Vue (`vue.h()`) and is responsible for assembling the final DOM tree of the component. It inherits from `DesignConstructorAbstract`.

- **VNode Assembly:** The `initRender(): VNode` method.
- **CRITICAL RULE:** In `initRender()`, it is forbidden to hardcode internal markup using raw tags or to wrap elements. You must call `.render()` methods from the business logic `Include` classes.
```typescript
protected initRender(): VNode {
  return h(
    this.item.tag,
    {
      ...this.item.binds,
      class: this.classes?.value.main,
    },
    [
      // Strict render calls from logic classes!
      ...this.item.progress.render(),
      ...this.item.label.render(),
      ...this.item.icon.render()
    ]
  )
}
- **Decomposition of Render Elements:** For each logical sub-element or group of elements (e.g., spacers, buttons, menus), you must define a separate read-only rendering helper method using the **arrow function property** syntax (e.g., `readonly renderSpacer = (): VNode => { ... }`) within the design class instead of nesting them inline inside `initRender()`. This guarantees clean structure, readability, and modularity.

---

## 6. Mandatory Testing Strategy: Integrated Component & SSR

For every component constructor in `src/constructors/<Component>/`, the AI developer **MUST** implement comprehensive tests located in the `__tests__/` directory:

### 1. Integrated Component Test (`[Component].test.ts`)
- **Full Component Integration**: Tests the component as a whole — integrating `[Component]Design.tsx`, the logic orchestrator `[Component].ts`, subordinate `Include` classes, and mock sub-components.
- **Key Test Areas**:
  - **DOM & Class Hierarchy**: Verifies root DOM rendering, BEM block class, sub-classes generated in `initClasses()`, and CSS modifier states.
  - **Reactivity & Props**: Tests default props, reactive synchronization when props update, and two-way model binding (`v-model`).
  - **User Interactions & Emits**: Validates event listeners, user click/input interactions, and custom event emissions.
  - **Slots Projection**: Ensures correct slot mapping (`default`, header, body, etc.) into the rendered output.
  - **Lazy Dependency Instantiation**: Confirms that optional subordinate helper classes remain unallocated until explicitly accessed via `this.i(...)`.

### 2. SSR Isomorphism Test (`[Component].ssr.test.ts`)
- **Server-Side Rendering Safety**: Verifies that the component executes and renders flawlessly in a server-side environment (Node.js runtime without browser DOM globals `window`, `document`, or `navigator`).
- **Key Test Areas**:
  - **String HTML Output**: Tests rendering via `createSSRApp` and `@vue/server-renderer` (`renderToString`) to ensure complete, valid HTML markup.
  - **Zero Browser Leaks**: Guarantees no direct browser API calls (`window`, `document`, `getBoundingClientRect`, `requestAnimationFrame`) crash during SSR execution.
  - **Deterministic Markup & State**: Ensures server-rendered attributes, IDs, and initial states match client expectations for hydration without hydration mismatch warnings.
  - **Lifecycle Isolation**: Verifies that DOM-dependent hooks (`onMounted`, DOM observers, browser event listeners) do not run prematurely on the server.

---

## 7. Main Checklist for AI
1. **No styles:** Absolute ban on hardcoding colors, paddings, and any UI solutions in the `constructor` package.
2. **Total decomposition:** The main `[Name].ts` class is an orchestrator. All logic must reside in `Include` classes.
3. **Dependency Injection:** All child dependency classes must be passed in the `constructors` argument during initialization.
4. **Functions for reactivity:** Passing states between classes must be done via callback functions `() => value` to avoid losing context and reactivity.
5. **Typing:** `any` is prohibited (the only exception is the slot return type, see item 9). Use `readonly`. All props and events must be strictly described in `types.ts` and `props.ts`.
6. **TSDoc:** Documenting classes, methods, `@param`, and `@returns` strictly in two languages separated by ` / ` (English / Russian).
7. **Unified Text Handling:** Component labels and translations must always go through the `TextInclude` system. Do not hardcode translation lists or use `useTranslateRef` in components.
8. **Mandatory Testing:** Every constructor must provide both an integrated component test suite (`[Component].test.ts`) covering all states, interactions, and lazy instantiation, and an SSR safety test suite (`[Component].ssr.test.ts`) validating server-side rendering without browser API leaks.
9. **Slot return type is always `any`:** In every `*Slots` interface (`types.ts`, `basicTypes.ts`, `src/types/*Types.ts`) each slot method must return `any`, for example `default?(props: ControlItem): any`. Do not use `VNode[]`, `VNodeChild`, `unknown`, or any other return type. Vue's `Slot` type returns `VNode[]` while render helpers in `*Design.tsx` return `VNode | undefined` and tests return strings, so a narrower type breaks `vue-tsc` in `packages/constructor` (`VNode[]`) or in the UI libraries built on it such as `packages/d1`, where `SlotsType<...>` rejects the slot (`VNodeChild`). The slot's `props` parameter must still be typed as precisely as possible; use `any` for it only when the slot has no stable props contract.
