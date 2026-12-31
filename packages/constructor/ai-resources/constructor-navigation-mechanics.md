---
name: constructor-navigation-mechanics
description: Navigation mechanics — selected state, keyboard, accordion groups, sidebar modes, navigation panel menus, carousel autoplay, anchors. Use when building on tabs, sidebar or carousel constructors or debugging them. For usage use `ui-tabs-accordions-navigation-and-pagination.md`.
---

# Navigation Mechanics (`@dxtmisha/constructor`)

## 1. Tabs

- `Tabs` = `TabsNavigation` (buttons) + `MotionAxis` (panels). Panel slot name = tab `value`.
- Selection: `v-model:selected`. In a TypeScript template bind `:selected` + `@update:selected` on `Tabs`: the emitted type is wider than the prop.
- `TabItem` is one tab (`role="tab"`); it becomes a link when `to` / `href` is set, and a disabled link loses `href`.
- Keyboard: `←` / `→` (mirrored in RTL), `Home`, `End`, `Enter` / `Space`. Keys with `Alt`, `Ctrl`, `Meta` are left to the browser.
- `TabsNavigation` scrolls horizontally (`HorizontalScroll`).

## 2. Accordion and Steps

- `Accordion` = `Cell` head + `MotionTransform` body (`__head`, `__body`).
- `group`: opening one closes the others with the same name, anywhere on the page. State is request-safe (`ServerStorage`).
- `Steps`: `v-model` is the step number from `0`, clamped to the list. A step is clickable only with `clickable`; `linear` also blocks the steps after the current one.

## 3. Sidebar

- Two modes: overlay (opens over the page with a backdrop) and static. With `adaptive` the mode is read from a CSS variable set by the styles and follows `resize`; with `container` it follows the parent size.
- Open overlay: `Escape` closes it, the rest of the page becomes `inert`, focus moves in and returns.
- When a static panel turns back into an overlay, an open one closes itself; an overlay that turns static stays open as part of the page.
- `open` / `v-model:open`; elements `__backdrop`, `__panel`; classes `--open`, `--animated`.

## 4. Navigation Panel, List and Rail

- `NavigationPanel` has two views: full (`NavigationList`) and compact (`NavigationRail`).
- Compact: the `compact` prop forces it; with `adaptive` a narrow screen turns it on and the user can still expand it.
- Nested menus are slots named by the menu id: `openMenu(id)` or `v-model:menu`; `Escape` closes. Focus moves into the menu and back to the item.
- `NavigationList` is a `List` of `NavigationItem` links (`tag: 'a'`, `role: 'option'`).
- `NavigationRail` is a `listbox` of `NavigationRailItem`; a group opens its submenu in a window (`ListMenu`).

## 5. Breadcrumbs

- `Breadcrumbs` is a `nav` of `BreadcrumbItem`; `back` turns the arrow backwards.
- A `readonly` item is the current page (`aria-current="page"`, no link); `disabled` sets `aria-disabled`.

## 6. Carousel

| Feature | Behaviour |
| :--- | :--- |
| autoplay | `autoplay` (true or ms), otherwise off; not started with reduced motion |
| pause | on hover and on focus (both can be turned off), when the tab is hidden |
| `autoplayOnHover` | plays only while hovered |
| `pauseOnInteraction` | stops after the user moves it |
| input | scroll snap, arrows, keys (`←` / `→`, `Home`, `End`); mouse drag only with `drag` |

- `selected` counts from `1`. Events: `change`, `reachStart`, `reachEnd`, `scroll`, `autoplayChange`; expose `set`, `next`, `previous`, `play`, `pause`.
- `CarouselItem` is one slide; it reacts to clicks only with `click`.
- `CarouselMultiple` is the same carousel with several slides per view (`columns` or `itemWidth`).
- `CarouselPagination` is also **1-based** and can live separately; its marks are `CarouselPaginationItem` (`role="tab"`).

## 7. Bars and Anchor

- `Bars`: back button, title and buttons. With `actionLabel`, `actionDescription` or `actionBars` a second set replaces them while `action` is on — for selection mode.
- `Anchor`: heading with a link. It scrolls to itself when `location.hash` matches, with offset `shift` (64); `isCopy` copies the link; `hide` keeps only the scroll target; expose `go()`.

## 8. Pagination

The page buttons are one `Tab` stop, arrows move between them; a page out of range moves to the last one and emits the update.
