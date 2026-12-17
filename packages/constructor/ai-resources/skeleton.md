---
name: skeleton
description: Always use <Skeleton :active> by default for all UI loading states (unless the developer explicitly requests otherwise). Zero-duplication Skeleton loading pattern for Vue templates using <Skeleton :active> (delay, delayHide, invisible, v-slot), *-skeleton__* CSS classes, is-skeleton prop, and <SkeletonItem> in @dxtmisha/constructor and derivative UI libraries. Use whenever implementing any loading state, async placeholder, or skeleton UI instead of spinners, text loaders, or v-if / v-else duplication.
---

# Skeleton Usage & Architecture (`@dxtmisha/constructor`)

Guide for implementing non-destructive Skeleton loading states in Vue templates using `@dxtmisha/constructor` and derivative UI libraries (e.g. `@dxtmisha/d1`).

> **Default Loading Rule:** ALWAYS use `<Skeleton>` for any loading state (pages, sections, lists, cards, forms, or async data) instead of spinners, blank screens, or `"Loading..."` text, **unless the developer explicitly specifies otherwise**.

---

## 1. Core Pattern: Zero-Duplication Markup

Skeleton loading is **non-destructive**: never duplicate templates with `v-if="isLoading"` and `v-else` placeholder boxes.

```vue
<!-- WRONG: Duplicated markup, fragile sizing, hardcoded loader styles -->
<div v-if="isLoading" class="card-skeleton">
  <div class="skeleton-avatar" style="width: 48px; height: 48px; background: #eee;" />
  <div class="skeleton-title" style="width: 140px; height: 20px; background: #eee;" />
  <div class="skeleton-text" style="width: 220px; height: 16px; background: #eee;" />
</div>
<div v-else class="card">
  <img class="card__avatar" :src="avatar" />
  <h3 class="card__title">{{ title }}</h3>
  <p class="card__text">{{ description }}</p>
</div>
```

Instead, wrap the **real markup** in `<D1Skeleton :active="isLoading">`, apply skeleton classes (via `v-slot` or `<design>-skeleton__*`) to HTML elements, and pass `is-skeleton` to design system components:

```vue
<!-- RIGHT: Single markup tree, exact layout match, zero duplication -->
<D1Skeleton :active="isLoading" v-slot="{ classText, classTextVariant, classBackground }">
  <div class="card">
    <div class="card__avatar" :class="classBackground">
      <img :src="avatar" />
    </div>
    <h3 class="card__title" :class="classText">{{ title }}</h3>
    <p class="card__text" :class="classTextVariant">{{ description }}</p>
    <D1Button is-skeleton primary label="Submit" />
  </div>
</D1Skeleton>
```

- **When `isLoading === false`**: Skeleton classes and `is-skeleton` remain inactive; real content, typography, and styles render normally.
- **When active**: `--active` tracks loading; `--invisible` (when `invisible` is `true`, the default) immediately hides real content/media, disables pointer events, and sets `inert` + `aria-busy="true"`; `--visible` activates the pulsing animation, renders `*-skeleton__*` placeholders, and propagates loading state to nested `<Skeleton>` and `SkeletonInclude` components (respecting `delay` and `delayHide`).

---

## 2. `<Skeleton>` Props, Scoped Slot & Accessibility

### Props & Expose

- `active?: boolean` — Activates skeleton loading mode.
- `delay?: number | string` (default: `0`) — Delay in ms before switching to `--visible` (prevents flicker on fast loads).
- `delayHide?: number | string` (default: `0`) — Delay in ms before hiding `--visible` after `active` becomes `false`.
- `invisible?: boolean` (default: `true`) — Immediately hides real content and sets `inert` + `aria-busy="true"` while active; set to `false` if content should remain visible/interactive until `delay` elapses.
- **Expose**: `isActive(): boolean`.

### Scoped Slot (`SkeletonClassesList`)

The `default` slot provides all design-prefixed skeleton class names so templates do not need to hardcode `<design>-skeleton__*`:

- `classText`, `classTextVariant`
- `classBackground`, `classBackgroundAfter`, `classBackgroundBefore`, `classBackgroundVariant`
- `classBorder`, `classBorderVariant`
- `classNone`

### Nesting & Accessibility

- **Nested `<Skeleton>`**: Automatically inherits parent visibility via `provide`/`inject` (`parentVisible || props.active`).
- **Media & Scrollbars**: Inside active skeletons, `svg`, `img`, `video`, `canvas`, `iframe`, `picture`, `object`, and `embed` are hidden automatically, and scrollbars are suppressed.
- **User Preferences**: `prefers-reduced-motion: reduce` disables pulse animation; `forced-colors: active` applies `forced-color-adjust: none`.

---

## 3. Skeleton Classes on HTML Elements

Class naming convention: `<designPrefix>-skeleton__<type>` (e.g. `d1-skeleton__text`), or bind directly from `v-slot`.

| Class Name | Target HTML Elements | Visual Behavior |
| :--- | :--- | :--- |
| `*-skeleton__text` | `<h1>`–`<h6>`, `<p>`, `<span>`, `<label>`, `<a>`, `<div class="font--*">` | **Text bar**: Uses `line-through` text-decoration (`0.64em` thickness, `text-decoration-skip: spaces`) with `Skeleton` primary text token. Preserves word spaces and line wrapping. |
| `*-skeleton__textVariant` | `<p>`, `<span>`, subtitles, hints, secondary labels | **Variant text bar**: Same text masking as `__text`, using `Skeleton` background/secondary token. |
| `*-skeleton__background` | `<div>`, `<figure>`, `<section>`, avatars, badges, image wrappers | **Background block**: Fills background with `Skeleton` background token as a solid rectangular or rounded pulsing block. |
| `*-skeleton__backgroundAfter` | Elements with `::after` pseudo-elements | Applies skeleton background to `::after`. |
| `*-skeleton__backgroundBefore` | Elements with `::before` pseudo-elements | Applies skeleton background to `::before`. |
| `*-skeleton__backgroundVariant` | Accent cards, badges, highlighted blocks | Fills background with `Skeleton` primary color token. |
| `*-skeleton__border` | Bordered containers, outlined boxes | Replaces border color with `Skeleton` border token. |
| `*-skeleton__borderVariant` | Outlined elements | Replaces border color with `Skeleton` primary color token. |
| `*-skeleton__none` | Decorative icons, arrows, badges, extra controls | **Hides element**: Sets `color`, `background`, `border-color` to `transparent` and `text-decoration-thickness: 0` while preserving layout space. |

---

## 4. Library Components Inside `<Skeleton>`

Components with `SkeletonInclude` support accept `is-skeleton` (or `:is-skeleton="isUserLoading"`), including root controls (`Button`, `Input`, `Field`, `Select`, `Checkbox`, `Chip`, `Avatar`, `Icon`, `Dropzone`, `ProgressBar`, `Slider`, `Bars`, `Cell`, etc.) and item-level components (`ListItem`, `TabItem`, `TableItem`, `TableHeaderItem`, `TableFlexItem`, `NavigationItem`, `NavigationRailItem`, `CarouselItem`, `BreadcrumbItem`, `BulletItem`, etc.):

```vue
<D1Skeleton :active="isLoading">
  <D1Input
    v-model="email"
    label="Email Address"
    is-skeleton
  />

  <D1Button
    primary
    label="Save Changes"
    is-skeleton
  />
</D1Skeleton>
```

> **Note:** Even when `is-skeleton` is permanently set on a component, the skeleton pulse only activates while its parent `<Skeleton>` enters the `visible` state. With `invisible: true` (default), `inert` already blocks clicks and focus, so `:disabled="isLoading"` is optional.

---

## 5. Custom Placeholders with `<SkeletonItem>`

Use `<SkeletonItem>` for standalone wireframe blocks or randomized placeholder text before data arrives:

- **Boolean style props**: `text`, `textVariant`, `background`, `backgroundVariant`, `border`, `borderVariant` (`none`, `backgroundAfter`, `backgroundBefore` are not on `SkeletonItem`).
- **Behavior props**:
  - `tag?: string | Component` (default: `'div'`) — HTML tag name or Vue component.
  - `label?: string | number` — Static text instead of generated placeholder words (or pass content via the `default` slot).
  - `length?: string | number | readonly [number, number]` (default: `3`) — Word count, `[min, max]` range for random words, or template string.
  - `itemAttrs?: ConstrBind` — Extra attributes forwarded to the root element.
- **SSR & A11y**: Renders deterministic `#` placeholder words before mount/during SSR (preventing hydration mismatch) and automatically adds `aria-hidden="true"` to decorative generated placeholders unless `aria-label` or `aria-labelledby` is provided.

---

## 6. Practical Examples

### Example 1: Auth / Login Form

```vue
<script setup lang="ts">
import { ref } from 'vue'
import { D1Skeleton, D1Input, D1Button } from '@dxtmisha/d1'

const isLoading = ref(true)
const login = ref('')
const password = ref('')
</script>

<template>
  <div class="auth-card">
    <D1Skeleton :active="isLoading" class="auth-card__skeleton" v-slot="{ classText, classTextVariant }">
      <h2 class="auth-card__title" :class="classText">
        Welcome Back
      </h2>
      <p class="auth-card__subtitle" :class="classTextVariant">
        Please enter your credentials to continue
      </p>

      <form class="auth-card__form" @submit.prevent>
        <D1Input
          v-model="login"
          label="Login / ID"
          placeholder="Enter ID"
          is-skeleton
        />

        <D1Input
          v-model="password"
          type="password"
          label="Password"
          placeholder="Enter password"
          is-skeleton
        />

        <a href="#forgot" class="auth-card__forgot" :class="classText">
          Forgot Password?
        </a>

        <D1Button
          primary
          label="Sign In"
          adaptive="block"
          is-skeleton
        />
      </form>

      <div class="auth-card__register">
        <span :class="classText">Don't have an account?</span>
        <D1Button
          outlined
          label="Register"
          is-skeleton
        />
      </div>
    </D1Skeleton>
  </div>
</template>

<style lang="scss">
@use "@dxtmisha/d1/ui-properties" as ui;

.auth-card {
  width: 100%;
  max-width: 400px;
  margin: 0 auto;

  &__skeleton {
    @include ui.flexStretchY;
    gap: ui.v('?sys.spacing.md');
  }

  &__form {
    @include ui.flexStretchY;
    gap: ui.v('?sys.spacing.sm');
  }

  &__register {
    @include ui.flexY;
    align-items: center;
    gap: ui.v('?sys.spacing.xs');
    text-align: center;
  }
}
</style>
```

### Example 2: User Profile Card (Avatar + Details + Actions)

```vue
<script setup lang="ts">
import { D1Skeleton, D1Button } from '@dxtmisha/d1'

defineProps<{
  isLoading: boolean
  user: { name: string; email: string; avatarUrl?: string }
}>()
</script>

<template>
  <D1Skeleton :active="isLoading">
    <div class="profile-card">
      <div class="profile-card__avatar d1-skeleton__background">
        <img v-if="user.avatarUrl" :src="user.avatarUrl" alt="Avatar" />
      </div>

      <div class="profile-card__info">
        <h4 class="profile-card__name d1-skeleton__text">
          {{ user.name || 'Full User Name' }}
        </h4>

        <p class="profile-card__email d1-skeleton__textVariant">
          {{ user.email || 'user.email@example.com' }}
        </p>
      </div>

      <div class="profile-card__actions">
        <D1Button is-skeleton label="Edit Profile" size="sm" />
        <D1Button is-skeleton outlined label="Settings" size="sm" />
      </div>
    </div>
  </D1Skeleton>
</template>

<style lang="scss">
@use "@dxtmisha/d1/ui-properties" as ui;

.profile-card {
  @include ui.flexX;
  align-items: center;
  gap: ui.v('?sys.spacing.md');
  padding: ui.v('?sys.spacing.md');

  &__avatar {
    @include ui.circle(56px);
    overflow: hidden;
    flex-shrink: 0;

    img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
  }

  &__info {
    @include ui.flexStretchY;
    gap: ui.v('?sys.spacing.x');
    flex: 1;
  }

  &__actions {
    @include ui.flexX;
    gap: ui.v('?sys.spacing.xs');
  }
}
</style>
```

### Example 3: Custom Placeholder Layouts with `<D1SkeletonItem>`

```vue
<script setup lang="ts">
import { D1Skeleton, D1SkeletonItem } from '@dxtmisha/d1'

defineProps<{ loading: boolean }>()
</script>

<template>
  <D1Skeleton :active="loading">
    <div class="feed-item">
      <D1SkeletonItem background class="feed-item__avatar" />

      <div class="feed-item__body">
        <D1SkeletonItem tag="h4" text :length="[2, 4]" />
        <D1SkeletonItem tag="p" textVariant :length="[10, 18]" />
      </div>
    </div>
  </D1Skeleton>
</template>
```

---

## 7. Quick Reference

| Scenario | Recommended Approach |
| :--- | :--- |
| Entire page or section loading | Wrap section root in `<D1Skeleton :active="isLoading">` (add `:delay` to avoid fast-load flicker). |
| Prefix-free class binding | Destructure `v-slot="{ classText, classTextVariant, classBackground, ... }"`. |
| Headings, paragraphs, links | Add `*-skeleton__text` (or `classText`) to `<h1>`–`<h6>`, `<p>`, `<a>`, `<span>`. |
| Secondary, muted, or hint text | Add `*-skeleton__textVariant` (or `classTextVariant`). |
| Avatars, image boxes, badges | Add `*-skeleton__background` (or `classBackground`). |
| Decorative icons or controls to hide | Add `*-skeleton__none` (or `classNone`) to hide cleanly while preserving layout. |
| Design system components | Pass `is-skeleton` on supported controls or item components (`Button`, `Input`, `ListItem`, `TableItem`, etc.). |
| Dynamic wireframe text lines | Use `<D1SkeletonItem text :length="[min, max]" />`. |
| Duplicating template with `v-if` / `v-else` | **Forbidden.** Keep a single markup tree. |
