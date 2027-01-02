---
name: ui-article-and-news-content
description: Article and news components (`ArticleCard`, `ArticleContent`, `ArticleMeta`, `Figure`, `Quote`, `Share`, `TableOfContents`, `Ticker`). Use when building news feeds, blog or article pages, bylines, share buttons, contents lists or breaking-news strips.
---

# Article and News Content

Check the active UI library, its prefix and its own props. `Ui*` is a placeholder prefix.

## Constructors in This Group

### Ready Components

| Area | Constructors |
| :--- | :--- |
| Feed preview card | `ArticleCard` |
| Running headlines | `Ticker` |
| Article body, image, quotation | `ArticleContent`, `Figure`, `Quote` |
| Byline, sharing, contents | `ArticleMeta`, `Share`, `TableOfContents` |

### Subcomponents — Low Priority

| Subcomponent | Part of |
| :--- | :--- |
| — | This group has none |

Behaviour details — `@dxtmisha/constructor:constructor-article-and-news-mechanics.md`.

## 1. News Feed

```vue
<script setup lang="ts">
import { UiArticleCard, UiTicker } from '@scope/ui-lib'

const headlines = [{ label: 'Markets open higher', href: '/news/markets' }]
</script>

<template>
  <UiTicker label="Latest" :list="headlines" />
  <UiArticleCard
    label="City opens a new bridge"
    rubric="City"
    description="Traffic starts on Monday."
    image="/bridge.webp"
    author="Anna Lee"
    date="2027-01-01"
    :reading-time="4"
    href="/news/bridge"
    stretched
  />
</template>
```

## 2. Article Page

```vue
<script setup lang="ts">
import { ref } from 'vue'
import {
  UiArticleContent,
  UiArticleMeta,
  UiFigure,
  UiQuote,
  UiShare,
  UiTableOfContents
} from '@scope/ui-lib'

const current = ref('start')
const contents = [
  { id: 'start', label: 'Start' },
  { id: 'budget', label: 'Budget', level: 2 }
]
const body = '<h2 id="start">Start</h2><p>Text</p><h2 id="budget">Budget</h2><p>Text</p>'
</script>

<template>
  <UiArticleMeta author="Anna Lee" author-href="/authors/anna" date="2027-01-01" :views="12500" />
  <UiTableOfContents v-model:selected="current" label="Contents" :list="contents" />
  <UiArticleContent :html="body" />
  <UiFigure image="/bridge.webp" caption="The bridge at night" source="City archive" source-href="https://example.com" />
  <UiQuote text="We built it in a year." author="Minh Tran" role="Chief engineer" />
  <UiShare url="/news/bridge" title="City opens a new bridge" />
</template>
```

## Remember

- Pass `title-tag` on `ArticleCard` to keep the heading order of the page (default `h3`).
- `ArticleCard` becomes a link only through its title: `href` or `to` without `label` or a `title` slot links nothing.
- Heading `id` values in the article body must match `TableOfContents` items.
- Pass an absolute `url` to `Share` when the page is server rendered.
- Keep the pause button of `Ticker` (moving content must be stoppable).

## Contracts

| Component | Model | Remember |
| :--- | :--- | :--- |
| `TableOfContents` | `v-model:selected` | With `selected` bound, update it or the highlight stays |
| `Ticker` | `v-model:paused` | `click` gives `(event, item)` |
| `Share` | — | Events `share(network, url)`, `copy(value)` |
