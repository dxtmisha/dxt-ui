---
name: constructor-component-properties-json-and-design-tokens
description: Authoring properties.json for abstract constructors and inheriting UI components (`main` with `{d.<name>}`, key prefixes, `link|*`, `mixin|*`, `_type`/`_default`/`_prop` flags, calc() tokens). Use whenever creating or editing a component properties.json or regenerating code via `npm run ui` / `npm run constructor`.
---

# Authoring Component `properties.json` (`@dxtmisha/constructor` & UI Libraries)

Specification for structuring `properties.json` in abstract constructors and any UI library component inheriting a constructor.

> **Per-component setup:** hooks and variables of every constructor are listed by group in `constructor-<group>-properties.md` (`actions`, `calendar`, `charts`, `chat`, `data-tables`, `forms`, `maps`, `motion`, `overlays`, `page-layout`, `scroll`, `tabs-navigation`, `text`).

> **Two Layers:** A constructor `properties.json` defines the **design-agnostic structural contract** (variables, BEM subclasses, abstract states, media groups). A UI library component `properties.json` includes `"main": "{d.<component>}"` to inherit that contract and apply **design tokens, themes, visual variants, and defaults**.

---

## 1. Constructor vs Inheriting Component (`properties.json`)

| Concern | Abstract Constructor (`src/constructors/<Name>/properties.json`) | UI Library Component (`src/components/Ui/<Name>/properties.json`) |
| :--- | :--- | :--- |
| **Root Inheritance** | None (abstract base) | **Must include `"main": "{d.<component>}"`** (typically first; `mixin\|*` helpers may precede it; `PropertiesToLink` splices `{d.<component>}` in place) |
| **Design Tokens** | **Forbidden.** Never hardcode colors, palettes, fonts, shadows, or concrete design spacings (`{d.sys.transitionDuration.*}` / `{d.sys.transitionFunction.*}` are allowed) | **Required.** Use `{sys.*}`, `{ref.*}`, `{font.*}`, `{layout.*}`, `{outline.*}`, `{sys.opacity.*}` per `@dxtmisha/constructor:ui-scss-color-palette-and-opacity.md` |
| **CSS Variables** | Declare abstract hooks via `"_type": "var"` (e.g. `"padding": { "_type": "var" }`) consumed by `ui.v('??...')` in `style.scss` (UI component must assign a value or `PropertiesToNone` drops it with `[None]`) | Assign token values to inherited constructor vars or custom vars (e.g. `"linkGap": "{sys.spacing.x}"` -> `--<design>-<componentCamelCase>-linkGap`) |
| **Subclasses (`#`)** | Declare structural DOM hooks (`"#label": {}`, `"#icon": {}`, `"#description": {}`) | Extend those `#` hooks with typography (`link\|font`), spacing, colors, and nested pseudo-selectors |
| **States & Variants** | Core behavioral/layout modifiers (`"selected": { "_type": "state" }`, `"~divider"`, `"~adaptive"`, `"~textAlign"`) | Visual schemes (`"~primary"`, `"~secondary"`), `"~size"`, `"~padding"`, `"@@palette": "{palette}"`, `"_default"`, `"_category"` |
| **Regenerate Command** | `npm run constructor` (or `-- --name <component>`; updates `props.ts`, `types.ts`, `<Name>Design.tsx` class mappings, `package.json`, `src/library/*`) | `npm run ui -- --name <component>` (updates `styleToken.scss`, `props.ts` with `PropsToken`/`propsValues`/`defaults`, `.vue` `classesToken`/`stylesToken`, exports/styles) |

---

## 2. Key Prefixes, Auto-Detection & `|` Syntax

When `_type` is omitted, the compiler resolves keys via prefix symbols (`SYMBOLS`), `[type]|[name]` pipe syntax, or `PropertiesToVariable` auto-detection:

| Key Syntax | `_type` | Purpose | Example |
| :--- | :--- | :--- | :--- |
| `#name` | `subclass` | BEM element hook (`&__name`) | `"#label": {}`, `"#description": { ... }` |
| `~name` | `state` | Component modifier (`&--name`) and Vue prop | `"~divider": { "_default": true }`, `"~action": { ..., "_prop": false }` |
| `:hover` / `hover` | `selector` | Pseudo-class or interaction state (`hover`, `focus`, `active`, `disabled`, `focus-visible`, `read-only`) | `"hover": { "#label": { ... } }` |
| `::after` / `after` | `virtual` | Pseudo-element (`after`, `before`, `placeholder`, `marker`, `selection`, etc.; auto-adds `content: ' ';` for `before`/`after`) | `"after": { "inset": "0" }` |
| `$name` / `"_type": "var"` | `var` | Custom CSS variable (`--<design>-<componentCamelCase>-<nameCamelCase>`) | `"padding": { "_type": "var" }`, `"$gap": "{sys.spacing.xs}"` |
| `& ...` | `scss` | Raw nested SCSS selector inside the component | `"& > .??__icon": { ... }`, `"&:first-child": { ... }` |
| `&& ...` | `root` | Root-level `@at-root` wrapper with trailing `&` (`@at-root <selector> &` for ancestor/context selectors) | `"&&.is-dark": { ... }` -> `@at-root .is-dark &` |
| `@name` / `link\|name` | `link` | Deep-splices target node's children (`value`) in place (node flags like `_default` are not copied) | `"link\|font": "{font.titleLarge}"`, `"link\|padding": "{?cell.padding}"` |
| `@@name` | `link-class` | Class-level modifier link (most commonly palette variants; `-palette` also emits base `<design>-palette`) | `"@@palette": "{palette}"` |
| `--name` / `"_type": "none"` | `none` | Excludes a branch from all generated SCSS and TS output | `"--draft": { ... }` |
| `media\|*`, `media-max\|*`, `container\|*`, `container-max\|*` | `media`, `media-max`, `container`, `container-max` | Responsive `@media` or `@container` queries | `"media-max\|md": { ... }`, `"container\|sm": { ... }` |
| `group\|name` + `_type` (or `<type>-group\|name`) | `media-group`, `media-max-group`, `container-group`, `container-max-group` | Expands a branch across all registered breakpoints (`iconSm`, `iconMd`, ...) onto the parent object | `"group\|icon": { "link\|adaptive-icon": "{??adaptive.iconAlways}", "_type": "media-group" }` |

### Auto-Detection Rules (`PropertiesToVariable`)

- **Scalar value + known CSS/style key** (`gap`, `padding`, `color`, `palette-color`, `backdrop-filter`, `background-color`, etc.) -> compiles to a CSS declaration or `@dxtmisha/styles` mixin.
- **Scalar value + unknown custom key** (e.g. `"linkGap": "{sys.spacing.x}"`) -> automatically becomes a component CSS variable (`--<design>-<componentCamelCase>-linkGap: var(--<design>-sys-spacing-x)`). Nested `var` ancestors are included in the variable name; `subclass` and `state` ancestors are omitted.
- **Subclasses always require `#` or `"_type": "subclass"`**: because `PropertiesStandard` attaches metadata (`__i`) to every entry, an unprefixed empty object `{}` does **not** become a `subclass` — it falls through selector/virtual/property checks to `state` (which is why `"none": {}` / `"auto": {}` work inside enum modifiers).
- **Known CSS selector or pseudo-element on an object** -> automatically typed as `selector` (matches `cssSelector`: `focus`, `hover`, `active`, `disabled`, `focus-visible`, `read-only`, `first-child`, etc. — note `readonly` without hyphen is not in `cssSelector`) or `virtual` (`cssVirtual`: `after`, `before`, `placeholder`, etc.) even without `:` / `::`. Selectors in `UI_PROPERTY_FOR_PROPS` (`disabled`, `focus`, `readonly`, `read-only`) still expose Vue props unless `_prop: false`. (`hover`, `focus`, `active`, `disabled`, `readonly` emit `@include ui.<name>` in SCSS.)
- **Known CSS property with a non-empty nested object** -> treated as a multi-value property map (`PropertiesToMulti`); always prefix state modifiers named after CSS properties with `~` (e.g. `~padding`, `~width`), and prefix enum options with `~` (e.g. `~left`, `~none`, `~default`) whenever an option name collides with CSS properties or selectors.
- **Other nested object** -> treated as a `state` modifier.

---

## 3. Token References, Placeholders & Expressions

- **Design Tokens (`{...}`):** `{sys.palette.primary}`, `{sys.opacity.surface.high}`, `{sys.spacing.xs}`, `{ref.spacing.2px}`, `{sys.blur.md}`, `{layout.paddingX}`, `{font.bodyMedium}`.
- **Shortcut Placeholders (`?`, `??`):**
  - `?` -> `<design>.` in token values (or `<design>-` in selector/var-name contexts). Note that dot-separated segments inside `{...}` variable paths are normalized with `toCamelCase` by `PropertiesItems.getKeys()`, so `"{?cell.padding}"` -> `<design>.cell.padding`, while `"{?icon-_width}"` compiles to **`var(--<design>-iconWidth)`** (not `var(--<design>-icon-width)`).
  - `??` -> `<design>.<component>.` (or `<design>-<component>` before space, `_`, or `-`, e.g. `".??__icon"` -> `".<design>-<component>__icon"`, `"&.??--warning"` -> `"&.<design>-<component>--warning"`). Always use `??` inside constructors so paths stay design-agnostic (`"{??height}"`, `"{??adaptive.iconAlways}"`).
- **Math Expressions (`calc()`):** Any expression containing `+`, `*`, `/`, or standalone `-` (not adjacent to identifier/hyphen characters like `--sys-height`) without `calc` and without `_fullValue: true` is automatically wrapped in `calc(...)` (e.g. `"{sys.opacity.surface.high} + {sys.opacity.hover}"`, `"var(--sys-height) * {sys.spacing.adaptive.md}"`). Write `calc(...)` explicitly when parentheses are needed (`"calc((var(--sys-height) - {?icon-_width}) / 2)"`). Properties matching `aspect` (e.g. `aspect-ratio: "1/1"`) automatically receive `_fullValue: true` so ratios are not wrapped in `calc()`.
- **Exact Names vs Disabling `calc()` (`=` / `_fullName` / `_fullValue`):**
  - **Prefix a KEY with `=`** (or set `"_fullName": true`): preserves the exact name without parent component prefixing or camelCase conversion (e.g. `"=sys-type-body": "'--MENU--'"` -> `--sys-type-body: '--MENU--'`, `"=?icon-factor": "1.2"` -> `--<design>-icon-factor: 1.2`); its value still resolves `{...}` tokens normally.
  - **Prefix a VALUE with `=`** or set `"_fullValue": true`: disables automatic `calc(...)` wrapping (and strips `{}` around nested `{...{...}}` sub-references in `PropertiesToSub`). Token references `{...}` and `?`/`??` placeholders are **still resolved** (there is no unit conversion step in the compiler).

---

## 4. Generating Props & Controlling Inheritance (`_*` Flags)

Service metadata flags (prefixed with `_`) control TypeScript interface generation (`props.ts`), defaults, and SCSS output:

- **`_default`**:
  - On a boolean modifier (`"~paddingByIndent": { ..., "_default": true }`, `"~divider": { "_default": true }`): `_default: true` emits `true` into `defaults` in `props.ts`. Setting `_default: false` does **not** emit `false` into `defaults` (only truthy defaults are emitted); use `_default: false` only to clear an inherited `_default: true`.
  - On an enum modifier (`"~padding": { "sm": {...}, "md": {...}, "~none": {}, "_default": "md" }`): `propsValues` and the union type (`'sm' | 'md' | 'none'`) in `PropsToken` are generated for any modifier with nested state options even without `_default`, while `_default: "md"` emits the default value into `defaults` in `props.ts`. Add `"none": {}` / `"~none": {}` when an enum modifier needs a no-op/reset option.
- **`_prop`: `false` (or `string` / `true`)**: `_prop: false` keeps the modifier class in SCSS (e.g. `"~action": { ..., "_prop": false }` -> `.<design>-bars--action`) for internal or parent-component styling **without** exposing it as a public prop in `props.ts`. Set a `string` to rename the generated prop, or `true` to expose a non-state node as a prop.
- Set **`"_class": false`** on a modifier when the constructor computes its effective class at runtime. This skips the Vue `classesToken` binding and preserves the prop type, `propsValues`, default and SCSS. For example, MotionAxis uses `"~axis": { "_class": false, "x": {}, "y": {}, "z": {}, "_default": "x" }` so navigation can override the initial axis.
- **`_category`**: Groups mutually exclusive variants (such as `"style"`, `"shape"`, `"appearance"`, e.g. `"~primary"`, `"~secondary"`, `"~outline"`, `"~text"`). For the variant in that category marked with `"_default": true`, `DesignReplace` automatically emits negated guards (`!props.secondary && !props.outline && ...`) in `classesToken`. Also used for property sorting (`PropertiesToSort`), not Storybook categorization (which is defined in `packages/wiki`).
- **`_type`**: Explicitly assigns node type (`"var"`, `"state"`, `"subclass"`, `"media-group"`, `"container-group"`, `"none"`, etc.) when prefixes are omitted, when declaring abstract constructor hooks (`"padding": { "_type": "var" }`), or when scoping nested variables under a parent key (`"focusWithin": { "_type": "var", ... }`).
- **`_important`: `true`**: Appends `!important` to the generated CSS rule or variable in `PropertiesToVar` / `PropertiesToProperty` (avoid on properties that expand into `@dxtmisha/styles` mixins if `!important` inside the mixin argument could interfere with CSS expressions).
- **Other flags**: `_fullName` (preserve exact name without component prefix/camelCase), `_fullValue` (disable `calc()` auto-wrapping), `_rename` (override emitted name for properties/selectors/subclasses/states/props; not used by `var` names), `_replace` (pattern `string` or `{ pattern, replace, flags }`), `_style` (add `string | 'custom'` prop bound via `--<design>-<comp>-sys-<name>`), `_var` (emit both `--<design>-<comp>-<name>` CSS var and CSS property), `_remove` (delete inherited node), `_state`, `_subclass`, `_theme`, `_modification`, `_drag`, `_dragSetting`, `_settingClone`.

---

## 5. Reference Examples

### Abstract Constructor (`Button`-style contract)

```json
{
  "padding": { "_type": "var" },
  "#label": {},
  "#icon": {},
  "#loading": {
    "color-opacity": { "_type": "var" }
  },
  "hover": {
    "transition-duration": "{d.sys.transitionDuration.sm}"
  },
  "selected": { "_type": "state" },
  "~adaptive": {
    "~iconAlways": {
      "justify-content": "flex-start",
      "& > .??__icon": {
        "padding": {
          "value": "calc((var(--sys-height) - {?icon-_width}) / 2)",
          "_important": true
        }
      }
    },
    "group|icon": {
      "link|adaptive-icon": "{??adaptive.iconAlways}",
      "_type": "media-group"
    }
  },
  "~textAlign": {
    "left": { "justify-content": "flex-start", "text-align": "left" },
    "center": {},
    "right": { "justify-content": "flex-end", "text-align": "right" }
  }
}
```

> Note: `{?icon-_width}` resolves via segment `toCamelCase` to `var(--<design>-iconWidth)`.

### Inheriting UI Library Component (`Bars` pattern)

```json
{
  "main": "{d.bars}",
  "gap": "{sys.spacing.xs}",
  "background-color": "{sys.palette.surface}",
  "background-opacity": "{sys.opacity.primary.high}",
  "backdrop-filter": "{sys.blur.md}",
  "#label": {
    "padding-top": "{ref.spacing.2px}",
    "link|font": "{font.titleLarge}"
  },
  "#description": {
    "link|font": "{font.bodyMedium}",
    "color-opacity": "{sys.opacity.surface.medium}",
    "&:first-child": {
      "padding-top": "{ref.spacing.6px}"
    }
  },
  "~action": {
    "color": "{sys.palette.inverseOnSurface}",
    "color-opacity": "{sys.opacity.primary.high}",
    "background-color": "{sys.palette.inverseSurface}",
    "#description": {
      "color-opacity": "{sys.opacity.primary.medium}"
    },
    "_prop": false
  },
  "~padding": {
    "link|padding": "{?cell.padding}"
  },
  "~paddingByIndent": {
    "paddingX": "{layout.paddingX}",
    "paddingY": "{layout.paddingY}",
    "_default": true
  }
}
```

> Note: `"link|padding": "{?cell.padding}"` splices `cell.padding`'s child options without copying `cell.padding`'s `_default`.

---

## 6. Rules & Prohibitions

1. **Always inherit via `"main"` in UI library components**: never copy constructor `properties.json` keys manually; include `"main": "{d.<component>}"` (typically first; only `mixin|*` helpers may precede it).
2. **External control & visual config only**: declare only customizable CSS vars, `#subclass` hooks, `~modifiers`, and visual tokens in `properties.json`. Never add internal calculated TS state flags (like `isEven`, internal DOM flags) to `properties.json`.
3. **Use generated TS/BEM bindings for `~modifiers` unless `"_class": false` delegates the class to the constructor**:
   - In UI libraries, `npm run ui` / `npm run ui -- --name <component>` automatically generates `PropsToken`, `propsValues`, `defaults`, `styleToken.scss`, and `.vue` class/style bindings inside the `// :* [!]` markers.
   - In `@dxtmisha/constructor`, `npm run constructor` automatically generates `PropsToken` and `defaults<Name>` in `props.ts`, `<Name>Classes` in `types.ts`, and `initClasses` mappings in `<Name>Design.tsx` inside the `// :* [!]` markers.
4. **Follow color & opacity rules**: always use `@dxtmisha/constructor:ui-scss-color-palette-and-opacity.md` tokens (`{sys.palette.*}`, `{sys.opacity.*}`, `palette-*`, `*-opacity`, `"@@palette": "{palette}"`) instead of raw HEX/RGB values.
5. **Re-run the generator after editing**: run `npm run constructor` (or `npm run constructor -- --name <component>`) when editing constructor `properties.json`, or `npm run ui -- --name <component>` when editing a UI library component's `properties.json`.
6. **Do not override embedded child component styles in parent `properties.json`**: never style an embedded child component's internal colors, alignment, or interactive states (e.g., `[aria-pressed='true']` on a child `Button`) from a parent's `#subclass` rules when it can be expressed through the child's props or `compMod`. If the child lacks that reusable prop or state, add or fix it in the child's own `properties.json` instead.
