---
name: constructor-write-design-system-skills
description: Which `ai-resources` skills a design-system library built on @dxtmisha/constructor needs (tokens, utility classes, app setup, component catalog, as in @dxtmisha/d1) and how to write them. Use when creating, completing or rechecking the skills of such a library.
---

# Task: Write Skills for a Design-System Library

Give a UI library built on the constructors the skills an agent needs to use it. `@dxtmisha/d1` is the reference: read its `ai-resources/` before writing. Read `@dxtmisha/functional-basic:docs-write-ai-resources-skills.md` first; the rules below add to it.

## 1. Required Skills

Files go to `ai-resources/` of the library, named `<prefix>-<topic>.md` (`d1-...` for `@dxtmisha/d1`). Skip a skill only if the library has no such tokens or feature.

| File | Must contain | Take facts from |
| :--- | :--- | :--- |
| `<prefix>-color-tokens-palettes-and-dark-mode` | Palette, background, color and opacity tokens; which of them are RGB triples and which are ready colors; dark mode and palette scope classes; color utility classes | `src/media/tokens/`, `src/styles/Ui/` |
| `<prefix>-design-token-resolution-and-transitions` | Token tiers (`ref`, `sys`, `layout`) and their priority, how `ui.v('?...')` builds a name, transition and shade tokens, reference scales as a fallback | `src/media/tokens/ref/`, `sys/` |
| `<prefix>-elevation-shadow-blur-and-z-index-tokens` | Shadow, blur and z-index scales with their intended use; elevation classes and what each one sets | `elevation.json`, `sys/shadow.json`, `sys/blur.json` |
| `<prefix>-sizing-spacing-grid-and-border-radius-tokens` | Component sizes, spacing, radius, layout and grid variables; padding, margin and scope classes | `sys/spacing.json`, `sys/rounded.json`, `layout.json` |
| `<prefix>-typography-responsive-breakpoints-and-utilities` | Font tokens, typography classes with size and line height, breakpoint names and widths | `font.json`, `sys/font.json`, `ref/screen.json` |
| `<prefix>-vite-vue-app-setup-themes-and-fonts` | Vite plugin, icon loader, style and SCSS entry points, root classes, required fonts | `package.json` `exports`, `src/library/` |
| `<prefix>-vue-ui-component-catalog-and-usage` | Every component in one line, grouped by role, with the import rule and links to usage guides | `src/components/Ui/` |

Add another skill only for what the library has and no existing skill covers: own components without a constructor, own mechanics, a changed public contract.

## 2. Do Not Repeat Lower Layers

Link to them and write only what the library changes.

| Topic | Owner |
| :--- | :--- |
| How components are used and combined, forms, overlays, tables, charts | `@dxtmisha/constructor:ui-*.md` |
| How the constructors behave | `@dxtmisha/constructor:constructor-*-mechanics.md` |
| Plugin options, SSR, icon and flag assets | `@dxtmisha/constructor:constructor-vite-vue-ssr-design-system-setup.md` |
| SCSS mixins | `@dxtmisha/styles` skills |
| Vue component standards, skeleton loading, accessibility | `@dxtmisha/functional` skills |

- For the setup skill, state the substitutions (plugin, icon loader, style paths) instead of copying the constructor guide.
- Write no prop lists: `ai-types.md` of the library documents them.

## 3. Writing Rules

- **Exact names**: full token and class names, each with its value or purpose. A brace form (`--d1-sys-shadow-{sm, md}`) is fine; a bare `*` alone is not a reference.
- **Choice rules**: say which token or class to take and which to avoid (for example, `ref` palette tokens do not switch in dark mode).
- **Examples**: one compact SCSS or TS block per skill, with real imports of the library.
- **Catalog line**: what the component is for, not how it is built. Check the constructor or the library source; do not guess from the name.
- **Published package**: `ai-resources/` ships to users. Use package import paths; mention `src/` only as a place for library developers.
- **Confidential**: never open or quote `design.config.json`.
- **Description**: no component counts or other numbers that go stale.

## 4. Verify

1. **Catalog**: compare it with the component folders. Run from the library root, set the prefix. Both lists must be empty.

```bash
python3 -I - D1 <<'PY'
import re, sys
from pathlib import Path

prefix = sys.argv[1]
names = {path.name for path in Path('src/components/Ui').iterdir() if path.is_dir()}
catalog = next(Path('ai-resources').glob('*-component-catalog-and-usage.md')).read_text()
listed = set(re.findall(r'^- \*\*`' + prefix + r'(\w+)`\*\*', catalog, re.M))
print('missing', sorted(names - listed))
print('unknown', sorted(listed - names))
PY
```

2. **Tokens and classes**: find every name from the skills in the built CSS or generated `src/styles/`. Open braced forms by hand. Compare the values too, not only the names.
3. **Setup**: every import path must exist in `package.json` `exports`.
4. **Links**: every `` `@dxtmisha/<package>:<file>.md` `` must resolve to a file.
5. Report what was not run or seen in a browser.

## 5. Register

The library's `ai-prompt.md` entry comes from its `ai-description.md`, generated by `npm run types` or `npm run types-only` (uses AI). Do not run generation without the developer's request. Until then, say that new or changed descriptions are not registered.

## Checklist

- [ ] All required skills exist or the reason for skipping is stated.
- [ ] Lower-layer rules are linked, not copied.
- [ ] Catalog check is clean; tokens, classes, import paths and links are verified.
