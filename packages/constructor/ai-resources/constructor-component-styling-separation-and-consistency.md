---
name: constructor-component-styling-separation-and-consistency
description: Layer separation and styling consistency across constructor style.scss and design-system properties.json / styleToken.scss (hooks, focus-visible, palettes, states, audit). Use when authoring, refactoring, or auditing component styles. For JSON syntax use @dxtmisha/constructor:constructor-component-properties-json-and-design-tokens.md.
---

# Component Styling Separation & Consistency Guide

Unified styling rules preventing architectural drift between design-agnostic constructors (`src/constructors/<Name>/style.scss`, `properties.json`) and any derivative design system (`src/components/Ui/<Name>/properties.json`, `styleToken.scss`), regardless of the design system's token naming or scale.

Related skills (do not duplicate their rules here):
- `@dxtmisha/constructor:constructor-component-properties-json-and-design-tokens.md` — `properties.json` syntax, prefixes (`#`, `~`, `link|*`), flags (`_type`, `_default`, `_class`, `_category`), and `calc()` compilation.
- `@dxtmisha/constructor:ui-scss-color-palette-and-opacity.md` — color/palette/opacity SCSS mixins (`palette*`, `*Opacity`) and JSON key catalog.
- `@dxtmisha/styles:scss-interactive-state-and-accessible-selector-mixins.md` and `@dxtmisha/styles:scss-responsive-media-container-and-accessibility-mixins.md` — interactive state and forced-colors SCSS mixins.

---

## 1. Layer Separation: Constructor vs Design System

Keep structural mechanics in the constructor and visual appearance in the design system. Never leak visual styling into constructors or layout/positioning mechanics into design-system `properties.json`.

| Layer | Must Own | Must NOT Contain |
| :--- | :--- | :--- |
| **Constructor `style.scss`** | Layout (`display`, `flex`/`grid`, `align-items`, `flex-shrink`, `order`), positioning (`position`, `inset`, `overflow: hidden`), touch-target `::after` geometry, base resets (`border: none`, `outline: none`, `appearance: none`), internal stacking `z-index`, scroll-lock/animation mechanics, `@include ui.forcedColorsFocus` / `forcedColorsDisabled` / `forcedColorsSelected`, custom variable hooks (`ui.initByCustom`, `ui.v('??<var>')`) | Hardcoded visual colors, font sizes/weights, design paddings/margins/gaps, `border-radius`, `box-shadow`, or visual `outline-width` / `outline-style` / `outline-offset` |
| **Design-System `properties.json`** | Visual appearance via design tokens: colors, palettes, opacities, typography (`"link\|font"`), spacing/sizing/gaps/paddings/margins, `border-radius`, `border-width`/`border-style`, `box-shadow`, `backdrop-filter`, `focus-visible` outlines, state overlays, `"@@palette": "{palette}"` | Structural `overflow: hidden`, `position: absolute; inset: 0` on constructor-owned pseudo-elements, touch-target `calc()` hacks, `align-items`/`flex-shrink`, or `outline: none` resets |
| **Design-System `styleToken.scss`** | Generated token output strictly inside `// :style [!]` markers (`npm run ui -- --name <component>`) | Any manual CSS rules written outside `// :style [!]` bypassing `properties.json` |

### Constructor Variable Hooks & Allowed Exceptions
- **Design-owned visual hooks**: when a constructor needs a design-dependent dimension or thickness (for example, `markMargin` in `SliderField` or `textThickness` in `Skeleton`), declare `"<varName>": { "_type": "var" }` in the constructor's `properties.json` and read `ui.v('??<varName>')` in `style.scss` without hardcoding a design pixel/rem value in the constructor; supply the token value in the design system's `properties.json`.
- **Behavioral exceptions in constructors**: internal numeric `z-index`, scroll-lock height (`120vh`), `forced-colors` system colors, and non-theme mask/clip animations are structural; when a literal CSS value looks visual (such as a `radial-gradient` alpha mask for an exit animation), add a brief `// Intentional exception: ...` comment above it.
- **Exact BEM selectors in `:has(...)`**: never use loose substring attribute selectors like `[class*='__mark']:not(:empty)` (they match plural wrappers such as `__marks` and fire falsely on empty dots). Target the exact BEM class with `.#{ui.n('?<component>__<element>')}:not(:empty)`.

```scss
// Correct — exact BEM selector + design-provided variable hook
&:not(&--vertical):has(.#{ui.n('?slider__mark')}:not(:empty)) {
  @include ui.subclass('body') {
    margin-block-end: ui.v('??markMargin');
  }
}

// Incorrect — substring matches container __marks and hardcodes rem
&:not(&--vertical):has([class*='__mark']:not(:empty)) {
  @include ui.subclass('body') {
    margin-block-end: 1.75rem;
  }
}
```

---

## 2. Token Integrity & Schema Hygiene (Design-System `properties.json`)

Every design system defines its own token tiers (typically semantic `sys.*` / `layout.*` tokens and raw fallback `ref.*` tokens). Apply these rules to whichever token tree the active design system provides:

1. **Verify every token path before editing**: never guess a token path or namespace. Confirm the key exists in the design system's token definitions (`sys/*`, `ref/*`, `font.json`, `outline.json`, `layout.json`) so regeneration never emits undefined CSS variables (e.g. `{sys.spacing.2px}` when `2px` only lives in `ref.spacing.2px`, or typoed prefixes like `{ot.spacing.16}`).
2. **Verify every `link|*` target**: confirm the referenced node exists (`"{font.bodySmall}"`, not a non-existent `"{??bodySmall}"`); a broken `link|*` is silently dropped during compilation with no CSS output.
3. **Prefer semantic tokens over raw reference tokens**:
   - Always use semantic tokens (`sys.*`, `layout.*`) for colors, opacities, spacing, radii, shadows, blur, and z-index.
   - Never use raw `ref.palette.*` or `ref.opacity.*` on themeable elements — they do not adapt to dark mode or palette themes.
   - Use semantic radius tokens (`{sys.rounded.full}`, `{sys.rounded.none}`) instead of raw `"50%"` or `"0"`.
   - Use `ref.spacing.*` only when no semantic spacing/size token matches the exact dimension.
4. **No raw color functions or magic pixel literals**: never write `rgba(...)` or hardcoded `px` in `box-shadow`, `minHeight`, or spacing fields (for rings outside dots/badges, use `outline-style` / `outline-width` / `outline-color` / `outline-opacity` tokens instead of `box-shadow: 0 0 0 2px rgba(...)`).
5. **Canonical font links**: always apply typography presets via `"link|font": "{font.<scale>}"` — never bare `"font": "{font.<scale>}"`.
6. **Zero empty dead blocks**: do not leave empty `"hover": {}` blocks or redundant empty `"#subclass": {}` entries in design-system `properties.json` when the subclass is already declared in the constructor's `properties.json`.
7. **Raw `&:has(...)` outline expansion**: the token compiler does not expand shorthand `"outline": "{outline.<size>}"` inside raw SCSS selector keys like `"&:has(> .??__input:focus-visible)"` (it would emit invalid `outline: var(--<design>-outline-<size>)`). Inside raw `&:has(...)` keys, specify the 4 explicit properties (`outline-style`, `outline-width`, `outline-color`, `outline-opacity`) directly.

---

## 3. Palette vs Static Color Discipline

Follow `@dxtmisha/constructor:ui-scss-color-palette-and-opacity.md` for mixin/key syntax and enforce these consistency boundaries across all components:

- **Accent colors must use `palette-*`**: interactive accents (`primary`, `primaryVariant`) on `color`, `background`, `border`, or `gradient` must use `palette-color`, `palette-background`, `palette-border`, or `palette-gradient` so components recolor under container palettes and the `palette` prop.
  - *Exception*: CSS custom property vars whose constructor `style.scss` already passes the variable into `@include ui.palette*` (e.g. `Field` `borderColor`), and focus-ring `outlineColor` (no `paletteOutline` exists).
- **Disabled, neutral, and contrast-locked colors must stay static**:
  - Never use `palette-background` or `palette-border` on `disabled` states (`onSurface`), neutral structural borders (`outline`), or neutral backgrounds (`surface`) — otherwise `<Component palette="red" disabled />` or an input border inside a colored container turns red instead of staying neutral.
  - Never use `palette-gradient` or `palette-color` on contrast-locked foreground tokens like `onPrimary`; use static `"color": "{sys.palette.onPrimary}"` and `"gradient": "var(--sys-color)"`.
- **Declare `"@@palette": "{palette}"`** on every standalone UI component that uses `palette-*` rules (skip only when inherited via `link|*` from a parent component or when the component is a pure layout/child wrapper inheriting from its parent).
- **No manual palette-class overrides**: never write selectors like `"&.<design>-palette--white"` with hardcoded `ref.palette.*` inside a component's `properties.json`. Handle palette-specific foreground contrast centrally in the design system's `palette.json` token overrides (e.g. overriding `onPrimary` for `~white`).
- **Dark-mode contrast on `secondary > selected`**: when a `~secondary` variant uses a translucent `primaryVariant` background on `selected`, keep its text `palette-color` on `primary` (not `primaryVariant`) so dark-mode contrast stays above WCAG AA.

```json
// Correct — neutral disabled stays static gray; selected onPrimary gradient tracks --sys-color
{
  "disabled": {
    "color": "{sys.palette.onSurface}",
    "color-opacity": "{sys.opacity.surface.disabled}",
    "background-color": "{sys.palette.onSurface}",
    "background-opacity": "{sys.opacity.disabled}"
  },
  "selected": {
    "color": "{sys.palette.onPrimary}",
    "color-opacity": "{sys.opacity.primary.high}",
    "gradient": "var(--sys-color)"
  }
}
```

---

## 4. Interactive States, Focus-Visible & Surface Consistency

1. **Paired `focus-visible` layers**:
   - Every interactive component with `@include ui.forcedColorsFocus` in its constructor `style.scss` must define matching visual `focus-visible` outline tokens in the design system's `properties.json`.
   - For components whose native `<input>` is visually hidden (`opacity: 0`), attach the focus ring to the visible wrapper, track, or icon using `&:has(...:focus-visible)`.
2. **Uniform `outline-offset` policy**:
   - Omit `outline-offset` (flush `0`) on standard interactive controls (`Button`, `Chip`, `Checkbox`, `Radio`, `Switch`, `Link`, `ListItem`, etc.).
   - Use a negative inset offset equal to `-outline-width` (`{outline.sm}` + `calc(0px - {ref.spacing.2px})`) uniformly **only** on elements clipped by an `overflow: hidden` container (e.g. `CarouselItem`, `ClockPeriod #item`, `CropArea`).
3. **Smooth `hover` / `focus` / `active` gradient overlay**: declare `"gradient"` and `"gradient-opacity": "0"` once at the base element/modifier level, and set only `"gradient-opacity"` inside `hover`, `focus`, and `active` so overlays fade cleanly in and out without repeating `"gradient"`.
4. **Disabled text vs background opacity**:
   - Use the text disabled opacity token (e.g. `{sys.opacity.surface.disabled}`) for `color-opacity` on disabled text, labels, and captions — never `"0"` (hides content) and never the low background disabled token (`{sys.opacity.disabled}`, which makes text illegible).
   - Use `{sys.opacity.disabled}` for disabled backgrounds and `calc({sys.opacity.border} * {sys.opacity.surface.disabled})` for disabled borders.
5. **Glassmorphism (`backdrop-filter`) requires translucency**: whenever `backdrop-filter` (`{sys.blur.*}`) is applied to a surface, bar, or tooltip, pair it with a translucent `background-opacity` (e.g. `{sys.opacity.primary.high}` or `{sys.opacity.primary.medium}`) so the blur is actually visible.

---

## 5. Verification Checklist

Run after any edit to constructor `style.scss` or design-system `properties.json`:

- [ ] Regenerated the edited UI component **and** every component inheriting from it via `link|*` (`npm run ui -- --name <component>`).
- [ ] Inspected the generated `styleToken.scss`: zero manual rules outside `// :style [!]`, zero undefined `var(--<design>-...)` tokens, zero silently dropped `link|*` font/mixin references, and zero unexpanded `outline: var(--<design>-outline-*)`.
- [ ] Confirmed constructor `style.scss` contains only structural layout/mechanics and `@include ui.forcedColorsFocus` (no hardcoded visual colors, sizes, or focus-ring dimensions).
- [ ] Verified `palette-*` is used for accent colors, static keys are used for `disabled`/`outline`/`surface`/`onPrimary`, and standalone palette-aware components include `"@@palette": "{palette}"`.
- [ ] Verified `focus-visible` matches the uniform `outline` / `outline-offset` policy, `hover`/`focus`/`active` have base `gradient-opacity: "0"`, and `backdrop-filter` surfaces have translucent `background-opacity`.
- [ ] Verified light mode, dark mode (`.<design>-dark`), and non-default palette scopes (`.<design>-palette--*`) preserve WCAG AA contrast.
