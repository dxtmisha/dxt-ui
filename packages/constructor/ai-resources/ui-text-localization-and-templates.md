---
name: ui-text-localization-and-templates
description: UI text localization with `TextInclude`, `TextIncludeInstance`, `TextIndex`, and `applyTemplate` placeholders. Use when customizing or translating default component texts, aria-label strings, placeholders and messages, registering global text entries, or formatting text with placeholders.
---

# `TextInclude`, Text Registries & Templates Guide

This guide defines how component-level texts, global `TextInclude` overrides, and bracketed templates work across `@dxtmisha/constructor` and consuming UI libraries.

For related topics, see:
- `@dxtmisha/constructor:constructor-architecture-and-scaffolding.md` — `DesignLogicAbstract` orchestrators and constructor standards
- `@dxtmisha/constructor:constructor-vite-vue-ssr-design-system-setup.md` — configuring `dxtFunctionalPlugin` and SSR `ServerStorage`
- `@dxtmisha/constructor:ui-overlays-menus-and-list-architecture.md` — `MenuLanguage` and `MenuCountry` locale selection controls
- `@dxtmisha/constructor:ui-forms-inputs-validation-and-masks.md` — localized validation overrides (`validationCode`, `textEntriesMatch`, `textInvalidPhone`) and `FieldCounter`

---

## Constructors in This Group

All of them are ready components — this group has no subcomponents.

| Constructor | Purpose |
| :--- | :--- |
| `TextLabel` | Standalone label text |
| `TextDescription` | Standalone description text |

Texts inside other components come from shared include classes — `@dxtmisha/constructor:constructor-text-mechanics.md`.

---

## 1. Resolving `text*` Props on Active UI Library Components

When passing `text*` props or locale controls (`MenuLanguage`, `MenuCountry`) to UI components:

1. **Inspect the active project**: check `package.json`, `vite.config.ts`, or `src/library/design.ts` to identify the active UI library package and prefix.
2. **Resolve exact exports**: inspect the UI library's `ai-types.md`, `ai-description.md`, `src/library/design.ts` (`componentsList`), `src/library/types.ts`, `dist/web-types.json`, or `package.json` `exports` to obtain `<Prefix><Constructor>` names (`<Prefix>MenuLanguage`, `<Prefix>MenuCountry`, etc.).
3. **Never hardcode another design system's prefix**: use the library's Vite auto-import tags or import `<Prefix><Constructor>` from the active UI package.

---

## 2. Constructor-Level Texts (`TextInclude` & `TextIncludeInstance`)

Component constructors in `@dxtmisha/constructor` **must use `TextInclude`** (`this.i('text')`) for built-in labels and ARIA strings — never `useTranslate*` and never hardcoded non-overrideable strings.

### Why `TextInclude` + `ServerStorage`

- `TextInclude.getObject()` fetches or initializes `TextIncludeInstance` through `ServerStorage.get('__ui:text-include-instance__', ...)` so global text overrides stay **isolated per SSR request** and can also hold reactive values (`shallowRef<TextList>`).
- **Resolution priority** (`TextInclude.get(name)` via protected `getText()`):
  1. **Local prop override**: any non-empty `text*` prop on the component (`textClose`, `textCancel`, `textNotFound`, `textOk`, etc.; may be `string` or `() => string`; falsy/empty values fall back to global text).
  2. **Global dictionary fallback**: `TextInclude.initText(texts)` merges partial overrides into `TextIncludeInstance.list` for all constructors.

### Built-in Keys

- The prop name is `text` + the key (`close` → `textClose`).
- The full list with the English defaults is `list` in `src/classes/TextIncludeInstance.ts`; a component's own `text*` props are in `ai-types.md`.
- Texts with placeholders keep the placeholder when you override them: `characterRemaining` (`'Remaining [count]'`, also `[left]`), `galleryCounter` (`'[index] / [count]'`), `info` (`'[item] of [count]'`), `moreEvents` (`'+[count] more'`), `rating` (`'Rating [value] out of [max]'`), `slide` (`'Slide [index]'`), `symbol` (`'Symbol [index]'`), `widgetPosition` (`[column]`, `[row]`, `[width]`, `[height]`).
- `characterWords` holds the word forms separated by `|` (`'character|characters'`).

### Wiring `TextInclude` into a Constructor

1. Add the required `Text*PropsInclude` (from `src/types/textTypes.ts`) to `<Name>PropsBasic` in `props.ts`.
2. Register `text: typeof TextInclude` in `<Name>Constructors` and `constructorItems` in `<Name>.ts`:
   ```typescript
   text: {
     item: TextInclude,
     parameters: () => [this.props]
   }
   ```
3. Read resolved strings via `this.i('text').close`, `this.i('text').notFound`, etc.

---

## 3. Placeholders & Templates (`applyTemplate` & `[key]` Syntax)

Dynamic text placeholders across `TextInclude`, `Translate`, and components use **square brackets** `[key]` (also compatible with `{key}` in `applyTemplate`):

- Built-in constructor templates include:
  - `'Remaining [count]'` (`characterRemaining` in `FieldCounter`; `[count]` is the number with the word form from `characterWords` chosen by `TextInclude.getPlural()`, `[left]` is the number alone)
  - `'[item] of [count]'` (`info`)
  - `'Slide [index]'` (`slide`)
  - `'Symbol [index]'` (`symbol`)
- **`applyTemplate(text, replacement)`** (`@dxtmisha/functional` / `@dxtmisha/functional-basic`):
  - Object map `{ left: 5 }` replaces `[left]` / `{left}`.
  - Block tags `[tag]inner[/tag]` (or `{tag}inner{/tag}`) resolve `replacement[tag]` substituting `[content]` / `{content}` with `inner`.
  - Array `['A', 'B']` replaces positional macros `%d`, `%e`, ... (`%d` = index `0`).
- Some specialized component templates use compact tokens directly (for example `FieldCounter.props.template` replaces `[c]` and `[m]` for current and max length).
