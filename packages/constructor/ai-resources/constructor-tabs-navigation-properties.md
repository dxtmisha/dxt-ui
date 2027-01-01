---
name: constructor-tabs-navigation-properties
description: Per-component properties.json setup for Tabs, Accordion, Steps, Breadcrumbs, NavigationRail, NavigationPanel, Sidebar, Pagination, Carousel, Bars. Use when configuring navigation or carousels in a UI library; for JSON syntax use `@dxtmisha/constructor:constructor-component-properties-json-and-design-tokens.md`.
---

# Tabs, Navigation and Carousels: `properties.json`

Configure each component in the UI library file `src/components/Ui/<Name>/properties.json`, then run `npm run ui -- --name <Name>`.

Syntax: `@dxtmisha/constructor:constructor-component-properties-json-and-design-tokens.md`. Which component to take: `@dxtmisha/constructor:ui-tabs-accordions-navigation-and-pagination.md`.

## 1. Rules

- Start with `"main": "{d.<name>}"` (camelCase name): it brings the constructor hooks. Never copy them by hand.
- Only set or extend the keys listed for the component. Tokens in examples are samples: use your library's tokens.
- A variable without default or fallback should get a value, otherwise its style has no effect.
- `NavigationList` inherits `List`, `NavigationItem` inherits `ListItem`, `CarouselMultiple` usually inherits `Carousel` (`link|carousel`).

## 2. Components

### `Tabs`
Style `#slide` (content area); tab look is in `TabsNavigation` and `TabItem`.
- Elements: `#slide`

```json
{
  "main": "{d.tabs}",
  "#slide": {"paddingY": "{layout.paddingY}"}
}
```

### `TabsNavigation`
Set `borderWidth`, `borderColor`, `borderOpacity` of the bottom line (`~divider`).
- Variables: `borderWidth`, `borderColor`, `borderOpacity`
- Elements: `#item`
- Modifiers: `~divider`

```json
{
  "main": "{d.tabsNavigation}",
  "borderWidth": "{sys.spacing.outline}",
  "borderColor": "{sys.palette.outline}",
  "borderOpacity": "{sys.opacity.border}"
}
```

### `Accordion`
Set `border-width`, `border-color`, `border-opacity` of the divider; style `#head`, `#body`.
- Variables: `border-width`, `border-color`, `border-opacity`
- Elements: `#head` `#body`
- Modifiers: `~divider` on by default

```json
{
  "main": "{d.accordion}",
  "border-width": "{sys.spacing.outline}",
  "border-color": "{sys.palette.outline}",
  "border-opacity": "{sys.opacity.border}"
}
```

### `Steps`
Style `#indicator`, `#connector`, `#label`, `#description`; `~direction`, `~labelPlacement`, `~dot`.
- Elements: `#list` `#item` `#button` `#indicator` `#number` `#icon` `#content` `#label` `#caption` `#description` `#connector`
- Modifiers: `~direction` (horizontal, vertical) default `horizontal`; `~labelPlacement` (horizontal, vertical) default `horizontal`; `~clickable`; `~dot`; `~disabled`; `~readonly`
- A library usually adds: `~size`

```json
{
  "main": "{d.steps}",
  "#list": {"gap": "{sys.spacing.xs}"}
}
```

### `NavigationRail`
Style `#subtitle`, `#line`, `#menu`, `~divider`.
- Elements: `#space` `#line` `#subtitle` `#html` `#management` `#menu`
- Modifiers: `~divider`

```json
{
  "main": "{d.navigationRail}",
  "#space": {"height": "{sys.spacing.lg}"}
}
```

### `NavigationList`
Inherits `List`.
- Inherits: `"link|list": "{d.list}"`

```json
{
  "main": "{d.navigationList}",
  "link|list": "{?list}"
}
```

### `NavigationPanel`
Set `width` (256px), `compactWidth` (80px), `menuWidth` (256px); `~compact` is set by code, `~adaptive` switches by breakpoint.
- Variables: `width` (fallback `256px`), `compactWidth` (fallback `80px`), `menuWidth` (fallback `256px`)
- Elements: `#motionFade` `#motionAxis` `#navigationList` `#navigationRail` `#view` `#body` `#views` `#list` `#header` `#footer` `#content` `#top` `#bottom` `#menu` `#menuBody`
- Modifiers: `~compact` [class set by code]; `~adaptive` (compactAlways)

```json
{
  "main": "{d.navigationPanel}",
  "width": "{ref.spacing.64}",
  "compactWidth": "{ref.spacing.20}",
  "menuWidth": "{ref.spacing.64}"
}
```

### `Sidebar`
Set `index` (z-index); `~side`, and `~adaptive` turns it into a static column from the chosen breakpoint.
- Variables: `index` (fallback `1000`)
- Elements: `#backdrop` `#panel`
- Modifiers: `~side` (left, right) default `left`; `~adaptive` (staticAlways)

```json
{
  "main": "{d.sidebar}",
  "index": "{sys.index.md}"
}
```

### `Breadcrumbs`
Style `#item`.
- Elements: `#item`

### `Pagination`
Style `#button`, `#more`, `#info`, `#ellipsis`; `~adaptive` moves `#more` and `#morePrev` to their own lines from the chosen breakpoint, `~adaptiveMore` and `~adaptiveMorePrev` bring each back into the row from theirs.
- Elements: `#button` `#navigation` `#more` `#morePrev` `#info` `#menuRows` `#label` `#ellipsis` `#spacer`
- Modifiers: `~adaptive` (lineAlways); `~adaptiveMore` (lineAlways); `~adaptiveMorePrev` (lineAlways)

```json
{
  "main": "{d.pagination}",
  "#menuRows": {"gap": "{sys.spacing.x}"}
}
```

### `Bars`
Set `labelReserve` (space kept beside the label); style `#context`, `#label`, `#description`.
- Variables: `labelReserve` (fallback `0px`)
- Elements: `#context` `#label` `#description`
- A library usually adds: `~action` `~paddingByIndent` `~padding`

```json
{
  "main": "{d.bars}",
  "labelReserve": "{ref.spacing.16}"
}
```

### `Anchor`
Style `#label`.
- Elements: `#label`

### `Carousel`
Set `gap`, `controlsInset`, `controlsGap`, `paddingInline`; define arrow and pagination positions; `~snap*` and `~align` configure scrolling.
- Variables: `gap` (fallback `0px`), `controlsInset` (fallback `0px`), `controlsGap` (fallback `0px`), `paddingInline` (fallback `0px`)
- Elements: `#viewport` `#track` `#item` `#controls` `#previous` `#next` `#autoplay` `#pagination`
- Modifiers: `~vertical`; `~bleed`; `~snap` (mandatory, proximity, none) default `mandatory`; `~snapAlign` (start, center, end, none) default `start`; `~snapStop` (normal, always) default `normal`; `~arrowsPosition` (inside, outside, bottom, top) default `inside`; `~paginationPosition` (inside, outside, top) default `outside`; `~align` (stretch, start, center, end) default `stretch`

```json
{
  "main": "{d.carousel}",
  "gap": "0px",
  "controlsInset": "{sys.spacing.sm}",
  "controlsGap": "{sys.spacing.xs}",
  "paddingInline": "{?layout.marginX}"
}
```

### `CarouselMultiple`
Set `peek` (visible part of the next slide); `~itemAuto`.
- Variables: `peek` (fallback `0px`)
- Inherits: `"link|carousel": "{d.carousel}"`
- Modifiers: `~itemAuto`
- A library usually adds: `~arrowsPosition`

```json
{
  "main": "{d.carouselMultiple}",
  "peek": "{ref.spacing.10}"
}
```

## 3. Subcomponents

### `TabItem`
Set `paddingX`, `paddingY`, `indicator` (group for the active line); style `~selected`.
- Variables: `paddingX` (fallback `0px`), `paddingY` (fallback `0px`), `indicator` (fallback `auto`)
- Elements: `#label` `#icon` `#badge` `#loading`
- Modifiers: `~focus`; `~open`; `~selected`; `~readonly`; `~disabled`; `~adaptive` (iconAlways, auto)

```json
{
  "main": "{d.tabItem}",
  "paddingX": "{layout.paddingX}",
  "paddingY": "{sys.spacing.xs}",
  "indicator": {"height": "{sys.spacing.x}"}
}
```

### `NavigationRailItem`
Set `paddingX`, `paddingY`, divider `border-*`; style `#context`, `#badge`, `~selected`.
- Variables: `paddingX` (fallback `0`), `paddingY` (fallback `0`), `border-width`, `border-color`
- Elements: `#label` `#context` `#contextLine` `#badge`
- Modifiers: `~focus`; `~open`; `~selected` [no prop]; `~selectedChild`; `~readonly`; `~disabled`; `~divider`

```json
{
  "main": "{d.navigationRailItem}",
  "paddingX": "{sys.spacing.x}",
  "paddingY": "{sys.spacing.x}",
  "border-width": "{sys.spacing.outline}",
  "border-color": "{sys.palette.outline}"
}
```

### `NavigationItem`
Inherits `ListItem`.
- Inherits: `"link|listItem": "{d.listItem}"`
- A library usually adds: `~size`

```json
{
  "main": "{d.navigationItem}",
  "link|listItem": "{?listItem}"
}
```

### `BreadcrumbItem`
Style `#iconArrow`, `~back`, `~disabled`.
- Elements: `#iconArrow`
- Modifiers: `~disabled`; `~readonly`; `~back`

```json
{
  "main": "{d.breadcrumbItem}",
  "link|font": "{font.labelLarge}"
}
```

### `CarouselItem`
Set the transition; style `#image`, `~selected`.
- Elements: `#body` `#image`
- Modifiers: `~selected`; `~snap` (start, center, end, none) default `start`

### `CarouselPagination`
Style `#item`, `#fraction`, `#progress*`; `~type`, `~dynamic`.
- Elements: `#item` `#fraction` `#progress` `#progressBar`
- Modifiers: `~type` (bullet, dot, line, fraction, progressbar) default `bullet`; `~vertical`; `~dynamic`

### `CarouselPaginationItem`
Define dot, line and bullet shapes in `~type`, sizes in `~scale`.
- Modifiers: `~type` (bullet, dot, line) default `dot`; `~vertical`; `~selected`; `~readonly`; `~disabled`; `~scale` (none, xs, sm, md) default `md`
