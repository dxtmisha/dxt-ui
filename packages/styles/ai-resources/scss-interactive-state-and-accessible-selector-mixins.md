---
name: scss-interactive-state-and-accessible-selector-mixins
description: SCSS interactive state mixins hover, active, focus, enabled, enabledSelector, selector, disabled, readonly guarded against disabled, readonly and loading states. Use whenever writing hover/focus/active transitions, nested child hover effects, or disabled/readonly styles in CSS/SCSS.
---

# Interactive Selectors & States Mixins (`@dxtmisha/styles`)

Practical guide for enabled-guarded interactive states (`hover`, `active`, `focus`) and disabled/readonly selectors.

> **Rule**: Prefer `ui.hover`, `ui.active`, and `ui.focus` over raw `:hover` / `:active` / `:focus` so interactive styles are automatically suppressed when the component is `:disabled`, `--disabled`, `--readonly`, or `--loading`.

---

## 1. Imports

```scss
@use '@dxtmisha/styles' as ui;
```

---

## 2. Mixins Reference

| Mixin | Output / Behavior |
|---|---|
| `ui.hover($parent: &)` | `:hover` guarded by `enabled($parent)` |
| `ui.active($parent: &)` | `:active` guarded by `enabled($parent)` |
| `ui.focus($parent: &)` | `:focus`, `:focus-within`, and `&#{$parent}--focus` guarded by `enabled($parent)` |
| `ui.enabled($parent: &)` | Excludes `:disabled`, `--disabled`, `--readonly`, and `--loading` |
| `ui.enabledSelector($name, $parent: &)` | Combines `enabled($parent)` with `selector($name, $parent)` |
| `ui.selector($name, $parent: &)` | Applies `:#{$name}` (or `:focus, :focus-within, --focus` for `'focus'`) |
| `ui.disabled($parent: &)` | Matches `:disabled`, `&#{$parent}--disabled`, and `&--disabled` |
| `ui.readonly($parent: &)` | Matches `&#{$parent}--readonly` and `&--readonly` |

---

> **Forced colors**: for `selected`, class-based `focus` and `disabled` states also include `ui.forcedColorsSelected`, `ui.forcedColorsFocus` and `ui.forcedColorsDisabled`; see `@dxtmisha/styles:scss-responsive-media-container-and-accessibility-mixins.md`.

## 3. Interactive States (`hover`, `active`, `focus`)

```scss
@use '@dxtmisha/styles' as ui;

.my-button {
  @include ui.gradient(#{var(--sys-palette-primary)});
  @include ui.gradientOpacity(0);

  // Automatically ignored when .my-button is :disabled, --disabled, --readonly, or --loading
  @include ui.hover {
    @include ui.gradientOpacity(#{var(--sys-opacity-hover)});
  }

  @include ui.active {
    @include ui.gradientOpacity(#{var(--sys-opacity-pressed)});
  }

  @include ui.focus {
    @include ui.gradientOpacity(#{var(--sys-opacity-focus)});
  }
}
```

---

## 4. Child Element States with `$parent`

Pass the root block selector (e.g. `'.my-card'`) as `$parent` when styling a nested element so disabled/readonly checks apply to the parent block:

```scss
@use '@dxtmisha/styles' as ui;

.my-card {
  &__icon {
    opacity: 0.7;
    transition: opacity 150ms ease;

    @include ui.hover('.my-card') {
      opacity: 1;
    }
  }
}
```

---

## 5. Custom Enabled Selectors, Disabled & Readonly (`enabled`, `disabled`, `readonly`)

```scss
@use '@dxtmisha/styles' as ui;

.my-field {
  @include ui.enabled {
    cursor: text;
  }

  @include ui.enabledSelector('focus-visible') {
    outline-style: solid;
    outline-width: 2px;
  }

  @include ui.disabled {
    cursor: not-allowed;
    @include ui.colorOpacity(#{var(--sys-opacity-surface-disabled)});
  }

  @include ui.readonly {
    cursor: default;
  }
}
```
