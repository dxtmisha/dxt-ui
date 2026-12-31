---
name: constructor-text-mechanics
description: Label, description, caption and text include classes used inside constructors, plus TextLabel and TextDescription. Use when a constructor has to render text or a text slot. For localization and templates use `ui-text-localization-and-templates.md`.
---

# Text Mechanics (`@dxtmisha/constructor`)

Do not render texts by hand in a constructor — use the shared include classes from `classes/`.

| Class | Renders |
| :--- | :--- |
| `LabelInclude` | main label (`__label`) |
| `LabelNumberInclude` | label that may be a number (badges) |
| `LabelHighlightInclude` | label with search highlighting |
| `DescriptionInclude` | secondary text (`__description`) |
| `CaptionInclude` | caption (`__caption`) |
| `TextInclude` | system texts (`text*` props) |

## 1. Rules

- `LabelInclude`, `DescriptionInclude` and `TextInclude` have a static `getConstrItem`; the others are wired with `item` / `canCreate` / `parameters`.
- `is` is true when the prop is filled **or** the slot is passed. Both are rendered: the prop text first, then the slot — do not pass the same text twice.
- `LabelInclude` reads the `default` slot, or `label` where the component uses `default` for something else.
- `LabelInclude` provides the text id (`labelId` or generated) — link it with `aria-labelledby`.
- System texts are never hardcoded: add a `text*` prop and read it from `TextInclude`.

## 2. Components

`TextLabel` and `TextDescription` are thin wrappers over these classes: a `tag` plus the text prop or slot.
