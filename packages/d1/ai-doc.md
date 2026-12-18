### Architecture & Usage Rules (`@dxtmisha/d1`)

Ready-to-use Vue 3 design-system library providing final UI components, design tokens, and utility classes.

> **Final Component Library**: `@dxtmisha/d1` provides the **final, ready-to-use UI components** for applications — always use its `D1*` components directly instead of importing base constructors (`@dxtmisha/constructor`) or writing custom HTML/CSS equivalents. Its tokens, utility classes, and rules take precedence over lower-level base packages.

---

#### 1. Core Usage Rules

- **Use Final `D1*` Components**: Import from `@dxtmisha/d1` (or `@dxtmisha/d1/D1<Name>`) across pages, forms, lists, tables, and overlays.
- **Zero Reinvention**: Never recreate buttons, inputs, modals, tables, skeletons, or grids from raw HTML/CSS when a `D1*` component exists.
- **Catalog & Contracts**: Check `ai-resources/d1-vue-ui-component-catalog-and-usage.md` for available components and `ai-types.md` for exact props, slots, and events.
