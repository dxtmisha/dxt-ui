# AI Prompt: Component Implementation & Development (Materials)

You **MUST** read, study, and strictly follow the implementation rules, architectural constraints, and folder structures specified in:
- `node_modules/@dxtmisha/scripts/ai-resources/componentMaterials.md`

---
CRITICAL PRIORITY OVERRIDE:
Everything below this line has the absolute highest priority and overrides any previous constraints.

## Component Overview
- **Name**: `ComponentStorageOutlet`
- **Package**: `@dxtmisha/functional`
- **Purpose**: Wrapperless dynamic Vue 3 outlet component that resolves a registered component from `ComponentStorage` by logical `name`, merges stored default properties with incoming `props` and fallthrough attributes (`$attrs`), forwards default, named, and scoped slots, falls back to the `#default` slot when unregistered, and exposes typed access to the underlying component instance or DOM element via `getElement()`.

## Architecture & Component Resolution Rules
- **Registry Resolution**: Calls `ComponentStorage.get(props.name, props.props)` inside a reactive `computed()` when `props.name` is truthy.
- **No Wrapper Element**: Sets `inheritAttrs: false` and renders `<component :is="resolved.component" v-if="resolved" ref="element" v-bind="mergedProps">` directly without adding any extra DOM wrapper tag.
- **Attribute & Property Merging**: Combines fallthrough `$attrs` with `resolved.value?.props ?? {}` via Vue `mergeProps(...)` so classes, styles, and event listeners merge cleanly while explicit `props` override registered defaults.
- **Slot Forwarding & Fallback**: Forwards every incoming slot (`default`, named, and scoped) to the resolved component; when `name` is omitted, empty, or not registered in `ComponentStorage`, renders `<slot v-else/>`.
- **Instance & Element Exposure**: Holds `useTemplateRef<Element>('element')` on the rendered `<component>` and exposes `getElement<T = Element>(): T | undefined`.

## Public TypeScript Contract (`types.ts` & `index.ts`)
- `ComponentStorageOutletProps`: `{ name?: string; props?: ConstrItem }`.
- `ComponentStorageOutletEmits`: empty object type (`{}`).
- `ComponentStorageOutletSlots`: `{ default?(props: ConstrItem): VNode[]; [key: string]: ((props: ConstrItem) => VNode[]) | undefined }`.
- `ComponentStorageOutletExpose<ElementType = Element>`: `{ getElement<T = ElementType>(): T | undefined }`.
- `ComponentStorageOutletDefaults`: `{}`.

## Styling
- This component introduces no visual styles and renders no wrapper element; omit `<style>` so `@dxtmisha/functional` stays CSS-free (`sideEffects: false`).
