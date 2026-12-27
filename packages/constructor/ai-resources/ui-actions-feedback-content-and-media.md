---
name: ui-actions-feedback-content-and-media
description: Usage of action, feedback, content, and media components (Button, Chip, Alert, Progress, Avatar, Cell, Snippet, Icon, Image, ImageCrop, ClockDial) in UI libraries on @dxtmisha/constructor. Use when wiring buttons, chip selectors, alerts, progress indicators, avatars, copyable snippets, images, or image croppers.
---

# Actions, Feedback, Content & Media Primitives

Practical guide for buttons, chip groups, action bars, alerts, badges, avatars, cells, progress indicators, icons, images, image cropping, and clock dials in Vue 3 UI libraries built on `@dxtmisha/constructor`.

> **Verify your active UI library first**:
> - `Ui*` (`<UiButton>`, `<UiAlert>`, `<UiImage>`) is a placeholder prefix. Replace it with your project's active component prefix (`package.json`, `vite.config.ts`, `src/library/design.ts`, or `ai-types.md`).
> - Confirm each component exists in your active UI library before importing or rendering it.
> - **Design-system-specific props**: each concrete UI library component adds its own props (variants, sizes, palettes, rounding, tokens) on top of `@dxtmisha/constructor` — **always study that component's props in the active library's `ai-types.md` / `props.ts`**.

Related guides: `@dxtmisha/constructor:ui-forms-inputs-validation-and-masks.md` (`Dropzone`, `InputImage`), `@dxtmisha/constructor:ui-overlays-menus-and-list-architecture.md` (`Snackbar`, `Tooltip`), `@dxtmisha/functional:ui-skeleton-loading-states.md`, `@dxtmisha/functional:a11y-web-ui-accessibility-wcag-and-aria.md`.

---

## 1. Buttons, Chips & Action Bars

```vue
<script setup lang="ts">
import { ref } from 'vue'
import type { ListSelectedList } from '@dxtmisha/functional'

const isSaving = ref(false)
const selectedTopics = ref<ListSelectedList>(['vue'])
</script>

<template>
  <!-- Button with loading spinner, icon & router target -->
  <UiButton
    label="Save changes"
    icon="save"
    :loading="isSaving"
    @click="() => (isSaving = true)"
  />

  <!-- Grouped buttons sharing button-attrs -->
  <UiButtonGroup
    orientation="horizontal"
    :button-attrs="{ adaptive: 'auto' }"
    :list="[
      { label: 'Day', value: 'day', selected: true },
      { label: 'Week', value: 'week' },
      { label: 'Month', value: 'month' }
    ]"
  />

  <!-- Interactive multi-select ChipGroup (pass :readonly="false" to allow click toggling) -->
  <UiChipGroup
    v-model:selected="selectedTopics"
    :readonly="false"
    multiple
    icon-when-selected
    :list="[
      { label: 'Vue 3', value: 'vue' },
      { label: 'TypeScript', value: 'ts' },
      { label: 'SCSS', value: 'scss' }
    ]"
  />

  <!-- Primary + secondary action row (used in Modal, Dialog, Alert) -->
  <UiActions
    align="right"
    :list="[{ label: 'Confirm', value: 'ok' }]"
    :list-secondary="[{ label: 'Cancel', value: 'cancel' }]"
  />
</template>
```

### Actions & Selection Reference

| Component | Key Props & Defaults | Events, Slots & Caveats |
|---|---|---|
| `Button` | `label`, `icon`, `icon-trailing`, `loading`, `disabled`, `readonly`, `selected`, `to`, `href`, `tag` (`'button' \| 'a' \| 'span'`), `type` (`'button' \| 'submit' \| 'reset'`), `adaptive`, `text-align`, `aria-label` | Emits `click(event, value)` and `click-lite(value)`; `#default`; `EventClickExpose` (`getValue()`, `getDetail()`). Includes `Ripple` and `Progress`. |
| `ButtonGroup` | `list`, `button-attrs`, `orientation` (`'horizontal'` \| `'vertical'`), `wrap`, `area` (`'button-group'`), `role` (`'group'`) | Emits `click`, `click-lite`; `#default` |
| `Chip` | Inherits `ButtonPropsBasic` with default `tag: 'span'` | Same click/label contract as `Button` |
| `ChipGroup` | `list`, `v-model:selected` / `selected`, `multiple`, `readonly` (**defaults to `true`**), `icon-when-selected`, `chip-attrs`, `key-label`, `key-value` | Pass `:readonly="false"` for interactive selection updates; emits `update:selected`, `update:modelSelected`, `click`, `click-lite` |
| `Actions` | `list`, `list-secondary`, `button-attrs`, `button-secondary-attrs`, `align` (`'right'` default \| `'left'` \| `'center'` \| `'block'` \| `'auto'` \| `'none'`), `flexible`, `wrap`, `area` (`'actions'`) | Slots `#default`, `#secondary`; emits `click`, `click-lite` |
| `Ripple` | `disabled` | Click ripple overlay helper embedded in interactive controls |

---

## 2. Alerts, Indicators, Cells, Anchors & Content Primitives

```vue
<script setup lang="ts">
import { ref } from 'vue'

const showNotice = ref(true)
</script>

<template>
  <UiAlert
    v-if="showNotice"
    label="Subscription expiring"
    description="Renew within 3 days to keep active webhooks."
    icon="warning"
    :links="[{ label: 'Billing docs', href: '/docs/billing' }]"
    close-button
    @close="showNotice = false"
  />

  <UiAvatar label="Minh Nguyen" image="/avatars/minh.jpg" :badge="3" />

  <UiCell
    label="Two-factor auth"
    description="Authenticator app"
    caption="Active"
    icon="security"
    icon-trailing="chevron_right"
    dynamic
    divider
  />

  <UiProgress linear :value="65" :max="100" />
  <UiProgressBar
    :value="[
      { label: 'Used', value: 45, palette: 'primary' },
      { label: 'Cache', value: 20, palette: 'secondary' }
    ]"
    :max="100"
    show-label
  />

  <UiBullet :list="['Fast SSR hydration', 'Strict TypeScript contracts']" />
</template>
```

### Feedback & Content Components Reference

| Component | Key Props & Defaults | Events, Slots & Expose |
|---|---|---|
| `Alert` | `label`, `description`, `icon`, `icon-trailing`, `button`, `close-button`, `icon-close`, `links` (`AlertLinkPropsBasic[]`), `links-attrs`, `actions-list`, `actions-secondary`, `actions-hide`, `actions-attrs`, `role` (`'alert'`), `item-center` (`true`) | Emits `close`, `link`, `link-lite`, `actions`, `actions-lite`, `click`, `click-lite`; slots `#default`, `#description`, `#body`, `#trailing` |
| `AlertLink` | `label`, `to`, `href`, `divider` (`true`) | Individual link row rendered inside `Alert` |
| `Badge` | `label` (`string \| number`), `icon`, `dot`, `overlap` (`'rectangular'` default \| `'circular'` \| `'static'`), `vertical` (`'top'`), `horizontal` (`'right'`), `hide`, `selected` | Slot `#default` |
| `Avatar` | `label`, `image` (`ImagePropsInclude`), `badge` (`BadgePropsInclude`, auto `overlap: 'circular'`), `badge-dot`, `reduction` (`true` — derives initials), `tabindex` (`'0'`), `disabled`, `readonly` | Emits `click`, `click-lite`, `load`; slot `#default`; `EventClickExpose` |
| `Cell` | `label`, `description`, `caption`, `icon`, `icon-trailing`, `divider` (`true`), `dynamic`, `dynamic-hover`, `icon-top`, `loading`, `tag` | Emits `click`, `click-lite`; slots `#default`, `#description`, `#caption`, `#body`, `#trailing`; `EventClickExpose` |
| `Header` | `tag` (`'h3'` default; `'h1'`..`'h6'`), `label`, `caption`, `icon`, `area` (`'header'`) | Slots `#default`, `#caption`, `#trailing` |
| `Anchor` | `name`, `label`, `is-copy`, `shift` (`64`), `delay-hide` (`2048`), `behavior`, `block`, `inline`, `hide`, `tooltip-label`, `tooltip-description`, `tooltip-attrs` | Scrolls to `#name` or copies URL with tooltip feedback (none when the copy fails); slots `#default`, `#tooltip`; `AnchorExpose.go()` |
| `Snippet` | `value` (`string \| number`), `code` (preformatted `<pre><code>`), `icon-copy` (`'content_copy'`), `icon-copied` (`'check'`), `delay-hide` (`2048`), `text-copy`, `text-copied-clipboard`, `text-code-sample`, `button-attrs` | Emits `copy(value)`; `#default` changes the presentation only, `value` is what gets copied; no success state when the clipboard write fails; `SnippetExpose.copy()` |
| `Progress` | `linear` (`true`), `circular`, `point` (linear only), `indeterminate` (`'type1' \| 'type2' \| 'type3'`), `position` (`'top'` default \| `'bottom'` \| `'static'`), `value`, `max` (`100`), `delay` (`360`), `delay-hide` (`200`), `client-only` (`true`), `visible` | Delayed client-only indicator used standalone or inside buttons/fields |
| `ProgressBar` | `value` (`number \| string \| ProgressBarItem \| ProgressBarList`), `max` (defaults to sum of segments when omitted), `color`, `palette`, `show-label`, `overlay`, `focus` | Multi-segment bar with ARIA `progressbar` attributes |
| `Bullet` & `BulletItem` | `Bullet`: `list` (`readonly NumberOrString[]`), `item-attrs`, `html` (sanitized `<li>...</li>`); `BulletItem`: `description` | Renders semantic `<ul>` / `<li>` bullet lists (`#default` slot when `html` is omitted) |
| `Placeholder` | `image`, `image-attrs`, `label`, `description`, `actions-list`, `actions-secondary`, `actions-attrs` | Empty-state / hero block combining `Image`, text, and `Actions`; slots `#default`, `#description`, `#context` |
| `TextLabel` & `TextDescription` | `tag` (`'div'`), `label` / `description` | Standalone text display wrappers with `#default` (`TextLabel`) / `#description` (`TextDescription`) slots |

---

## 3. Icons, Images, Cropping & Time Dials

```vue
<script setup lang="ts">
import { ref } from 'vue'
import type { CropAreaCoordinator } from '@dxtmisha/constructor/CropArea'
import { ClockPeriodType } from '@dxtmisha/constructor/ClockPeriod'

const cropCoords = ref<CropAreaCoordinator>([10, 10, 10, 10])
const selectedHour = ref(9)
const period = ref<ClockPeriodType>(ClockPeriodType.am)
</script>

<template>
  <!-- Static decorative icon (aria-hidden="true") vs interactive dynamic icon -->
  <UiIcon icon="search" />
  <UiIcon icon="favorite" icon-active="favorite_border" :active="false" dynamic aria-label="Favorite" />

  <!-- Image: auto-detects paths, 'image:...' marker, #hex colors, flags, PDFs, File/Uint8Array -->
  <UiImage value="/photos/hero.webp" tag-img alt="Hero" size="cover" lazy />

  <!-- Interactive image cropping (coordinates are [top, right, bottom, left] in %) -->
  <UiImageCrop v-model="cropCoords" image="/photos/avatar.jpg" alt="Crop avatar" />

  <!-- Time dial & AM/PM selector -->
  <UiClockDial v-model="selectedHour" type="12" :min="1" :max="12" />
  <UiClockPeriod v-model="period" orientation="vertical" />
</template>
```

### Media & Clock Components Reference

- **`Icon`**:
  - `icon`, `icon-active`, `active`, `turn`, `disabled`, `hide`, `as-palette`, `dir`, `animation-type` (`'type1'`), `animation-show`, `dynamic`, `role`, `tabindex`.
  - **Accessibility rule**: static icons automatically render `aria-hidden="true"` and ignore `role`/`aria-label`; set `dynamic` to make the icon interactive with `role` and `tabindex`.
- **`Image`**:
  - **`value` source detection**: `/` path -> image URL; `image:<name>` -> explicit image path; `#...` -> solid hex color; `@...` or registered `Icons.is()` -> public icon; `$...` -> Material icon; `flag-<cc>` / `f-<cc>` -> country flag; `filled-`/`outlined-`/`round-`/`sharp-`/`two-tone-`/`material-` -> icon style; `File`, `Uint8Array`, or PDF -> resolved after client mount (`isMounted`).
  - **Props & Expose**: `url`, `tag-img` (`<img>` instead of CSS background), `srcset`, `picture`, `alt`, `lazy`, `preload-offset` (`'1024px'`), `fetch-priority`, `decoding`, `size` (`'auto' \| 'contain' \| 'cover'`), `coordinator`, `x`, `y`, `adaptive`, `adaptive-group` (`'basic'`), `adaptive-always`, `object-width`, `object-height`; emits `load(ImageEventData)`; `ImageExpose`: `getType()`, `getData()`.
- **`ImageCrop` & `CropArea`**:
  - `v-model` / `value`: `CropAreaCoordinator` (`[top, right, bottom, left]` percentages).
  - `ImageCrop` combines `Image` + `CropArea` + `Progress` (`image`, `alt`, `disabled`, `readonly`, emits `resize`, `load`, `update:value`, `update:modelValue`).
  - `CropArea` exposes `get()`, `set(coordinator)`, and `reset()`, with `min: 8` and `step: 1` defaults.
- **`ClockDial` & `ClockPeriod`**:
  - `ClockDial`: `v-model` / `value` (`number`), `type` (`'12'` default \| `'24'` \| `'minute'` \| `'second'`), `min` (`0`), `max` (`60`), `step` (`1`), `hour`, `minute`, `second`, `clock` (display-only mode), `show-time`.
  - `ClockPeriod`: `v-model` / `value` (`'am' \| 'pm'` / `ClockPeriodType`), `orientation` (`'vertical'` default \| `'horizontal'`), `text-am`, `text-pm`.
