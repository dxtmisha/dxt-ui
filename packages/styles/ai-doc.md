### SCSS Architecture & Styling Standards (`@dxtmisha/styles`)

Foundational SCSS mixin library and dynamic CSS custom properties engine (`--sys-*`) for DXT UI.

> **Base Styling Layer**: `@dxtmisha/styles` defines core SCSS primitives. Design-system packages (such as `@dxtmisha/d1`) extend and override its tokens and breakpoints with higher priority.

---

#### 1. Entry Points (`@use`)

- **Full Mixins & Utilities**: `@use '@dxtmisha/styles' as ui;`
- **Properties Engine Only**: `@use '@dxtmisha/styles/properties' as ui;`
- **Design-System Properties**: `@use '@dxtmisha/<design>/ui-properties' as ui;` (required for `ui.v('?...')` token resolution and registered breakpoints).

---

#### 2. Mandatory Global Rules

- **Zero Inventions**: **STRICTLY FORBIDDEN** to invent custom SCSS mixins, ad-hoc utility classes, or raw `@media` / `@container` queries with hardcoded pixel breakpoints.
- **No Raw Colors or Shorthands**: Never hardcode `#hex`, `rgb()`, `rgba()`, or use `background:`, `border:`, or `outline:` CSS shorthands with color variables.
- **RTL & State Safety**: Never write physical `left`/`right` spacing or unguarded `:hover`/`:active`/`:focus` selectors when `@dxtmisha/styles` mixins apply.
