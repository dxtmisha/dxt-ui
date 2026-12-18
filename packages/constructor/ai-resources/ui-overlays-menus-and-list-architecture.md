---
name: ui-overlays-menus-and-list-architecture
description: Architecture and usage guide for overlays (`Window`, `Modal`, `Dialog`, `ActionSheet`, `Tooltip`, `Snackbar`, `MotionTransform`, `TeleportInclude`) and list/menu components (`List`, `ListItem`, `ListGroup`, `ListMenu`, `Menu`, `MenuButton`, `MenuChip`, `MenuCountry`, `MenuLanguage`, `ListDataRef`) across `@dxtmisha/constructor` and any consuming UI library. Use when building modals, dialogs, action sheets, tooltips, snackbars, popup menus, lists, selectable or lazy-rendered item lists, or teleported content.
---

# Overlays, Menus & Lists Architecture Guide

This guide covers overlay surfaces, teleportation, focus navigation, notification queues, menus, and structured lists in `@dxtmisha/constructor`, along with how to select and wire their concrete UI-library counterparts.

For related topics, see:
- `@dxtmisha/constructor:constructor-architecture-and-scaffolding.md` — constructor layer architecture and `DesignLogicAbstract`
- `@dxtmisha/constructor:constructor-component-scaffolding-and-child-wiring.md` — wrapping constructors into UI-library `.vue` components
- `@dxtmisha/constructor:constructor-vite-vue-ssr-design-system-setup.md` — Vite component auto-imports, SSR `Teleport` setup, and `design.config.json`
- `@dxtmisha/functional:a11y-web-ui-accessibility-wcag-and-aria.md` — ARIA dialog/listbox/menu patterns and keyboard focus management

---

## 1. Resolving Components from the Active UI Library

`@dxtmisha/constructor` defines **abstract constructor roles** (`Window`, `Modal`, `Dialog`, `ActionSheet`, `Tooltip`, `Snackbar`, `List`, `Menu`, etc.), while concrete Vue SFC wrappers belong to the project's active UI library package.

Before writing overlay or list markup:

1. **Identify the active UI package**: check `package.json` (`dependencies` / `devDependencies`), `design.config.json` (`name` / `project`), or `vite.config.ts`.
2. **Resolve exact component names & imports**: read the active library's `ai-types.md`, `ai-description.md`, `src/library/design.ts` (`componentsList`), `src/library/types.ts`, `dist/web-types.json`, or `package.json` `exports` to determine its prefix (`<Prefix><Constructor>`, e.g., `<Prefix>Modal`, `<Prefix>Menu`, `<Prefix>List`).
3. **Follow Vite plugin / import rules**: use `<prefix>-*` or `<Prefix>*` tags directly if the library's Vite plugin is active (`ui<Design>VitePlugin()`), otherwise import `<Prefix><Constructor>` from `<packageName>/<Prefix><Constructor>` (or `<packageName>`).
4. **Never hardcode another design system's prefix**: map strictly from the constructor role tables below to the active project's UI library.
5. **Study design-system-specific props**: each concrete UI library component adds its own props (variants, sizes, palettes, rounding, tokens) on top of `@dxtmisha/constructor` — **always study that component's props in the active library's `ai-types.md` / `props.ts`**.

---

## 2. Overlay Constructor Catalog (By Role)

| Constructor Role | Primary Use Case | Base / Composition | Key Props, Events & Expose |
| :--- | :--- | :--- | :--- |
| `Window` | Core anchored/floating or centered overlay surface | `Scrollbar`, `Button`, `Image`, `TeleportInclude` | `open` / `v-model:open`, `adaptive`, `persistent`, `autoClose`, `embedded`, `staticMode`; `WindowExpose` (`setOpen`, `toOpen`, `toClose`, `toggle`, `getOpen`, `getControl`, `getId`) |
| `Modal` | Standard dialog/drawer shell with header & action bars | Composes `Window`, `Bars`, `Actions`, `Image` | Inherits `WindowPropsInclude` & `WindowExposeInclude`, adds `#header` slot, `barsBackHide: true`, `imagePosition: 'top' \| 'left'` |
| `Dialog` | Confirmation / alert prompt with OK & Cancel actions | Extends `Modal` semantics + `Icon` | `success` / `error`, `buttonOk`, `buttonClose`, `clickOkAndClose: true`, `closeButton`, emits `ok` & `close` |
| `ActionSheet` | Mobile action sheet / bottom-edge panel | Composes `Window`, `Bars`, `Actions` | Inherits `Modal` slots/expose; `touchClose: true` closes sheet on swipe-down |
| `Tooltip` | Hover/focus informational popover | Uses `Arrow`, `LabelProps`, `DescriptionProps` | `open`, `disabled`, `interactive: true`, `delay: 64`, `delayHide: 0`, `indent: 4`, `top`, `embedded`, `inDom` |
| `Snackbar` | Floating notification queue container | Renders `SnackbarItem` list | `delay: 8000`, `limit`, `full`, `all`, `vertical`, `horizontal`, `origin`; emits `show` / `hide`; `SnackbarExpose` (`add`, `remove`, `clear`, `isItem`) |
| `MotionTransform` | Morphing expand/collapse section transition | Coordinates head & body elements | `open` / `v-model:open`, `clickOpen: true`, `autoClose: true`, `animationShow: true`, `inDom`, `ignore`, `ignoreSelector`, `tagBody: 'section'` |

---

## 3. `Window` Mechanics: Slots, Teleportation, Lifecycle & Focus

### Control Trigger Slot (`#control`) & Content Slots

`Window` coordinates trigger binding and ARIA relationships automatically via `WindowSlots`:

- **`#control="{ open, binds, class: controlClass, onClick, onKeydown, onContextmenu, classesWindow }"`**:
  - Bind `v-bind="binds"` onto the interactive trigger element. `binds` includes ARIA attributes (`aria-haspopup`, `aria-controls`, `aria-expanded` managed by `AriaStaticInclude`), control identifier class, and click/keydown/contextmenu handlers.
- **Content slots**: `#title`, `#default`, `#footer` (receiving `WindowControlItem`), plus `#header` on `Modal`, `Dialog`, and `ActionSheet`.

### SSR-Safe Teleportation (`TeleportInclude`)

- Unless `embedded: true` or `staticMode` is active, `WindowDesign` wraps the rendered overlay inside `TeleportInclude.render(...)`.
- `TeleportInclude` injects `'__ui-teleport-ssr-body__'` (falling back to `'body'`). In SSR / Nitro setups (`uiCreateApp`), apps provide a target container such as `'#teleports'` so server-rendered and hydrated DOM align cleanly.

### Adaptive Modes, Backdrop Rules & Coordination Classes

- **`adaptive` modes**: `'menu' | 'menuWindow' | 'modal' | 'modalDynamic' | 'actionSheetRight' | 'actionSheetBottom' | 'static'`.
- **Closing & interaction guards**: `persistent` (plays flash/wobble instead of backdrop dismiss), `autoClose`, `closeOnEsc`, `openOnArrowDown`, `contextmenu`, `overElement`, `closeButton`, `inert`, `inDom`.
- **Modifier classes exposed on `WindowControlItem.classesWindow`**:
  - `block` — blocks a parent window from closing when interacting with a child control.
  - `blockChildren` — prevents backdrop dismissal when clicking an element inside the window body.
  - `blockOther` — keeps underlying open windows open.
  - `close` — marks an inner element as an explicit close trigger.
  - `static` — opts out of `autoClose` / internal click handling.
  - `controlStatic`, `controlOpenOnly`, `controlActive` — fine-tune trigger control behavior and active state styling.

### Async Lifecycle Hooks & Focus Handling

- **Lifecycle hooks (`WindowPropsBasic`)**: `preparation()`, `beforeOpening()`, `opening()`, `beforeClosing()`, `closing()` (`NormalOrPromise<boolean | void>`), allowing async data loading (used by `MenuRequest`) or conditional transitions before/during open & close.
- **Focus restoration (`TabIndexInclude`)**: saves active element before opening and restores focus on close unless `disableFocusReturn: true` or `autoTabIndex: false`.
- **Directional Keyboard Navigation (`FocusDirectionInclude`)**: arrow-key item traversal keeping DOM focus on the parent container while managing `aria-activedescendant` and `.sys-focusDirection__item` / `.sys-focusDirection__item--active`.

---

## 4. List & Menu Constructor Catalog (By Role)

| Constructor Role | Primary Use Case | Base / Composition | Key Props, Events & Expose |
| :--- | :--- | :--- | :--- |
| `List` | Structured interactive item list | `ListItem`, `ListGroup`, `ListMenu`, `Input`, `ListDataRef` | `list`, `selected`, `focus`, `axis`, `divider`, `selectionStyle`, `showSearch`, `filterMode`, `highlight`, `lite`, `lazy`; `ListExpose` (`isSelected`, `getSelectedList`, `getSelectedNames`, `getSelectedValues`) |
| `ListItem` | Single list row | `IconTrailing`, `Badge`, `Progress`, `Skeleton`, `Checkbox`/`Radio` attrs | `tag`, `selectionStyle` (`'radio' \| 'checkbox' \| 'checkmark' \| 'none'`), `filterMode`, `divider`, `iconTop`, `iconAlign`, `controlPosition`, `lazy` |
| `ListGroup` | Expandable section group inside `List` | Accordion-style group item | Renders `itemGroupAttrs` head via `List.renderItemGroup` |
| `ListMenu` | Nested submenu branch inside `List` | Floating submenu item | Renders `itemMenuAttrs` head via `List.renderItemMenu` |
| `Menu` | Anchored dropdown/context menu | `Window`, `Bars`, `List`, `ListDataRef`, `MenuRequest` | `v-model:selected`, `list`, `ajax`, `request`, `cache`, `hideList`, `embedded`, `showSearch`, `filterMode`; `MenuExpose` (`loading`, `previous`, `next` + `WindowExposeInclude` + `ListExpose`) |
| `MenuButton` | Button-triggered dropdown selector | `Button` + `Menu` + `FieldSelectLiteProps` | `option`, `label`, `labelSeparator: ':'`, `hideLabelValue: true`, `hideValueIcon: true` |
| `MenuChip` | Compact chip-triggered dropdown selector | `Chip` + `Menu` + `FieldSelectLiteProps` | Shares `MenuButton` selection & formatting contract |
| `MenuCountry` | Country selector with flags & search | `Menu` + geo country data | `list` (ISO 3166-1 alpha-2 filter), `showPhoneCode`, `showSearch: true`, `filterMode: false`, `highlightLengthStart: 1`, `isSelectedByValue: true` |
| `MenuLanguage` | Language picker | Extends `MenuCountry` contract | Reuses `MenuCountryPropsBasic` & defaults for language lists |

---

## 5. Reactive List Model (`ListDataRef`, `ListType` & Performance)

Both `List` and `Menu` normalize data through `ListDataRef` (`@dxtmisha/functional`):

### Input Normalization & Item Types

- **Accepted `list` formats (`ListListInput`)**: arrays of item objects, `string[]`, `Record<string, Item>`, or `Record<string, string>`.
- **Field key remapping**: configure custom item property keys via `keyLabel` (default `'label'`) and `keyValue` (default `'value'`).
- **Supported `ListType` values**:
  - `'item'` — standard interactive row rendered via `ListItem`.
  - `'space'` / `'line'` — visual spacing or `role="separator"` divider.
  - `'subtitle'` — non-interactive section heading.
  - `'html'` — raw HTML block entry.
  - `'group'` / `'menu'` / `'menu-group'` — hierarchical collapsible group (`ListGroup`) or nested submenu (`ListMenu`).

### Search, Highlighting & Selection

- **`highlight` & `highlightLengthStart`** (default `2` in `ListDataRef`): marks matching text spans inside items (`LabelHighlight`).
- **`showSearch` & `filterMode`**: embeds a search `Input` (`inputSearchAttrs`) in `List`, filters visible items, and announces empty results in a `aria-live="polite"` region (`renderNone`).
- **`selected`, `min`, `max` & `selectionStyle`**: manages single or multi-select state (`ListSelectedList`) exposed via `getSelectedList()`, `getSelectedNames()`, and `getSelectedValues()`.

### Large Lists, Lazy Rendering & Async `MenuRequest`

- **Lite mode (`lite`, `liteThreshold`)**: `ListDataRef.liteData` strips heavy metadata fields once item count exceeds the threshold.
- **Intersection-based lazy items (`ListItemLazyPropsInclude`)**: supported on `List`, `ListItem`, and `Menu` via `lazy`, `lazyMargin`, and `lazyCacheHeight` (caches measured item height when off-screen to prevent scroll jump).
- **Async data fetching in `Menu` (`MenuRequest`)**: pass `ajax: string | (() => NormalOrPromise<ListRecord>)` (plus optional `request?: ApiFetch` and `cache?: boolean`). Data loads automatically during `Window` preparation with reactive `loading()` state.
