---
name: constructor-landing-properties
description: Per-component properties.json setup for Hero, Plate, FeatureCard, PricingCard. Use when configuring landing pages, feature blocks or pricing plans in a UI library; for JSON syntax use `@dxtmisha/constructor:constructor-component-properties-json-and-design-tokens.md`.
---

# Landing: `properties.json`

Configure each component in the UI library file `src/components/Ui/<Name>/properties.json`, then run `npm run ui -- --name <Name>`.

Syntax: `@dxtmisha/constructor:constructor-component-properties-json-and-design-tokens.md`. Which component to take: `@dxtmisha/constructor:ui-landing-hero-feature-and-pricing.md`.

## 1. Rules

- Start with `"main": "{d.<name>}"` (camelCase name): it brings the constructor hooks.
- Only set or extend the keys listed for the component. Tokens in examples are samples: use your library's tokens.
- Paddings and gaps are `0` until the library sets them.

## 2. Components

| Component | Variables | Elements | Modifiers |
| :--- | :--- | :--- | :--- |
| `Hero` | `paddingX` `paddingY` `gap` `bodyGap` `bodyWidth` `columnWidth` `minHeight` `mediaAspectRatio` | `#body` `#headline` `#label` `#description` `#extra` `#actions` `#media` | `~mediaPosition` (background, start, end, top, bottom) default `end`; `~align` (start, center, end) default `start` |
| `Plate` | `paddingX` `paddingY` | — | — |
| `FeatureCard` | `paddingX` `paddingY` `gap` `imageAspectRatio` | `#media` `#body` `#label` `#link` `#description` `#extra` `#actions` | `~horizontal`; `~align` (start, center) default `start` |
| `PricingCard` | `paddingX` `paddingY` `gap` `featureGap` | `#header` `#label` `#description` `#price` `#features` `#item` `#text` `#status` `#extra` `#actions` | `~align` (start, center) default `start`; state `featured` |

```json
{
  "main": "{d.hero}",
  "paddingY": "{sys.spacing.xl}",
  "gap": "{sys.spacing.lg}",
  "columnWidth": "320px"
}
```
