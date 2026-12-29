---
name: vue-component-implementation-standards
description: Mandatory standards for any Vue 3 component or UI view (`<script setup lang="ts">`, BEM, RTL/LTR CSS, SSR safety, i18n, SEO, accessibility, `npm run component`/`npm run library`). Use when designing, creating, laying out, or refactoring components. For the whole process use `@dxtmisha/functional:vue-component-development-cycle.md`.
---

# Vue Component Implementation & Layout Standards

Core engineering, UI layout, styling, SSR, i18n, SEO, and accessibility rules for implementing any Vue 3 component or application view.

> **Also Required:** Always check `@dxtmisha/functional:a11y-web-ui-accessibility-wcag-and-aria.md` (EU EAA / US ADA / WCAG 2.2 AA / WAI-ARIA), `@dxtmisha/constructor:ui-scss-color-palette-and-opacity.md` (tokens, palettes, opacity), `@dxtmisha/functional:ui-skeleton-loading-states.md` (loading states), `@dxtmisha/functional:vue-reactive-seo-metadata-and-ssr.md` (when SEO metadata is required), and the active UI library's `ai-types.md` / `ai-resources`. For constructor internals, `*Design` SFC wrappers, or constructor-level localization, also see `@dxtmisha/constructor:constructor-architecture-and-scaffolding.md`, `@dxtmisha/constructor:constructor-component-scaffolding-and-child-wiring.md`, and `@dxtmisha/constructor:ui-text-localization-and-templates.md`.

---

## 1. Reuse Existing UI Components First

- **No UI Reinvention**: Before creating custom controls, cards, rows, bars, modals, or tables, search for an existing library or project component that matches the element's **visual appearance or usage context**:
  1. Visually inspect the pre-generated `screenshot-*.webp` sheets in `<package>/ai-screenshot/` (listed under `Component Visual References` in `ai-prompt.md`).
  2. Read component descriptions and props in `screenshot.json` (if present), `ai-prompt.md`, and `ai-types.md`.
  3. If exact DOM/BEM structure is needed, search (do not read in full; note `ai-packages-types/` is in `.gitignore`) `ai-packages-types/<package-name>/screenshot-code.html` and `screenshot-styles.css` by component name or class.
  Reuse existing UI library components (`Button`, `Input`, `Field`, `Select`, `Cell`, `Block`, `Bars`, `Dialog`, `Window`, `List`, `Grid`, `Table`, `Skeleton`, `Icon`, `Image`, etc.) via the active library's `<Prefix><Component>` exports or auto-imported tags whenever a match exists (never import `@dxtmisha/constructor` components directly in application code).
- **Never Alter Ready-Made UI Styles**: Modifying the internal styles of pre-built design system components is forbidden. Configure appearance through component props, slots, wrapper classes, or design tokens.

---

## 2. Vue 3 Component Standards (`<script setup lang="ts">`)

### Component Creation & File Structure (Library vs Application)

- **Library Package (`src/library.ts` exists)**:
  - A package is a component library if `src/library.ts` is present.
  - **Scaffolding**: Create an empty folder `src/components/<ComponentName>/` (multi-word PascalCase) and run `npm run component` (executes `dxt-component` from `package.json`) to generate the component structure. After adding, renaming, or deleting components, run `npm run library` to regenerate `src/library.ts` exports (never edit `src/library.ts` manually).
  - **Generated Structure** (`src/components/<ComponentName>/`):
    - `<ComponentName>.vue` — Vue 3 SFC (`<script setup lang="ts">`) with `defineOptions({ name: '<ComponentName>' })`, `withDefaults(defineProps<...>(), ...)`, `defineEmits`, `defineSlots`, `<template>`, and `<style lang="scss">`.
    - `index.ts` — Entry point re-exporting `./types` and exporting the typed component (`export const <ComponentName>: DefineSetupFnComponent<...> = item`).
    - `types.ts` — Component contracts (`<ComponentName>Emits`, `<ComponentName>Slots`, `<ComponentName>Props`) and `<ComponentName>Defaults`.
    - `materials/prompt.md` — Must describe what the component is, its purpose, and behavior; also place any relevant reference materials (e.g., extracted from mockups/specs when available) into `materials/`.
    - `subcomponents/.gitignore` — Directory for component-local subcomponents. Always decompose multi-step, multi-region, or large components into focused plain `.vue` files inside `subcomponents/` (see "Mandatory Decomposition" below).
    - `wiki/<ComponentName>.mdx` — Storybook MDX documentation (must be populated with component documentation, not left as boilerplate).
    - `wiki/<ComponentName>.stories.ts` — Storybook Vue 3 stories (must be populated with component stories/examples, not left as boilerplate).
    - `wiki/prompt.md` — AI prompt instructions for component Wiki documentation.
- **Application / Non-Library Project (no `src/library.ts`)**:
  - Create the component as a single `.vue` file (`<ComponentName>.vue`).

### Implementation & Code Standards

- **Script Setup & Strict TypeScript**: Always use `<script setup lang="ts">` (no Options API). Never use `any` (prefer generics or `unknown`). Define explicit types/interfaces for `defineProps<{...}>()`, `defineEmits<{...}>()`, `defineSlots<{...}>()`, and `defineExpose(...)` (constructor-backed library wrappers also use `defineRender(render)` without `<template>`; see `@dxtmisha/constructor:constructor-component-scaffolding-and-child-wiring.md`).
- **Naming & BEM Class Convention**:
  - Component file names and `defineOptions({ name: '...' })` must be **multi-word PascalCase** matching their folder structure (or `<Prefix><Name>` with `inheritAttrs: false` for `*Design` wrapper components).
  - Root CSS class must match the component name in `kebab-case`, using strict **BEM** (`.component-name`, `.component-name__element`, `.component-name--modifier`).
  - Use **kebab-case** for custom emitted events in application components (standard `v-model` sync emits `update:modelValue` / `update:*`; constructor-backed components may also emit documented camelCase events such as `clickLite` or `update:modelOpen`).
- **One-Way Data Flow**: Never mutate incoming `props`; emit `update:*` events (e.g. `update:modelValue`) or derive local state with `computed` / `ref`.
- **Clean Declarative Templates**:
  - Keep HTML minimal and semantic; avoid function calls, heavy calculations, or inline `style` attributes inside `<template>`. Move derived state into `computed` or extract sub-components.
  - Always use unique stable `:key` values in `v-for` (never use the array index for dynamic/mutable lists).
  - Never place `v-if` and `v-for` on the same element (wrap with `<template v-if>` or filter via `computed`).
- **Atomicity & Separation of Concerns**:
  - **Mandatory Decomposition — Never Build Mega-Components**: Split a component into focused, single-purpose child `.vue` files inside `subcomponents/` (library) or adjacent component files (application) **before** writing code whenever **any** of the following triggers applies:
    - **Multiple steps, modes, views, or tabs** exist in one component (e.g., `request` / `verify` / `confirm` / `success`) — extract **one subcomponent per step or mode**.
    - **Distinct conditional or repeating UI regions** exist (e.g., an action bar switching buttons per state, a filter bar, a header/footer panel, or a complex row/card).
    - **Size threshold**: the parent SFC would exceed **~150–200 total lines** or **~80 lines of `<template>`**.
  - **Thin Parent Orchestrator**: Keep the root SFC responsible only for outer layout containers, composable wiring, translation lookups, state-driven conditional rendering of subcomponents, and top-level error/status presentation.
  - **Subcomponent Contracts & Focus Delegation**:
    - Name subcomponents in multi-word `PascalCase` prefixed with the parent domain (`<Parent><Role>.vue`, e.g., `CmsPasswordResetRequestStep.vue`, `CmsPasswordResetActions.vue`) with a matching `kebab-case` BEM root class.
    - Pass data and localized labels down via explicit typed `props` and emit changes up via `emits` so each subcomponent stays pure and independently testable in Vitest and Storybook. Place subcomponent types in the parent's `types.ts` when the package forbids inline types inside `.vue` files.
    - **Forbidden rationalization**: Never keep a multi-step or large form in a single SFC just to hold `useTemplateRef()` field refs in one file. Keep input refs local inside each subcomponent and expose narrow action methods via `defineExpose` (e.g., `focusField()`). After toggling a step with `v-if`, call `await nextTick()` before invoking an exposed focus method.
    - When adding `subcomponents/`, add unit tests and dedicated Storybook `Test*` stories covering each subcomponent (see `@dxtmisha/scripts:componentWiki.md`).
  - **Logic Extraction to Composables (Applies to All Components)**:
    - Extract processing/business logic, reusable reactive state, and API calls outside the component into composables (hooks) placed in the project's designated composables directory (e.g., `src/composables/`), using `executeUseLocal`, `executeUseGlobal`, or `executeUseProvide` from `@dxtmisha/functional` for shared state/API orchestration rather than calling `useApi*` directly inside components.
    - If the logic is complex, split it into multiple focused composables instead of one monolithic hook.
    - If the logic is very simple or strictly specific to that single component only, do **NOT** extract it into a separate composable.
    - All extracted composables must be implemented in full compliance with all project rules defined in the project instructions.
- **Code Hygiene & Memory Safety**:
  - Clean up any manually added DOM/window listeners, timers, or observers on unmount (prefer reactive `EventRef`, `useLazyRef`, or `useLazyItemByMarginRef` from `@dxtmisha/functional` which auto-dispose on scope cleanup, or explicitly stop `EventItem` / observers via `onUnmounted` or `DesignLifecycleAbstract`).
  - Never use cryptic abbreviations in identifiers (`el`, `val`, `idx`, `temp`, `res`) — write descriptive names (`buttonElement`, `currentValue`, `itemIndex`).
  - Never create duplicate aliases for existing functions, composables, types, or props.
  - Annotate pure top-level module factory calls with `/* #__PURE__ */` to preserve tree-shaking.

---

## 3. UI States: Loading, Disabled, Readonly, Empty & Error

- **Loading States**: Always use the active UI library's `<Prefix>Skeleton` component (`<Prefix>Skeleton :active="isLoading"`, see `@dxtmisha/functional:ui-skeleton-loading-states.md`) by default for any UI loading state unless the developer explicitly asks for another indicator. Never duplicate templates with `v-if="isLoading"` / `v-else` gray placeholder boxes.
- **Disabled vs Readonly**:
  - Use native `disabled` (or `aria-disabled` on custom non-native interactive elements) when an action or field is non-operable (also guard against duplicate async submissions during pending requests).
  - Use native `readonly` (or `aria-readonly` on custom non-native controls) when a value is non-editable but must remain focusable and copyable.
- **Empty & Error States**: Handle empty collections gracefully with helpful localized copy/actions, and surface clear validation/network error messages bound to the relevant control or live region (never swallow errors silently).

---

## 4. Styling, Layout, Responsiveness & RTL/LTR

- **Colors, Palettes & Opacity**: Follow `@dxtmisha/constructor:ui-scss-color-palette-and-opacity.md` strictly (no HEX, RGB, `rgba()`, CSS color shorthands, numeric shade weights, or manual `.<design>-dark` / `.<design>-palette--*` overrides).
- **Typography & Tokens**: Import `@use '@dxtmisha/<design>/ui-properties' as ui;` in UI library / app styles (or `@use '@dxtmisha/styles/properties' as ui;` inside `@dxtmisha/constructor`) — bare `@use '@dxtmisha/styles'` does not expose `ui.v(...)`. Use the design system's semantic font classes (`<design>-font--*`) and spacing/layout/radius CSS variables (`ui.v('?sys.*')`, `ui.v('?layout.*')`, or `ui.v('??*')` in constructors) instead of raw `font-size` or arbitrary pixel values.
- **No Raw `@media` Queries**: Use `@dxtmisha/styles` responsive mixins (`@include ui.mediaMinWidth(...)`, `mediaMaxWidth`, `mediaMinMaxWidth`, `containerMinWidth`, etc.) with `<design>/ui-properties` loaded so breakpoints are registered.
- **RTL/LTR Direction Support**: Use `@dxtmisha/styles` logical mixins (`paddingLeft`, `paddingRight`, `paddingX`, `marginLeft`, `marginRight`, `marginX`, `left`, `right`, `textAlign`) instead of physical `margin-left` / `padding-right` so layouts mirror cleanly in RTL languages. For horizontal transforms or flex alignment, use `transformInit` / `calc(... * #{ui.isDir()})` and logical `flex-start` / `flex-end` (`translateX` sets physical `translate` without `--d-dir`, and `justifyContent` forwards values directly without RTL remapping).
- **Performance**: For long lists or offscreen heavy sections, apply `@include ui.contentVisibility(...)` when appropriate, and prefer CSS transitions/transforms over layout-thrashing measurements.

---

## 5. Localization (i18n), Formatting & SSR Safety

- **Zero Hardcoded Copy**: Never hardcode user-visible labels, error messages, empty states, or ARIA strings (`aria-label`, `aria-roledescription`). In Vue application/UI views, use translation helpers (`useTranslateRef` / `t` from `@dxtmisha/functional` or project i18n); inside `@dxtmisha/constructor`, always use `TextInclude` instead of `useTranslateRef`.
- **Locale-Aware Formatting**: Format dates, currencies, numbers, and units via locale helpers (`useGeoIntlRef`, `useGeoUnitRef`, `useFormattersRef`, `DatetimeRef` from `@dxtmisha/functional`, or non-reactive `GeoIntl` / `GeoUnit` / `Datetime` from `@dxtmisha/functional-basic`) instead of manual string concatenation. Instantiate and call `GeoIntlRef` / `DatetimeRef` methods at `setup()` level (not inside `computed()`, `watch()`, or `<template>`, as each call allocates a new `computed()`).
- **SSR Isomorphism**: Components must render cleanly in Node.js SSR without hydration mismatches:
  - Never access `window`, `document`, `navigator`, or browser storage synchronously in `setup()` without `isDomRuntime()` guards or `onMounted` lifecycle hooks (for reactive browser storage, prefer SSR-safe `useStorageRef`, `useSessionRef`, `useCookieRef` from `@dxtmisha/functional`).
  - Keep initial DOM markup, element IDs, and generated placeholders deterministic between server and client.

---

## 6. Mandatory Accessibility Baseline (EU EAA / US ADA & Section 508 / WCAG 2.2 AA)

Every Vue component MUST satisfy the full rules in `@dxtmisha/functional:a11y-web-ui-accessibility-wcag-and-aria.md` before completion:

1. **EU & US Legal Standard**: Target **WCAG 2.2 Level AA** (satisfies **EU European Accessibility Act / EN 301 549**, **US ADA Title II & III**, and **US Section 508**).
2. **Semantic HTML & ARIA**: Use native controls (`<button>`, `<a href>`, `<input>`, `<label>`, landmarks, sequential `<h1>`–`<h6>`) before ARIA; never attach `@click` to bare `<div>`/`<span>`; provide localized `aria-label` on icon-only triggers and reactive ARIA states (`aria-expanded`, `aria-controls`, `aria-invalid`, `aria-errormessage`, `aria-live`, `aria-busy`, `aria-modal`, `inert`).
3. **Keyboard & Focus**: Full keyboard operability (`Tab`, `Enter`, `Space`, arrows/`Home`/`End` in composite widgets, `Escape` to close overlays); never suppress focus without a `>= 3:1` `:focus-visible` indicator; trap and restore focus in modals; never obscure focus under sticky elements.
4. **Contrast, Targets & OS Preferences**: Contrast `>= 4.5:1` (`>= 3:1` large text & UI/borders/focus); never use color alone for meaning; interactive targets `>= 24x24px` (single-pointer alternatives for drag/swipe); support `200%` zoom, `320px` reflow, `@include ui.mediaPrefersReducedMotion`, and `@include ui.mediaForcedColors`.
5. **Forms & Auth**: Never use `placeholder` as the only label; support `autocomplete`, clipboard paste, and password managers cleanly.

---

## 7. SEO & Semantic Structured Data (Mandatory When Required by the Component)

Whenever a component or view renders indexable pages, public content, navigation, breadcrumbs, articles, products, cards, or listings, explicitly account for SEO:

- **SSR-Safe Metadata (`useMeta`)**: For pages and routable views, manage document `<title>`, meta description, canonical URL, robots, Open Graph, and Twitter Card tags via `@dxtmisha/functional:vue-reactive-seo-metadata-and-ssr.md` so crawlers receive complete metadata in SSR HTML.
- **Semantic HTML & Crawlability**: Use proper landmarks (`<main>`, `<article>`, `<section>`, `<nav>`, `<header>`, `<footer>`), a valid sequential heading hierarchy (`<h1>`–`<h6>`), real `<a href>` links for navigable routes (never JS-only click handlers on `<div>`/`<button>`), and meaningful localized `alt` text on content images.
- **Structured Data (`schema.org`)**: Include `schema.org` microdata (`itemscope`, `itemtype`, `itemprop` — using `SchemaStaticInclude` in constructor-backed components) or JSON-LD when the component represents structured entities (breadcrumbs, products, articles, events, FAQs, ratings).
- **Indexable Initial Content**: Ensure primary SEO content is rendered during SSR rather than hidden behind client-only (`ClientOnly`) wrappers or deferred client fetches when SSR data is available.
