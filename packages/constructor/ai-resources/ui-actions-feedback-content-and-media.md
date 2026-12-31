---
name: ui-actions-feedback-content-and-media
description: Usage of action, feedback, content, and media components (Button, Link, Chip, Alert, Result, Progress, Avatar, Price, ProductCard, Image, Gallery, Video, Formatted*) in UI libraries on @dxtmisha/constructor. Use when wiring buttons, chip selectors, alerts, progress, product cards, images, video, or formatted values.
---

# Actions, Feedback, Content & Media Primitives

Practical guide for actions, feedback, content, commerce, media, and formatted values in Vue 3 UI libraries built on `@dxtmisha/constructor`.

> **Verify your active UI library first**:
> - `Ui*` (`<UiButton>`, `<UiAlert>`, `<UiImage>`) is a placeholder prefix. Replace it with your project's active component prefix (`package.json`, `vite.config.ts`, `src/library/design.ts`, or `ai-types.md`).
> - Confirm each component exists in your active UI library before importing or rendering it.
> - **Design-system-specific props**: each concrete UI library component adds its own props (variants, sizes, palettes, rounding, tokens) on top of `@dxtmisha/constructor` — **always study that component's props in the active library's `ai-types.md` / `props.ts`**.

## Constructors in This Group

**Use ready components first.** A subcomponent is a part of a ready component and has **low priority**: take it only when the props and slots of the ready component cannot do the job.

### Ready Components

| Area | Constructors |
| :--- | :--- |
| Actions | `Button`, `ButtonGroup`, `Actions`, `Link` |
| Chips and marks | `Chip`, `ChipGroup`, `Tag`, `Badge`, `Avatar`, `Swatch`, `SelectionCard` |
| Feedback | `Alert`, `Result`, `Placeholder`, `Progress`, `ProgressBar`, `Skeleton` |
| Content | `Descriptions`, `Bullet`, `Timeline` |
| Commerce | `Price`, `Rating`, `Quantity`, `ProductCard`, `CartItem` |
| Media | `Icon`, `Image`, `ImageZoom`, `Gallery`, `Video` |
| Formatted values | `FormattedDate`, `FormattedFileSize`, `FormattedGeo`, `FormattedList`, `FormattedName`, `FormattedNumber`, `FormattedPercent`, `FormattedPhone`, `FormattedPlural`, `FormattedUnit` |

### Subcomponents — Low Priority

| Subcomponent | Part of |
| :--- | :--- |
| `Ripple` | Click effect already inside `Button`, `Chip`, `Cell` and other clickable components |
| `AlertLink` | `Alert` |
| `SkeletonItem` | `Skeleton` — only where no component has its own `is-skeleton` |
| `BulletItem` | `Bullet` |
| `CardMedia` | `ProductCard` |
| `GalleryThumbnails` | `Gallery` |

Behaviour — `@dxtmisha/constructor:constructor-actions-feedback-content-and-media-mechanics.md`.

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

### Remember

- `Chip` is a `span` by default; pass `tag="a"` with `to` / `href`.
- `ChipGroup` is `readonly` by default — pass `:readonly="false"`.
- `Button` with `loading`, `disabled` or `readonly` does not react to clicks.
- `Actions` splits `list` (main) and `list-secondary`.

---

## 2. Alerts, Indicators & Content Primitives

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

### Remember

- `Alert` and `Tag` only emit `close` — the parent decides what to remove.
- `Bullet` does not sanitize `html` unless `sanitize-html` is set — set it for untrusted text.
- `ProgressBar` without `max` fills the bar with its segments.
- `Progress` appears with a delay, so short operations do not flash.

---

## 3. Commerce, Selection & Formatted Values

```vue
<script setup lang="ts">
import { ref } from 'vue'
import type { SwatchValue } from '@dxtmisha/constructor/Swatch'

const amount = ref(1)
const color = ref<SwatchValue>('forest')
const colorItems = [
  { value: 'forest', label: 'Forest green', color: '#1b5e20' },
  { value: 'sand', label: 'Sand', color: '#d7ccc8' }
]
</script>

<template>
  <UiPrice :value="149" :value-old="199" currency="USD" />
  <UiRating :value="4.5" :count="128" />
  <UiQuantity v-model="amount" :min="0" :max="10" />
  <UiSwatch v-model="color" :items="colorItems" />
  <UiFormattedDate value="2026-12-31" type="date" />
</template>
```

### Remember

- `Price` and `Rating` are display only.
- `Quantity`, `Swatch`, `SelectionCard` take `v-model`; `CartItem` has `v-model:quantity`, `v-model:selected`, `v-model:favorite` and keeps no state itself.
- `Formatted*` take `value` and `language` (`FormattedPhone` has no `language`); a bad value shows `value-invalid`. Extra inputs: `FormattedName` uses `first` / `last` / `surname` instead of `value`, `FormattedList` takes an array.

---

## 4. Icons, Images & Media

```vue
<template>
  <!-- Decorative icon -->
  <UiIcon icon="search" />

  <!-- Image: path, `#hex` color, flag, File or PDF — the mode comes from the value -->
  <UiImage value="/photos/hero.webp" tag-img alt="Hero" size="cover" lazy />

  <UiVideo src="/media/intro.mp4" poster="/media/intro.webp" />
</template>
```

- `Icon` is hidden from screen readers unless `dynamic`; set `dynamic` with `aria-label` for an interactive one.
- `Gallery` opens with `v-model:open` or `toOpen(index)` on its ref.
- `ImageCrop`, `CropArea` — `ui-forms-inputs-validation-and-masks.md`; `ClockDial`, `ClockPeriod` — `ui-calendar-date-and-time.md`; `Cell` — `ui-data-tables-sort-filter-and-pagination.md`.
