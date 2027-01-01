---
name: constructor-actions-properties
description: Per-component properties.json setup for Button, Chip, Alert, Progress, ProductCard, Image, Gallery, SocialList, Formatted*. Use when configuring buttons, alerts, cards, media or formatted values in a UI library; for JSON syntax use `@dxtmisha/constructor:constructor-component-properties-json-and-design-tokens.md`.
---

# Actions, Feedback, Content and Media: `properties.json`

Configure each component in the UI library file `src/components/Ui/<Name>/properties.json`, then run `npm run ui -- --name <Name>`.

Syntax: `@dxtmisha/constructor:constructor-component-properties-json-and-design-tokens.md`. Which component to take: `@dxtmisha/constructor:ui-actions-feedback-content-and-media.md`.

## 1. Rules

- Start with `"main": "{d.<name>}"` (camelCase name): it brings the constructor hooks. Never copy them by hand.
- Only set or extend the keys listed for the component. Tokens in examples are samples: use your library's tokens.
- A variable without default or fallback should get a value, otherwise its style has no effect.
- Status and colour variants (`~primary`, `~success` and others) are not in the constructor: add them in the library file with `"@@palette": "{palette}"`.
- `Chip` is built on the `Button` contract (`link|button`): a change in `Button` hooks reaches `Chip`.

## 2. Components

### `Button`
Set `padding` (side padding), the `#loading` colour opacity, state selectors and the transition. `~adaptive`, `~textAlign` and `~labelDir` already work; `~iconAlways` hides everything except `#icon`.
- Variables: `padding` (default `0`), `color-opacity` (fallback `0`)
- Elements: `#label` `#icon` `#trailing` `#loading`
- Modifiers: `~adaptive` (iconAlways, block, auto); `~inverse`; `~inverseContrast`; `~grid`; `~textAlign` (left, center, right, between); `~labelDir` (ltr, rtl)
- States: `focus` `hover` `active` `selected` `readonly` `disabled`
- A library usually adds: `~primary` `~secondary` `~outline` `~text` `~size` `~roundedFull` `~blur` `~hasLabelMinWidth`

```json
{
  "main": "{d.button}",
  "padding": "var(--sys-height) * {sys.spacing.adaptive.md}"
}
```

### `ButtonGroup`
Style the gap and joint corners through `#item`; `~orientation` switches the direction.
- Elements: `#item`
- Modifiers: `~orientation` (horizontal, vertical) default `horizontal`; `~wrap`

### `Actions`
Set gaps on the root and `#list`; `#secondary` and `#spacer` are hidden by `~align` center and block, so do not style them as always visible.
- Elements: `#item` `#list` `#secondary` `#spacer`
- Modifiers: `~align` (none, center, left, right, block, auto) default `right`; `~flexible`; `~wrap`
- A library usually adds: `~paddingByIndent` `~padding`

### `Link`
Set `gap` between icon and label; add colour, underline and size variants to the root and `#label`.
- Variables: `gap` (fallback `0`)
- Elements: `#label` `#icon` `#trailing`
- States: `focus` `hover` `active` `selected` `readonly` `disabled`
- A library usually adds: `~underline` `~size`

```json
{
  "main": "{d.link}",
  "gap": "{sys.spacing.x}"
}
```

### `Chip`
Inherits everything from `Button`; add only chip variants, typography and sizes.
- Inherits: `"link|button": "{d.button}"`
- A library usually adds: `~input` `~assistive` `~size` `~roundedFull` `~blur`

```json
{
  "main": "{d.chip}",
  "link|font": "{font.labelLarge}"
}
```

### `ChipGroup`
Style the gap through `#item`.
- Elements: `#item`

### `Tag`
Set `padding`; style `#indicator`, `#icon`, `#label`, `#close`; `~dot` and `~closable` change the layout.
- Variables: `padding`
- Elements: `#indicator` `#icon` `#label` `#close`
- Modifiers: `~dot`; `~closable`; `~hide`
- States: `disabled`
- A library usually adds: `~tonal` `~primary` `~outline` `~size` `~roundedFull`

```json
{
  "main": "{d.tag}",
  "link|font": "{font.labelMedium}",
  "padding": "var(--sys-height) * {sys.spacing.adaptive.md}"
}
```

### `Badge`
Set `padding` and `dotSize` (diameter in `~dot` mode). Position comes from `~overlap`, `~vertical`, `~horizontal`.
- Variables: `padding` (default `0`), `dotSize`
- Elements: `#label` `#icon`
- Modifiers: `~selected`; `~hide`; `~dot`; `~inverse`; `~inverseContrast`; `~overlap` (rectangular, circular, static) default `rectangular`; `~vertical` (top, center, bottom) default `top`; `~horizontal` (right, center, left) default `right`
- A library usually adds: `~primary` `~secondary` `~outline` `~size` `~blur`

```json
{
  "main": "{d.badge}",
  "link|font": "{font.bodySmall}",
  "padding": "var(--sys-height) * {sys.spacing.adaptive.md}"
}
```

### `Avatar`
Set `width` (the component is square); typography goes to `#label` (initials). Add `~size` variants that change `width`.
- Variables: `width`
- Elements: `#label`
- States: `focus` `hover` `readonly` `disabled`
- A library usually adds: `~primary` `~size`

### `Swatch`
Style `#swatch`, `#check`, `#strike` (unavailable) and the caption elements.
- Elements: `#header` `#label` `#selectedLabel` `#list` `#item` `#swatch` `#swatchSecondary` `#image` `#text` `#check` `#strike` `#caption`
- Modifiers: `~shape` (circle, rounded, square, pill) default `rounded`; `~wrap` on by default; `~disabled`; `~readonly`
- A library usually adds: `~size`

```json
{
  "main": "{d.swatch}",
  "#header": {"gap": "{sys.spacing.xs}"}
}
```

### `SelectionCard`
Style `#indicator` and content elements; `~indicatorPosition`, `~horizontal`, `~compact` change the layout, `~invalid` needs an error colour.
- Elements: `#input` `#indicator` `#leading` `#image` `#icon` `#content` `#header` `#label` `#badge` `#meta` `#description` `#caption` `#footer`
- Modifiers: `~indicatorPosition` (start, end) default `start`; `~horizontal`; `~compact`; `~block`; `~disabled`; `~readonly`; `~invalid`
- A library usually adds: `~size` `~roundedFull`

```json
{
  "main": "{d.selectionCard}",
  "#icon": {"=?icon-width": "{ref.spacing.5}", "=?image-font-size": "{ref.spacing.5}"}
}
```

### `Alert`
Set `linkGap` (gap between links, fallback 0). Style `#label`, `#description`, `#icon`, buttons; `~itemCenter` centres the row.
- Variables: `linkGap` (fallback `0`)
- Elements: `#icon` `#trailing` `#context` `#label` `#description` `#body` `#button` `#buttons` `#buttonClose` `#links` `#item` `#actions`
- Modifiers: `~itemCenter` on by default
- A library usually adds: `~primary` `~secondary` `~blur`

```json
{
  "main": "{d.alert}",
  "linkGap": "{sys.spacing.xs}"
}
```

### `Result`
`~status` only adds the class: give each status its colour in the library.
- Elements: `#media` `#icon` `#image` `#header` `#label` `#subtitle` `#description` `#extra` `#actions`
- Modifiers: `~status` (success, error, warning, info, empty) default `info`; `~compact`; `~bordered`
- A library usually adds: `~size`

```json
{
  "main": "{d.result}",
  "#image": {"width": "{ref.spacing.32}", "height": "{ref.spacing.32}"}
}
```

### `Placeholder`
Style `#image`, `#label`, `#description`, `#actions` and size variants.
- Elements: `#image` `#label` `#description` `#actions`
- A library usually adds: `~size`

```json
{
  "main": "{d.placeholder}",
  "#image": {"=?image-font-size": "{sys.spacing.size.4xl}", "margin-bottom": "{sys.spacing.lg}"}
}
```

### `Progress`
Set `height` (line thickness), `background-color`, `border-radius`, `opacity` (of the painted colour); `inset` and `width` are read inside `~circular`. `~indeterminate` picks the animation.
- Variables: `height`, `background-color`, `border-radius`, `opacity`, `inset` (fallback `0`), `width`
- Elements: `#circle` `#circleSub`
- Modifiers: `~linear` on by default; `~circular`; `~indeterminate` (type1, type2, type3) default `type1`; `~position` (top, bottom, static) default `top`; `~dense`; `~inverse`
- States: `point`

```json
{
  "main": "{d.progress}",
  "background-color": "{sys.palette.primary}",
  "border-radius": "{sys.rounded.full}",
  "opacity": "{sys.opacity.overlay}"
}
```

### `ProgressBar`
Set `height`, `background-color`, `background-opacity`, `border-radius`; `#item` holds `#label` and `#progress`.
- Variables: `height`, `background-color`, `background-opacity`, `border-radius`
- Elements: `#item` `#label` `#progress`
- Modifiers: `~overlay`
- A library usually adds: `~blur`

```json
{
  "main": "{d.progressBar}",
  "link|font": "{font.bodySmall}",
  "height": "{ref.spacing.3}",
  "border-radius": "{sys.rounded.full}"
}
```

### `Skeleton`
Only colour variables: text colour, background, border and `opacity`, applied to all skeleton placeholders.
- Variables: `color`, `color-opacity`, `background-color`, `background-opacity`, `border-color`, `border-opacity` (fallback `1`), `opacity` (default `.32`)

```json
{
  "main": "{d.skeleton}",
  "color": "{sys.palette.onSurface}",
  "color-opacity": "{sys.opacity.surface.disabled}",
  "background-color": "{sys.palette.inverseSurface}",
  "background-opacity": "{sys.opacity.overlay}",
  "border-color": "{sys.palette.inverseSurface}",
  "border-opacity": "{sys.opacity.border}"
}
```

### `Descriptions`
Style `#term`, `#detail`, `#leader` (the dotted line) and headings; `~bordered`, `~dotted`, `~striped`, `~compact` need their look defined here.
- Elements: `#header` `#heading` `#label` `#description` `#extra` `#list` `#item` `#term` `#leader` `#detail` `#value` `#copy`
- Modifiers: `~layout` (horizontal, vertical) default `horizontal`; `~bordered`; `~dotted`; `~striped`; `~compact`
- A library usually adds: `~size`

```json
{
  "main": "{d.descriptions}",
  "#header": {"margin-block-end": "{sys.spacing.xs}", "gap": "{sys.spacing.xs}"}
}
```

### `Bullet`
Style the gap through `#item`.
- Elements: `#item`

### `Timeline`
Style `#rail`, `#dot`, `#connector` and text elements; `~direction`, `~align`, `~compact` switch the layout.
- Elements: `#list` `#item` `#rail` `#dot` `#icon` `#connector` `#content` `#header` `#timestamp` `#label` `#caption` `#description` `#pending`
- Modifiers: `~direction` (vertical, horizontal) default `vertical`; `~align` (start, alternate, end) default `start`; `~compact`
- A library usually adds: `~size`

```json
{
  "main": "{d.timeline}",
  "#item": {"gap": "{sys.spacing.sm}"}
}
```

### `CommentList`
Style `#list`, `#item`, `#replies` indentation and `#empty`.
- Elements: `#list` `#item` `#replies` `#empty`

```json
{
  "main": "{d.commentList}",
  "#list": {"gap": "{sys.spacing.sm}"}
}
```

### `NotificationList`
Style `#header`, `#title`, `#readAll`, `#list`, `#empty`.
- Elements: `#header` `#title` `#readAll` `#list` `#item` `#empty`

```json
{
  "main": "{d.notificationList}",
  "#header": {"gap": "{sys.spacing.sm}", "paddingX": "{sys.spacing.sm}"}
}
```

### `SocialList`
Set `gap`; style `#item`.
- Variables: `gap` (default `0`)
- Elements: `#item`

```json
{
  "main": "{d.socialList}",
  "gap": "{sys.spacing.xs}"
}
```

### `Price`
Style `#value`, `#old`, `#discount`, `#prefix`, `#suffix`; `~adaptive` / `~container` move the old price below.
- Elements: `#prefix` `#value` `#old` `#discount` `#suffix`
- Modifiers: `~vertical`; `~adaptive` (full, oldBelowAlways) default `full`; `~container`

```json
{
  "main": "{d.price}",
  "link|font": "{font.titleLargeEmphasized}"
}
```

### `Rating`
Style `#item` (star), `#value`, `#count`.
- Elements: `#prefix` `#list` `#item` `#value` `#count`

```json
{
  "main": "{d.rating}",
  "link|font": "{font.bodyMedium}"
}
```

### `Quantity`
Style `#decrement`, `#increment`, `#value`, `#input`; `~alwaysOpen`, `~editable`, `~block` change the layout.
- Elements: `#add` `#decrement` `#value` `#prefix` `#input` `#mask` `#suffix` `#increment`
- Modifiers: `~disabled`; `~readonly`; `~alwaysOpen`; `~editable`; `~block`
- A library usually adds: `~size` `~roundedFull`

```json
{
  "main": "{d.quantity}",
  "#prefix": {"link|font": "{font.bodySmall}", "color-opacity": "{sys.opacity.surface.medium}"}
}
```

### `ProductCard`
Set `mediaWidth` (image width in `~horizontal`, fallback 40%). Style content elements and `~unavailable`.
- Variables: `mediaWidth` (fallback `40%`)
- Elements: `#media` `#body` `#header` `#brand` `#title` `#link` `#rating` `#description` `#price` `#stock` `#actions` `#footer`
- Modifiers: `~horizontal`; `~stretched`; `~unavailable`

```json
{
  "main": "{d.productCard}",
  "mediaWidth": "40%"
}
```

### `CartItem`
Set `mediaSize` (preview width); style row elements, `~compact`, `~selected`, `~unavailable`.
- Variables: `mediaSize`
- Elements: `#cell` `#checkbox` `#media` `#image` `#title` `#link` `#meta` `#status` `#price` `#quantity` `#quantityStatic` `#actions` `#favorite` `#remove` `#body`
- Modifiers: `~compact`; `~disabled`; `~readonly`; `~selected`; `~unavailable`

```json
{
  "main": "{d.cartItem}",
  "mediaSize": "{ref.spacing.16}"
}
```

### `Icon`
Set `width` (fallback is the font size); `#icon` and `#iconActive` are the default and active icons; define the `~turn` animation in the library.
- Variables: `width`
- Elements: `#icon` `#iconActive`
- Modifiers: `~turn`; `~disabled`; `~hide`; `~asPalette`; `~dir`; `~overlay`; `~dynamic`; `~no-pointer-events`; `~start`; `~end`; `~high`; `~animation-type` (type1, type2) default `type1`; `~animation-show`
- A library usually adds: `~square` `~circle` `~rect` `~size` `~inverse` `~success` `~error` `~rounded`

### `Image`
Set `color`, `color-opacity` (used in the disabled state) and `public-mask-size` (mask images); `~size` picks contain or cover.
- Variables: `color`, `color-opacity` (fallback `1`), `public-mask-size` (fallback `contain`)
- Modifiers: `~turn`; `~disabled`; `~hide`; `~adaptive`; `~static`; `~size` (auto, contain, cover)

### `ImageZoom`
Set `controlsInset` and `controlsGap` (fallback 8px); style `#controls` and zoom buttons.
- Variables: `controlsInset` (fallback `8px`), `controlsGap` (fallback `8px`)
- Elements: `#viewport` `#content` `#image` `#controls` `#zoomOut` `#zoomReset` `#zoomIn`
- Modifiers: `~disabled`

```json
{
  "main": "{d.imageZoom}",
  "#viewport": {"focus-visible": {"outline": "{outline.sm}", "outline-offset": "calc(0px - {ref.spacing.2px})"}}
}
```

### `Gallery`
Set `gap` and `padding` (fallback 8px) of the window; style toolbar buttons and `#caption`.
- Variables: `gap` (fallback `8px`), `padding` (fallback `8px`)
- Elements: `#window` `#body` `#toolbar` `#counter` `#actions` `#download` `#zoomOut` `#zoomReset` `#zoomIn` `#hide` `#close` `#carousel` `#slide` `#file` `#imageZoom` `#caption` `#galleryThumbnails`

```json
{
  "main": "{d.gallery}",
  "gap": "{sys.spacing.xs}",
  "padding": "{sys.spacing.md}"
}
```

### `Video`
Set the size and control variables; `~aspectRatio` and `~fit` override `aspectRatio` and `mediaFit`. Style `#controls`, `#timeline*`, `#overlay`, `#error`, `#empty`.
- Variables: `aspectRatio` (fallback `auto`), `mediaFit` (fallback `contain`), `autoMinHeight` (fallback `200px`), `controlsGap`, `controlsPadding` (fallback `0`), `overlayPadding`, `timelineHeight` (fallback `4px`), `timelineHeightActive` (fallback `8px`)
- Elements: `#stage` `#player` `#embed` `#poster` `#playOverlay` `#playOverlayButton` `#loading` `#controls` `#timeline` `#timelineTrack` `#timelineBuffered` `#timelineProgress` `#timelineInput` `#controlsBar` `#controlsStart` `#controlsEnd` `#controlButton` `#time` `#volume` `#volumeSlider` `#badge` `#overlay` `#error` `#empty`
- Modifiers: `~aspectRatio` (wide, standard, square, vertical, cinema, auto) default `wide`; `~fit` (contain, cover) default `contain`; `~disabled`; `~readonly`
- A library usually adds: `~rounded` `~bordered` `~elevated`

```json
{
  "main": "{d.video}",
  "autoMinHeight": "{ref.spacing.48}",
  "controlsGap": "{sys.spacing.x}",
  "controlsPadding": "{sys.spacing.sm}",
  "overlayPadding": "{sys.spacing.sm}",
  "timelineHeight": "{ref.spacing.1}",
  "timelineHeightActive": "{ref.spacing.2}"
}
```

### `FormattedDate`, `FormattedFileSize`, `FormattedGeo`, `FormattedList`, `FormattedName`, `FormattedNumber`, `FormattedPercent`, `FormattedPhone`, `FormattedPlural`, `FormattedUnit`
Text-only output with no hooks: `{"main": "{d.formattedNumber}"}` (own name in each file) is enough; typography comes from the surrounding element.

## 3. Subcomponents

### `Ripple`
Set the wave colour: `background-color` (used when no `--sys-color` is set) and `background-opacity`.
- Variables: `background-color`, `background-opacity` (fallback `1`)
- Elements: `#item`

```json
{
  "main": "{d.ripple}",
  "background-color": "{sys.palette.onSurface}",
  "background-opacity": "{sys.opacity.pressed}"
}
```

### `AlertLink`
Set `linkGap` and the font of `#label`; `~divider` is on by default.
- Elements: `#label`
- Modifiers: `~divider` on by default

```json
{
  "main": "{d.alertLink}",
  "link|font": "{font.bodyMedium}"
}
```

### `SkeletonItem`
Only state hooks (`text`, `textVariant`, `background`, `backgroundVariant`, `border`, `borderVariant`) that pick what is painted as a placeholder; colours come from `Skeleton`.
- States: `text` `textVariant` `background` `backgroundVariant` `border` `borderVariant`

### `BulletItem`
Set `padding` (vertical, fallback 0).
- Variables: `padding` (fallback `0`)
- A library usually adds: `~size`

### `CardMedia`
Set `aspectRatio` (fallback auto); style `#badges`, `#actions`, `#overlay`, `#bottom`.
- Variables: `aspectRatio` (fallback `auto`)
- Elements: `#body` `#badges` `#actions` `#bottomActions` `#overlay` `#bottom`
- Modifiers: `~badgesDirection` (vertical, horizontal) default `vertical`
- A library usually adds: `~inheritRounded`

```json
{
  "main": "{d.cardMedia}",
  "aspectRatio": "4 / 3"
}
```

### `GalleryThumbnails`
Set `gap`, `padding`, `size` (thumbnail side, fallback 56px).
- Variables: `gap` (fallback `8px`), `padding` (fallback `4px`), `size` (fallback `56px`)
- Elements: `#item` `#image`

```json
{
  "main": "{d.galleryThumbnails}",
  "gap": "{sys.spacing.xs}",
  "padding": "{sys.spacing.x}",
  "size": "{sys.spacing.size.xl}"
}
```

### `Comment`
Style `#avatar`, `#header`, `#content`, `#actions`, `#replies`.
- Elements: `#avatar` `#body` `#header` `#author` `#time` `#rating` `#content` `#actions` `#action` `#replies`
- States: `disabled`

```json
{
  "main": "{d.comment}",
  "#body": {"gap": "{sys.spacing.x}"}
}
```

### `NotificationItem`
Style `#icon`, `#title`, `#description`, `#time`, `#status`; `unread` needs a visible mark.
- Elements: `#area` `#icon` `#content` `#title` `#description` `#time` `#status` `#actions` `#remove`
- States: `unread` `disabled`

```json
{
  "main": "{d.notificationItem}",
  "#content": {"gap": "{ref.spacing.2px}"}
}
```

### `SocialItem`
Set `gap`; style `#icon`, `#label`, `#name`.
- Variables: `gap` (default `0`)
- Elements: `#icon` `#label` `#name`

```json
{
  "main": "{d.socialItem}",
  "link|font": "{font.bodyMedium}",
  "gap": "{sys.spacing.xs}"
}
```
