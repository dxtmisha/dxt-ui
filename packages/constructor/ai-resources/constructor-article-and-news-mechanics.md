---
name: constructor-article-and-news-mechanics
description: Article and news mechanics — stretched card link, schema markup, HTML sanitizing, byline formatting, share URLs, scroll tracking, ticker animation. Use when building on these constructors or debugging them. For usage use `ui-article-and-news-content.md`.
---

# Article and News Mechanics

Component choice and examples — `@dxtmisha/constructor:ui-article-and-news-content.md`.

## `ArticleCard`

- Root is `tag` (`article`), title is `titleTag` (`h3`). The title link exists only with `href` or `to`.
- `stretched` covers the whole card with the link `::after`; actions, footer and interactive elements of the body stay above it.
- `horizontal` puts media beside the body; its width is the `mediaWidth` variable (fallback `40%`). `featured` has no constructor style.
- Media is built by `CardMedia` and appears with its props or the `media`, `badges`, `mediaActions` slots; image `alt` defaults to `label`.
- The byline is an `ArticleMeta` include, created when `author`, `date`, `readingTime`, `views` or `articleMetaAttrs` is set. The `meta` slot replaces it; `actions` replaces the built buttons.
- Body order: rubric, title, description, meta, default slot, actions, footer.
- `schema` adds schema.org `Article` markup (`headline`, `datePublished`, `url`, `image` from a string only, `author`); nothing is added while `isSkeleton`.

## `ArticleContent`

- `html` is set as `innerHTML` and wins over the default slot.
- `sanitizer` replaces the built-in cleaning. Without it `sanitizeHtml` (default `true`) removes forbidden tags, `on*` and `srcdoc` attributes and unsafe URL schemes.
- `:sanitize-html="false"` inserts the string as is: use only for trusted HTML.
- Spacing between blocks is the `gap` variable (fallback `1em`).

## `ArticleMeta`, `Figure`, `Quote`

- `authorHref`, `sourceHref` and `cite` with a dangerous protocol are dropped.
- `ArticleMeta` formats `date` with `FormattedDate`, `views` by `language` or the current locale; texts use `[minutes]` and `[count]` (`textReadingTime`, `textViewsCount`). The default slot adds items after views.
- `Figure` root is `<figure>`. The default slot replaces the image, `caption` replaces the text; `source` is shown after the `textSource` label and opens in a new tab. `caption` is also the image `alt`.
- `Quote` renders `<blockquote>` and `<figcaption>`. The `author` slot replaces name and role but keeps the image.

## `Share`

- Order: system share button, `networks`, copy button; the default slot follows the status region.
- The system button appears only after mount, when `navigator.share` exists and `nativeHide` is off.
- Default `networks`: `facebook`, `x`, `linkedin`, `telegram`, `whatsapp`, `email`; `vk` is available but off. Unknown names are ignored.
- Without `url` the page address is read after mount, so server HTML has buttons without links. A relative `url` becomes absolute only after mount.
- `share` is emitted with `native` or the network name; `delayHide` sets how long the copied state lasts.

## `TableOfContents`

- Root is `<nav>`, named by `label` (prop or slot), otherwise by `textTableOfContents`.
- On scroll and resize the last heading above `offset` (default `96`) becomes current; at the end of the scroll the last one. Scroll containers are detected.
- `observeHide` turns tracking off: selection changes only by click.
- A bound `selected` wins over the tracked value.
- Each `<li>` has `data-level` and `--sys-level`; indent per level is the `indent` variable (fallback `1em`).

## `Ticker`

- The list is rendered twice; the copy is `aria-hidden` and its links are not focusable.
- One cycle lasts `duration` seconds, by default 8 per item, set as `--sys-duration`.
- Animation pauses on hover, focus inside the viewport and `--paused`.
- With reduced motion there is no animation: the strip scrolls by hand, the copy and the button are hidden.
- `controlHide` removes the pause button.
