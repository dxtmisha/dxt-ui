---
name: browser-and-ssr-seo-metadata
description: Manage page <title> (document.title), standard HTML meta tags, robots, canonical links, Open Graph, and Twitter Card metadata across DOM and SSR using MetaStatic, Meta, MetaOg, MetaTwitter, and MetaRobots in @dxtmisha/functional-basic. Use when updating page titles or SEO social tags on the client or rendering SSR <head> HTML.
---

# Working with SEO Meta Tags (`MetaStatic`, `Meta`, `MetaOg`, `MetaTwitter`)

Practical guide for managing `<title>`, standard `<meta>` tags, `<link rel="canonical">`, Open Graph, and Twitter Card metadata across browser and SSR runtimes in `@dxtmisha/functional-basic`.

> Use `MetaStatic` for application-wide SEO management — it is isolated per SSR request via `ServerStorage`. Use `new Meta()` only when you need a standalone instance.

---

## 1. Common Page SEO (`MetaStatic`)

`MetaStatic` automatically synchronizes shared fields across standard HTML, Open Graph, and Twitter Card tags:

```typescript
import { MetaRobots, MetaStatic } from '@dxtmisha/functional-basic'

MetaStatic
  .setSuffix('DXT UI') // Appends ' - DXT UI' to title; re-applies if rawTitle is already set
  .setTitle('Product Catalog') // Sets document.title, og:title, twitter:title -> 'Product Catalog - DXT UI'
  .setDescription('Browse UI components and utilities.')
  .setKeywords(['vue', 'ui', 'typescript']) // Arrays are joined with ', '
  .setCanonical('https://example.com/catalog') // Also updates og:url and twitter:url
  .setImage('https://example.com/og-catalog.jpg') // Also updates og:image and twitter:image
  .setSiteName('DXT UI') // Also updates og:site_name and twitter:site
  .setLocale('en_US') // Sets og:locale
  .setAuthor('DXT Team')
  .setRobots(MetaRobots.indexFollow)

const rawTitle = MetaStatic.getTitle() // Returns 'Product Catalog' (without suffix)
```

---

## 2. Advanced Open Graph & Twitter Tags (`MetaOg`, `MetaTwitter`, `MetaManager`)

Use `MetaStatic.getOg()` and `MetaStatic.getTwitter()` for specialized `MetaOpenGraphTag` / `MetaTwitterTag` properties (articles, products, cards, image dimensions) via `set()`, `setByList()`, or typed setters:

```typescript
import {
  MetaOpenGraphTag,
  MetaOpenGraphType,
  MetaStatic,
  MetaTwitterCard
} from '@dxtmisha/functional-basic'

MetaStatic.getOg()
  .setType(MetaOpenGraphType.product)
  .setByList({
    [MetaOpenGraphTag.imageWidth]: '1200',
    [MetaOpenGraphTag.imageHeight]: '630',
    [MetaOpenGraphTag.productPriceAmount]: '49.50',
    [MetaOpenGraphTag.productPriceCurrency]: 'USD'
  })

MetaStatic.getTwitter()
  .setCard(MetaTwitterCard.summaryLargeImage)
  .setCreator('@dxtmisha')
```

- **Attribute mapping**: `MetaOg` reads/writes `<meta property="...">`, `MetaTwitter` and standard `Meta` read/write `<meta name="...">`, and `canonical` manages `<link rel="canonical" href="...">`.
- **DOM initialization**: On client startup (`isDomRuntime()`), `MetaManager` reads existing `<meta>` and `<link rel="canonical">` tags from `document.head` automatically.

---

## 3. SSR HTML Output (`html()` & `htmlTitle()`)

During SSR (`!isDomRuntime()`), `MetaStatic.html()` renders all non-empty `<meta>` and `<link rel="canonical">` tags safely encoded, **excluding `<title>`** — render `<title>` separately with `MetaStatic.htmlTitle()`:

```typescript
const headHtml = `
  <title>${MetaStatic.htmlTitle()}</title>
  ${MetaStatic.html()}
`
```
