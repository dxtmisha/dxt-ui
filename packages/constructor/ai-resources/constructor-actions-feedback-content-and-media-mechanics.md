---
name: constructor-actions-feedback-content-and-media-mechanics
description: Behaviour of buttons, badges, alerts, loaders, images, gallery, video, quantity, cards, comments, notifications, social links and formatted values. Use when building on these constructors or debugging them. For the component catalog use `ui-actions-feedback-content-and-media.md`.
---

# Actions, Feedback, Content and Media Mechanics (`@dxtmisha/constructor`)

## 1. Buttons, Links, Chips

- `Button` picks its tag by props: `tag`, else `a` when `to` / `href` is set, else `button`.
- `Chip` is a `Button` with `tag: 'span'` by default: it gets `role="button"`; pass `tag: 'a'` for a link chip.
- A tag other than `a` / `button` gets `role="button"` and `tabindex="0"`.
- `disabled`, `readonly` and `loading` block the click and the link; `aria-disabled` or `disabled` is set.
- `type` is `button` by default; `value` goes to `data-value`; `--loading` and `--icon` mark the state.
- `Link` is a text link with the same click, `disabled` and `readonly` contract.
- `ButtonGroup`, `Actions`, `ChipGroup` build items from `list`; shared settings go in `buttonAttrs` / `chipAttrs`.
- `ChipGroup` is `readonly` by default — turn it off for selection.

## 2. Marks and Feedback

| Constructor | Behaviour to remember |
| :--- | :--- |
| `Badge` | `--hideAuto` hides an empty badge; `dot` needs no label |
| `Tag` | the close button only emits `close` — remove the tag yourself or set `hide` |
| `Avatar` | `reduction` makes initials from the first two words of `label` |
| `Swatch` | a `radiogroup` (`group` with `multiple`); a second click unselects only with `allowEmpty` |
| `Alert` | the close button adds `--hide` and emits `close`; `role="alert"`; links are `AlertLink` rows |
| `Result` | `role="alert"` for `status="error"`, else `status` |
| `Placeholder` | empty state: image, text and actions |
| `Progress` | appears after `delay` (360 ms), leaves after `delayHide` (200 ms) |
| `ProgressBar` | without `max` the segments fill the whole bar |
| `Ripple` | expose `add(coordinator)`, `addCenter()` |

Give short operations a `Progress` — the delay prevents flashing.

## 3. Loading Placeholders

- `Skeleton` with `active` turns on placeholder classes for its subtree; `SkeletonItem` is a ready placeholder block.
- Constructors take `isSkeleton` and apply the skeleton classes to their own elements — prefer it to swapping the whole component.

## 4. Content

- `Bullet` renders a list of `BulletItem`; `html` is **not** sanitized unless `sanitizeHtml` is set.
- `Timeline` renders an ordered list of events.
- `Descriptions` is a key-value list.

## 5. Images and Icons

`Image` chooses the render mode from `value`:

| `value` | Mode |
| :--- | :--- |
| path with `/`, `image:<name>` | image (background) |
| `#…` | color |
| `@name` | registered public icon |
| `$name` | Material icon |
| `flag-xx`, `f-xx` | flag |
| `filled-…`, `outlined-…`, `round-…`, `sharp-…`, `two-tone-…`, `material-…` | icon style |
| `File`, PDF, bytes | preview, after mount |
| registered icon name | public icon |
| any other word | outlined symbol |

- `tagImg` renders a real `img`; `size`, `x`, `y`, `coordinator` position it; events `load`, `error`.
- `Icon` is decorative (`aria-hidden`) unless `dynamic`; only then `role` and `ariaLabel` work.

## 6. Gallery, Zoom, Video

- `Gallery`: `open` / `v-model:open`; expose `toOpen(index)`, `toClose`, `next`, `previous`, `zoomIn`, `resetZoom`. `←` / `→` navigate; the interface hides after `hideDelay` (3000 ms); it is a window underneath and emits `window`.
- `GalleryThumbnails` is its thumbnail strip and can live separately.
- `ImageZoom`: wheel, drag, double click; `v-model:zoom`; classes `--zoomed`, `--pannable`.
- `Video`: `src` or `provider`; keys `Space` / `K`, `M`, `F`, `J` / `L`, arrows, `Home`, `End` (`keyboard=false` turns them off); state classes `--playing`, `--loading`, `--error`.

## 7. Commerce and Choice

- `Quantity`: collapsed while the value is `0` unless `alwaysOpen`; the minus button becomes remove (`removable`) at `min` or when the next step reaches zero; events `change`, `add`, `remove`, `increment`, `decrement`.
- `SelectionCard`: a checkbox when `multiple` or standalone, a radio in a group; `v-model:selected` with `valueVariant`.
- `ProductCard` composes `CardMedia`, price, rating and actions; `unavailable` makes the actions inert.
- `CardMedia` is the picture area; `autoplayOnHover` runs its carousel under the mouse pointer (not on touch).
- `Rating`, `Price` are display only and can output schema markup.
- `CartItem` has no state — update `quantity`, `selected`, `favorite` from its events.

## 8. Formatted Values

- `FormattedDate`, `FormattedFileSize`, `FormattedGeo`, `FormattedList`, `FormattedName`, `FormattedNumber`, `FormattedPercent`, `FormattedPhone`, `FormattedPlural`, `FormattedUnit` render a value by locale.
- A bad input shows `valueInvalid`. Use them instead of formatting in the template.
- `FormattedDate` renders a `time` element; before mount it shows the ISO value (safe for SSR).

## 9. Comments and Notifications

- `Comment` is an `article`. `like` gives the next state and the `id`; `likes` and `liked` change only through props. A rating is shown only when the rating props are filled.
- `CommentList` removes nothing by itself. On `remove` it keeps the focus inside the list, so update `list` in the handler.
- `NotificationItem` is clickable as a `button`, or an `a` with `href` / `to`; the remove button needs `removable`. `autoHide` hides the row itself after `remove`.
- `NotificationList` shows the read-all button only while some item is `unread`; `headerHide` drops the whole header, `readAllHide` only the button.
- `NotificationList` with `autoHide` (list, `itemAttrs` or item) hides removed rows locally; an id that leaves `list` is forgotten.

## 10. Social Links

- `SocialItem` builds the address from `type` and `value`; `href` wins, and a dangerous protocol is rejected.
- Without an address it renders a `span`. Networks that only give a username never become a relative link.
- The icon comes from `type`; without an icon the network name is the visible label.
- `target` is `_blank` by default and adds `rel="noopener noreferrer"`.
- `SocialList` has `role="group"` only when it is named by `ariaLabel` or `ariaLabelledby`.
