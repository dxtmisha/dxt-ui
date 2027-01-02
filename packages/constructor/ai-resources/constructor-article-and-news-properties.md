---
name: constructor-article-and-news-properties
description: Per-component properties.json setup for ArticleCard, ArticleContent, ArticleMeta, Figure, Quote, Share, TableOfContents, Ticker. Use when configuring news, blog or article pages in a UI library; for JSON syntax use `@dxtmisha/constructor:constructor-component-properties-json-and-design-tokens.md`.
---

# Article and News: `properties.json`

Configure each component in the UI library file `src/components/Ui/<Name>/properties.json`, then run `npm run ui -- --name <Name>`.

Syntax: `@dxtmisha/constructor:constructor-component-properties-json-and-design-tokens.md`. Which component to take: `@dxtmisha/constructor:ui-article-and-news-content.md`.

## 1. Rules

- Start with `"main": "{d.<name>}"` (camelCase name): it brings the constructor hooks.
- Only set or extend the keys listed for the component. Tokens in examples are samples: use your library's tokens.
- A variable without fallback should get a value.

## 2. Components

| Component | Variables | Elements | Modifiers |
| :--- | :--- | :--- | :--- |
| `ArticleCard` | `mediaWidth` | `#media` `#body` `#rubric` `#title` `#link` `#description` `#articleMeta` `#actions` `#footer` | `~horizontal` `~featured` `~stretched` |
| `ArticleContent` | `gap` | — | — |
| `ArticleMeta` | — | `#image` `#author` `#date` `#readingTime` `#views` | — |
| `Figure` | — | `#media` `#image` `#caption` `#text` `#source` | — |
| `Quote` | — | `#text` `#footer` `#image` `#author` `#role` | — |
| `Share` | — | `#list` `#button` `#status` | `~vertical` |
| `TableOfContents` | `indent` | `#title` `#list` `#item` `#link` | — |
| `Ticker` | `duration` | `#label` `#viewport` `#track` `#list` `#item` `#link` `#button` | — |

- Style `~featured` yourself: the constructor only sets the class.
- Gaps between flex parts are not set by the constructors: add them in the library.

```json
{
  "main": "{d.articleCard}",
  "mediaWidth": "40%",
  "#body": {"gap": "{sys.spacing.xs}"}
}
```
