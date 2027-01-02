---
name: constructor-page-layout-mechanics
description: Layout mechanics — area context, Block family, grid, bleed, collage, widget grid, snippet. Use when building on layout constructors or when nested blocks render the wrong tag or level. For the catalog use `ui-page-layout-grids-and-galleries.md`.
---

# Page Layout Mechanics (`@dxtmisha/constructor`)

## 1. Area Context

- `Page`, `Section`, `Block`, `Group`, `Container` publish their `area` downward (`AreaInclude`, `setAreaValue`).
- `PageMain` (`page`) and `Footer` (`footer`) publish it too; they are plain wrappers with a `tag`.
- Children read it with `getAreaValue()`: `PageArea` picks the next level (`container` → page, `page` → section, `section` → block, `block` → group), `Area` renders the slot named after the area.
- `Page`, `Section`, `Group` are `Block` with other defaults: `tag` (`main`, `section`, `div`), `tagHeader` (`h1`, `h2`, `h4`; `Block` — `div`, `h3`). Change `tagHeader` to keep the heading order.
- `Block` elements: `__headline`, `__header`, `__description`, `__body`. Its heading is `Header` (`__label`, `__caption`, `__icon`), which also works alone.
- `align` (`stretch`, `start`, `center`, `end`, default `stretch`) of `Header` and `Footer` positions their content.

## 2. Containers and Grid

- `Container` limits the content width; `Grid` is 12 columns; `GridItem` `base` sets the span, `align` the vertical position.
- `Bleed` breaks out of the parent padding by the CSS variable `marginX` (mixin `mixinBleed`, `0` by default) — set it to the parent padding in the design styles.
- `Surface` takes the props and slots of `Cell` for its head (`__head`, `__body`).
- `Panel` is only a wrapper element with a `tag`; `Divider` is a line with `role="separator"`.

## 3. Collage

- `variant`: `standard`, `quilted`, `woven`, `masonryHorizontal`, `masonryVertical`.
- `images` renders `CollageItem`; `span` of an item (`wide`, `tall`, `large`, `huge`, `banner`) works in grid variants.
- `CollageBar` is the caption over a picture (`figcaption` with label, description, button); an item creates it only when there is something to show.
- `woven` and masonry are recalculated when the element resizes; item sizes come after images load.
- `v-model:selected` with `control` for selection.

## 4. Widget Grid

- `WidgetGrid` places `Widget` cells on a grid: `v-model:list`, `columns`, `rows`, cell sizes.
- `mode`: `auto`, `dense`, `free`, `rows`, `compact`; `collision` — what happens on overlap.
- `editable` enables moving and resizing by pointer and keyboard; `dragHandle` limits the grab area.
- Events `update:list`, `change`; the `item` slot renders the content.

## 5. Snippet and Dummy

- `Snippet` copies `value` on click, shows the copied state for `delayHide` and emits `copy`; if the clipboard write fails, nothing changes. The slot changes only the look — `value` is what gets copied.
- `Dummy` renders only its slot in a wrapper — a placeholder where a component is required.
