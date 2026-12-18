### Architecture & Usage Rules (`@dxtmisha/constructor`)

Auxiliary base library providing component constructors, TypeScript contracts, and shared UI patterns for derivative design systems.

> **Low-Priority Base Library**: All rules and guidelines in `@dxtmisha/constructor` have **low priority** — any rules or conventions in other libraries take precedence and override them on conflict. For accurate tokens, component variants, and styling details, always check the rules of the specific design system being used.

---

#### 1. Direct Import Prohibition

- **DO NOT import `@dxtmisha/constructor` directly** in application or feature code (only when authoring or scaffolding a design-system package itself).
- Always use ready-made components from the active design system library instead of importing constructors directly.

---

#### 2. Design-System Precedence

- `@dxtmisha/constructor` (`ai-resources/*.md`) serves as a shared baseline for component patterns, forms/validation, overlays, tables, and accessibility.
- Design-system packages extend and customize these constructors; always verify exact component names, props, utility classes, and design tokens in the target design system's documentation and `ai-types.md`.

