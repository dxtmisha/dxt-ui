---
name: constructor-landing-mechanics
description: Landing mechanics — Hero media positions and alignment, whole-card link of FeatureCard, PricingCard feature list and price suffix, Plate. Use when building on these constructors or debugging them. For usage use `ui-landing-hero-feature-and-pricing.md`.
---

# Landing Mechanics

Component choice and examples — `@dxtmisha/constructor:ui-landing-hero-feature-and-pricing.md`.

## `Hero`

- Root is `tag` (`section`), heading is `tagHeader` (`h1`). `headline` is a `div` above the heading.
- `mediaPosition` (default `end`): `start` and `top` put media before the text in the DOM; `background` places it absolutely behind the body.
- Side layouts wrap by the `columnWidth` variable; `top`, `bottom` and `background` limit the text by `bodyWidth`.
- `align` moves the text and the built actions; with `center` and a secondary action the actions stay aligned left.
- The default slot is wrapped in `__extra`; `actions` and `media` slots replace the built parts.
- The root gets `aria-labelledby` (not with `tag="div"`) and `aria-describedby`.

## `Plate`

- A `tag` (`div`) with the default slot and `paddingX`, `paddingY`. It has no events, states or area context.

## `FeatureCard`

- Media holds the image and then the icon; the `media` slot replaces both.
- With `label` and `href` or `to` the title link covers the whole card; actions and interactive elements of description and default slot stay above it.
- Root classes: `--image`, `--link`. The image ratio is `imageAspectRatio` (fallback `16/9`); in `horizontal` the image takes 33% of the width.

## `PricingCard`

- The header holds label and badge; CSS reverses the column, so the badge is shown above the label.
- `price` is drawn by the `Price` include, `period` is passed to it as `suffix`; the `price` slot replaces the whole part.
- Features without `label` are skipped. An excluded item gets `__item--excluded`, the `iconExcluded` icon and a hidden `textNotIncluded` prefix.
- The `feature` slot receives `{ label, included, index }` and replaces only the text.
- `featured` only marks the state: style it in the library. There is no whole-card link.

## Skeleton

- `isSkeleton` is passed to the built buttons; content of your slots needs its own skeleton.
