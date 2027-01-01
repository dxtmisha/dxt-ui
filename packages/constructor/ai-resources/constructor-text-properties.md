---
name: constructor-text-properties
description: Per-component properties.json setup for TextLabel, TextDescription. Use when configuring label or description text in a UI library; for JSON syntax use `@dxtmisha/constructor:constructor-component-properties-json-and-design-tokens.md`.
---

# Standalone Text: `properties.json`

Configure each component in the UI library file `src/components/Ui/<Name>/properties.json`, then run `npm run ui -- --name <Name>`.

Syntax: `@dxtmisha/constructor:constructor-component-properties-json-and-design-tokens.md`. Which component to take: `@dxtmisha/constructor:ui-text-localization-and-templates.md`.

## 1. Rules

- Start with `"main": "{d.<name>}"` (camelCase name): it brings the constructor hooks. Never copy them by hand.
- Only set or extend the keys listed for the component. Tokens in examples are samples: use your library's tokens.
- A variable without default or fallback should get a value, otherwise its style has no effect.
- Typography goes on the element with `link|font`.

## 2. Components

### `TextLabel`
Style `#label`.
- Elements: `#label`

### `TextDescription`
Style `#description`.
- Elements: `#description`
