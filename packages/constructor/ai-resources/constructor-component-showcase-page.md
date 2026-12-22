---
name: constructor-component-showcase-page
description: Showcase page (src/App.vue, src/demo/, project showcase component or DxtTestShowcaseItem) for component libraries captured by dxt-screenshot. Use when building a library showcase when App.vue is unexported, or when asked to create a showcase. For interactive demos use @dxtmisha/functional:demo-create-component-test-page.md.
---

# Component Showcase Page for Screenshot Capture

Build a visual component showcase in `src/demo/` and `src/App.vue` designed for capture by `npm run screenshot` (`dxt-screenshot`). The resulting `ai-screenshot/` snapshots (`screenshot-*.webp`, `screenshot-code.html`, `screenshot-styles.css`, `screenshot.json`) let multimodal AI agents match Figma/mockup elements to existing library components and their exact props instead of rebuilding markup from scratch.

> **Project Rules Precedence (Highest Priority):**
> Always read and follow the active project's own rules (`ai-prompt.md`, `ai-developer.md`, `ai-memory.md`, local `ai-resources/` or `ai-prompts/`) first. Whenever any project rule, folder layout, component import mechanism, or showcase component convention conflicts with the defaults in this guide, **the project's rules ALWAYS take precedence**.

> **Strict Applicability Guard (Check Before Acting):**
> Apply this skill **ONLY** when at least one precondition holds:
> 1. **Unexported Library Showcase**: The package is a component library (`src/library.ts` or `package.json` `exports` exposes components, `package.json` includes a screenshot script such as `"screenshot": "dxt-screenshot"`), AND `src/App.vue` is **not** exported by the library entrypoint or `package.json` `exports` (mounted only in `src/main.ts` as a dev/screenshot showcase entry), **or**
> 2. **Explicit Developer Request**: The developer explicitly states that the page is a showcase or instructs you to create or update a component showcase.
>
> Never overwrite generated AI Wiki entries (`<AiWiki/>` built by `dxt-wiki-storm`) or real application `App.vue` shells unless explicitly instructed.

---

## 1. Scope

- **In scope**: Per-component showcase views (`src/demo/<Prefix>Demo<Entity>.vue` or the project's showcase directory) and their wiring in `src/App.vue` for `dxt-screenshot` capture.
- **Out of scope**:
  - Interactive test/demo stands (in demo apps) — use `@dxtmisha/functional:demo-create-component-test-page.md`.
  - Browser visual and functional QA testing — use `@dxtmisha/constructor:constructor-component-visual-testing.md`.
  - Component Storybook MDX/stories — update in the component's `wiki/` directory per `@dxtmisha/functional:docs-synchronize-on-code-changes.md`.

---

## 2. Inputs and Preconditions

1. **Read project rules and showcase setup first**:
   - Inspect `ai-prompt.md`, `ai-developer.md`, `ai-memory.md`, and any project `ai-resources/` / `ai-prompts/` for local showcase rules, styling rules, or component resolution constraints (e.g., global auto-imports vs explicit imports, or dynamic registries like `ComponentStorage`).
   - Inspect `package.json`, `vite.config.ts`, `src/library.ts`, `src/main.ts`, `src/App.vue`, and existing files in `src/demo/` (or the project's showcase folder) to resolve the component prefix `<Prefix>` (e.g. `D1`, `C3`, `Cms`) and available layout components.
2. **Resolve the showcase card component (project component first)**:
   - Check whether the project or workspace provides its own showcase item component (e.g. `<Prefix>ShowcaseItem` or a workspace showcase package) and read its contract/`ai-resources` guide.
   - **Always use the project's own showcase component when available.**
   - Fall back to `DxtTestShowcaseItem` from `@dxtmisha/test` **only** when the project has no alternative showcase component (and verify `@dxtmisha/test` is declared in `package.json` before importing).
3. **Study the showcased component contract**:
   - Read props, finite variants, slots, and defaults in `ai-types.md` (or the component's `types.ts` / `props.ts`).
   - Check `materials/` and `<component>/materials/` if present.

---

## 3. Showcase Rules

### 3.1. File Naming and Structure

- **Directory and name**: Follow the project's existing showcase directory and naming convention if present; otherwise place each showcase at `src/demo/<Prefix>Demo<Entity>.vue`, where `<Entity>` is the component name without `<Prefix>` (e.g. `D1Badge` -> `D1DemoBadge.vue`, `CmsAuthorizationForm` -> `CmsDemoAuthorizationForm.vue`).
- **`defineOptions`**: Set `defineOptions({ name: '<Prefix>Demo<Entity>' })` matching the file name.
- **SFC blocks**: Include `<script setup lang="ts">`, `<template>`, and `<style lang="scss"></style>`.
- **Never export showcase files**: Keep showcase components internal (`src/demo/` and `src/App.vue` must not be exported from `src/library.ts` or `package.json` `exports`; standard `dxt-library` exports only `classes`, `composables`, `functions`, `global`, `types`, and `components`).

### 3.2. Page and Card Hierarchy

- **Layout skeleton**: Follow the project's existing showcase layout structure. When the active UI library provides constructor-based layout components, compose:
  `<Prefix>Section :label="<ComponentName>"` -> `<Prefix>Block` -> `<Prefix>Grid` -> `<Prefix>GridItem` -> `<ShowcaseCard>`
  (Verify exact component names, import style — explicit vs global — and `GridItem` props in the active library's `ai-types.md` and `@dxtmisha/constructor:ui-page-layout-grids-and-galleries.md`.)
  If the project does not use `Section`/`Block`/`Grid`, use its existing layout wrappers (or `DxtTestPage` / `DxtTestBlock` when using `@dxtmisha/test`).
- **Grid item columns** (when using `Grid` / `GridItem`):
  - If responsive breakpoint props (`sm`, `md`, `lg`) exist on the library's `GridItem` (e.g. `D1GridItem`): **1 card** -> `sm="12" md="12" lg="12"`; **2 cards** -> `sm="12" md="6" lg="6"`; **3 cards** -> `sm="12" md="4" lg="4"`.
  - If only `base` is available: set `base="12"`, `base="6"`, or `base="4"` respectively.
- **Showcase card contract**:
  - When using a **project-specific showcase component**, strictly follow that component's own props, slots, and `ai-resources` guide.
  - When falling back to **`DxtTestShowcaseItem` from `@dxtmisha/test`** (only if no project alternative exists):
    - Import: `import { DxtTestShowcaseItem } from '@dxtmisha/test'`.
    - Pass the showcased component via `:component` (or omit `:component` when demonstrating slot composition via `#default`).
    - Pass component props via `:binds="{ ... }"`.
    - Always set `name="<ComponentName>"` (its code block renders `component: <name>` and `props: { ... }` only when `name` or non-empty `binds` is passed, exposing the exact contract in the screenshot).
    - Use **only** the `default` slot for slot compositions (do not invent `props`, `params`, `code`, `template` props or named `#demo`, `#header`, `#code` slots on `DxtTestShowcaseItem`).

### 3.3. Card Selection (1–3 Distinct Visual Silhouettes)

- **Count**: Strictly **1–3 cards** in a single row per component section (unless project rules specify otherwise).
- **Include only**: Fundamentally distinct visual silhouettes — base/default silhouette, a markedly different appearance or palette, or a key slot composition.
- **Never include cards for obvious props** whose behavior is self-evident from `ai-types.md`: hiding optional labels or icons, changing `placeholder` or text copy, boolean state flags (`disabled`, `selected`, `readonly`, `loading`), minor size/spacing tweaks, or granular `*Attrs` overrides (cover those in interactive demo pages or Storybook instead).
- **Copy and binds**: Keep `label` to a short silhouette title, `description` to one concise line, and `binds` to the minimal props required for that visual state.

### 3.4. Styling

- **Empty by default**: Leave `<style lang="scss"></style>` empty in `<Prefix>Demo<Entity>.vue` and `src/App.vue`.
- **When technically required** (e.g., constraining preview width or framing): attach root BEM class `<prefix>-demo-<entity>` to the section root, follow the active project's styling/token rules (`@dxtmisha/constructor:ui-scss-color-palette-and-opacity.md`, active `<design>/ui-properties`, or `@dxtmisha/styles`), and never alter internal styles of library components.

### 3.5. Registration and Runtime Setup (`src/App.vue` / `src/main.ts`)

- **Imports and placement**: Import every showcase component in `src/App.vue` in alphabetical order and render them alphabetically inside the project's page wrapper (e.g. `<Prefix>Page :label="<package-name>"`, wrapped in `<Prefix>Container` if provided by the active UI library).
- **Runtime prerequisites**: Ensure any required library styles, plugins, registries (e.g. `ComponentStorage`), or translation setups needed for rendering components are initialized in `src/main.ts` or `src/App.vue` so `dxt-screenshot` captures complete rendered UI.
- **Styles**: Keep `<style lang="scss"></style>` empty in `src/App.vue` unless project layout rules require otherwise.

---

## 4. Examples (Illustrative Fallback Using `@dxtmisha/d1` + `DxtTestShowcaseItem`)

> Replace `D1*` layout components, component imports, and `DxtTestShowcaseItem` with the target project's own UI components and showcase card component whenever the project provides them.

### 4.1. Showcase with Two Distinct Silhouettes (`src/demo/D1DemoBadge.vue`)

```vue
<script setup lang="ts">
import { D1Block } from '@dxtmisha/d1/D1Block'
import { D1Grid } from '@dxtmisha/d1/D1Grid'
import { D1GridItem } from '@dxtmisha/d1/D1GridItem'
import { D1Section } from '@dxtmisha/d1/D1Section'
import { DxtTestShowcaseItem } from '@dxtmisha/test'

import { D1Badge } from '../components/Ui/Badge'

defineOptions({
  name: 'D1DemoBadge'
})
</script>

<template>
  <D1Section label="D1Badge">
    <D1Block>
      <D1Grid>
        <D1GridItem sm="12" md="6" lg="6">
          <DxtTestShowcaseItem
            label="Numeric badge"
            description="Default numeric counter silhouette"
            :component="D1Badge"
            :binds="{ label: 12, overlap: 'static' }"
            name="D1Badge"
          />
        </D1GridItem>

        <D1GridItem sm="12" md="6" lg="6">
          <DxtTestShowcaseItem
            label="Outline accent badge"
            description="Outlined status badge with icon and red palette"
            :component="D1Badge"
            :binds="{
              label: 'New',
              icon: 'star',
              outline: true,
              palette: 'red',
              overlap: 'static'
            }"
            name="D1Badge"
          />
        </D1GridItem>
      </D1Grid>
    </D1Block>
  </D1Section>
</template>

<style lang="scss"></style>
```

### 4.2. Slot Composition Card

```vue
<script setup lang="ts">
import { D1Button } from '@dxtmisha/d1/D1Button'
import { DxtTestShowcaseItem } from '@dxtmisha/test'

import { D1Block } from '../components/Ui/Block'
</script>

<template>
  <DxtTestShowcaseItem
    label="Header slot action"
    description="Block header with trailing action button"
    :binds="{ label: 'Section title' }"
    name="D1Block"
  >
    <D1Block label="Section title">
      <template #trailing>
        <D1Button label="Edit" size="sm" outline />
      </template>
      Block body content
    </D1Block>
  </DxtTestShowcaseItem>
</template>
```

### 4.3. Incorrect — Card for an Obvious Prop

```vue
<!-- Incorrect: placeholder text change does not produce a distinct visual silhouette -->
<DxtTestShowcaseItem
  label="Custom placeholder"
  :component="D1Input"
  :binds="{ placeholder: 'Search catalog...' }"
  name="D1Input"
/>
```

### 4.4. Wiring in `src/App.vue`

```vue
<script setup lang="ts">
import { D1Container } from '@dxtmisha/d1/D1Container'
import { D1Page } from '@dxtmisha/d1/D1Page'

import D1DemoAlert from './demo/D1DemoAlert.vue'
import D1DemoBadge from './demo/D1DemoBadge.vue'
</script>

<template>
  <D1Container>
    <D1Page label="@dxtmisha/d1">
      <D1DemoAlert />
      <D1DemoBadge />
    </D1Page>
  </D1Container>
</template>

<style lang="scss"></style>
```

---

## 5. Execution Workflow

1. Confirm applicability under the Scope Guard (`src/App.vue` is an unexported library entry with a screenshot script like `"screenshot": "dxt-screenshot"`, or the developer explicitly requested a showcase).
2. Read the active project's rules and resolve the showcase card component: use the project's own showcase component if available, otherwise fall back to `DxtTestShowcaseItem` (`@dxtmisha/test`).
3. Inspect the showcased component contract (`ai-types.md`, `props.ts`, `materials/`) and select 1–3 fundamentally distinct visual silhouettes.
4. Create or update the component showcase (`src/demo/<Prefix>Demo<Entity>.vue` or the project's showcase path) following Section 3 and the project's rules, removing any cards for obvious props.
5. Register the showcase in `src/App.vue` (and ensure any required runtime setup in `src/main.ts` / `src/App.vue`).
6. Run typecheck (`vue-tsc --noEmit`) and lint checks; execute `npm run screenshot` (`dxt-screenshot`) only when requested by the developer.

---

## 6. Checklist

- [ ] Applicability confirmed (`src/App.vue` is unexported in a component library with `dxt-screenshot`, or developer explicitly requested a showcase).
- [ ] Project-specific rules and showcase conventions checked first (`Project Rules Precedence`).
- [ ] Project-specific showcase component checked first; `DxtTestShowcaseItem` used only when no alternative exists.
- [ ] Showcase file created (`src/demo/<Prefix>Demo<Entity>.vue` or project path) with matching `defineOptions({ name })`.
- [ ] Layout hierarchy and grid columns match the active UI library's `ai-types.md` contract.
- [ ] Strictly 1–3 cards in one row representing distinct visual silhouettes (no cards for obvious props).
- [ ] Parameters and slots match the chosen showcase card's contract (for `DxtTestShowcaseItem`: `binds`, `name`, and `default` slot only).
- [ ] `<style lang="scss"></style>` is empty or strictly follows project styling/token rules with root class `<prefix>-demo-<entity>`.
- [ ] Registered in `src/App.vue` in alphabetical order; not exported in `src/library.ts` or `package.json` `exports`.
