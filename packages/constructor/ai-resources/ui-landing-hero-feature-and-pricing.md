---
name: ui-landing-hero-feature-and-pricing
description: Landing page components (`Hero`, `Plate`, `FeatureCard`, `PricingCard`). Use when building landing or marketing pages, a first screen with headline and actions, feature or benefit grids, or tariff and subscription plans.
---

# Landing: Hero, Features, Pricing

Check the active UI library, its prefix and its own props. `Ui*` is a placeholder prefix.

## Constructors in This Group

### Ready Components

| Area | Constructors |
| :--- | :--- |
| First screen: headline, actions, media | `Hero` |
| Feature or benefit with icon or image | `FeatureCard` |
| Plan with price and features | `PricingCard` |
| Padded wrapper | `Plate` |

### Subcomponents — Low Priority

| Subcomponent | Part of |
| :--- | :--- |
| — | This group has none |

Behaviour details — `@dxtmisha/constructor:constructor-landing-mechanics.md`.

## 1. Example

```vue
<script setup lang="ts">
import { UiFeatureCard, UiHero, UiPlate, UiPricingCard } from '@scope/ui-lib'

const features = ['10 projects', { label: 'Priority support', included: false }]
</script>

<template>
  <UiHero
    headline="New"
    label="Build pages faster"
    description="Ready components for a landing page."
    image="/screen.webp"
    media-position="end"
    :actions-list="[{ label: 'Start' }]"
  />
  <UiPlate>
    <UiFeatureCard icon="bolt" label="Fast" description="Loads in a second." href="/speed" align="center" />
  </UiPlate>
  <UiPricingCard label="Team" :price="12" period="/ month" :features="features" :actions-list="[{ label: 'Choose' }]" />
</template>
```

## Remember

- `Hero` is an `h1` by default: use one per page or pass `tag-header`.
- `media-position="background"` adds no overlay: keep the text contrast yourself.
- `FeatureCard` is clickable only when it has a `label`.
- Put cards into `Grid` (`@dxtmisha/constructor:ui-page-layout-grids-and-galleries.md`).

## Contracts

| Component | Model | Remember |
| :--- | :--- | :--- |
| `PricingCard` | — | `features`: strings or `{ label, included }`; `period` is the price suffix |
