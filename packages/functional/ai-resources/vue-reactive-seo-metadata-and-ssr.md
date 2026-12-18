---
name: vue-reactive-seo-metadata-and-ssr
description: Manage reactive HTML document <title>, meta tags, canonical links, robots, Open Graph, and Twitter Card metadata across browser and SSR runtimes using useMeta in @dxtmisha/functional (instead of document.title or raw MetaStatic in Vue). Use when updating SEO tags in Vue 3 or rendering SSR <head> meta HTML via getHtmlMeta() (must update via set* methods, never direct ref mutation).
---

# Reactive SEO Metadata (`useMeta`)

Practical guide for managing reactive HTML document metadata across browser and SSR runtimes using `useMeta` in `@dxtmisha/functional`.

> **Never mutate `useMeta()` refs directly (`title.value = ...`)** — always use the setter methods (`setTitle()`, `setDescription()`, etc.). Setter methods call `updateSsr()` synchronously during SSR (`!isDomRuntime()`), ensuring `getHtmlMeta()` and `MetaStatic` are immediately updated before SSR `<head>` rendering.

---

## 1. Usage & SSR-Safe Updates (`useMeta`)

`useMeta()` returns an `executeUseLocal`-isolated singleton wrapping `MetaStatic.getItem()`:

```typescript
import { MetaRobots } from '@dxtmisha/functional-basic'
import { useMeta } from '@dxtmisha/functional'

const meta = useMeta()

// CORRECT: use set* methods so SSR updates synchronously via updateSsr()
meta.setTitle('User Dashboard')
meta.setDescription('Manage your account and preferences.')
meta.setKeywords('dashboard, profile, settings')
meta.setCanonical('https://example.com/dashboard')
meta.setImage('https://example.com/og-dashboard.jpg')
meta.setRobots(MetaRobots.indexFollow)
meta.setAuthor('DXT Team')
meta.setSiteName('DXT App')

// Read reactively in templates or script
const currentTitle = meta.title.value

// Server (SSR): render <meta> and <link rel="canonical"> HTML
const headMetaHtml = meta.getHtmlMeta()
```

### Key Behaviors & Controls
- **Read-Only Usage of Refs**: Treat `title`, `keyword`, `description`, `author`, `image`, `canonical`, `robots`, and `siteName` as **read-only** in application code; always update via `setTitle`, `setKeywords`, `setDescription`, `setAuthor`, `setImage`, `setCanonical`, `setRobots`, and `setSiteName`.
- **Syncing External Changes (`sync`)**: If `MetaStatic` was modified directly outside `useMeta()`, call `meta.sync()` to read all `MetaStatic` fields and refresh the reactive refs.
- **Browser vs SSR Flush**: In the browser (`isDomRuntime()`), ref updates batch via `watch(..., { flush: 'pre' })`; during SSR, `set*` methods call `updateSsr()` immediately.
