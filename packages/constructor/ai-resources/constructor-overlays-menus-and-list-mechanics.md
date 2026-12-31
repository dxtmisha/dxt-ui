---
name: constructor-overlays-menus-and-list-mechanics
description: Mechanics of Window, Modal, Dialog, Drawer, ActionSheet, Tooltip, Snackbar, MotionTransform, List and Menu — control classes, closing rules, hooks, attribute priority. Use when building on these constructors or debugging their behaviour. For the component catalog use `ui-overlays-menus-and-list-architecture.md`.
---

# Overlays, Menus and List Mechanics (`@dxtmisha/constructor`)

How these constructors behave and how to drive them from the component that uses them. `Ui*` is a placeholder component prefix, `<design>` is the class prefix of your library. Prop lists, types and defaults are in `ai-types.md`.

Window is the base of Modal, Dialog, Drawer, ActionSheet, ListMenu and Menu: read section 1 first.

## 1. Window

### 1.1 Control and slots

```vue
<UiWindow>
  <template #control="{ binds }">
    <UiButton v-bind="binds" label="Open" />
  </template>
  <template #default="{ classesWindow }">
    <button :class="classesWindow.close">Done</button>
  </template>
</UiWindow>
```

- Slots `control`, `title`, `default`, `footer` receive `binds`, `classesWindow`, `class`, `open`, `onClick`, `onKeydown`, `onContextmenu`. Put `v-bind="binds"` on the control — a library component, because TypeScript rejects `binds` on a native `<button>` (`aria-orientation` type). `open` is a `Ref` (`open.value`).
- `control` renders in place. The window is teleported to `body` (or the SSR target); with `embedded` or an active static mode it renders in place.
- `title` and `footer` stay fixed, `default` is the scrollable part.

### 1.2 Control classes

Take names from the slot's `classesWindow`, or outside slots from `new WindowClassesInclude('<design>').get()`.

| Key (`<design>-window--…`) | Put it on | Effect |
| :--- | :--- | :--- |
| `close` | element inside | Click closes this (nearest) window, even `persistent` |
| `static` | element inside or its wrapper | `autoClose` ignores it; on the same element it also cancels `close` |
| `controlStatic` | part of the control | Click there does not open |
| `controlOpenOnly` | control or its part | Repeated click does not close |
| `blockChildren` | inside the window body | Backdrop click does not close |
| `block` | wrapper of the control of another window B | Clicks inside B do not close the current one |
| `blockOther` | inside window A | While A is open, other windows ignore outside clicks |
| `persistent` | set by the constructor | Styling hook for the shake animation |

An open child window inside the body also blocks the backdrop click.

### 1.3 What closes it

| Action | Default | `persistent` | `autoClose` |
| :--- | :--- | :--- | :--- |
| Outside / backdrop click | closes | shakes | closes |
| Click inside | stays | stays | closes (except `static`) |
| `close` element, own control | closes | closes | closes |
| `Escape` | topmost closes | ignored | closes |

- `Escape` goes only to the topmost window: while a `persistent` one is on top, the windows below it do not close by `Escape`.
- `Tab` on the control that moves focus outside acts like an outside click.
- `embedded`: the user cannot close it. `closeOnEsc: false` disables `Escape`.
- `disabled`: the control does not open. `hide`: hidden and cannot be opened.
- `contextmenu`: opens by right click at the cursor or by `Shift+F10`, not by click or `Enter`. Without it `Enter` on a focused control opens; `openOnArrowDown` adds the down arrow.
- Menu windows: when a click closes a child menu window, the parent menu closes too.
- Very fast repeated clicks are ignored.

### 1.4 State, events, hooks

- `v-model:open`. Window watches only `open`: a constant `:open="true"` is not reapplied after the user closes it.
- Exposed: `toOpen`, `toClose`, `toggle`, `setOpen`, `getOpen`, `getControl`, `getId`. Event `window`: `{ id, element, control, open }`.
- `data-status`: `close` → `display` → `preparation` → `open` | `flash` → `hide` → `close`. `flash` skips the animation (`flash` prop, or switching from another window).

| Hook prop | When |
| :--- | :--- |
| `beforeOpening` | before rendering; `false` cancels |
| `preparation` | rendered, not positioned; awaited (load data here) |
| `opening` | after opening |
| `beforeClosing` | before the animation; `false` cancels |
| `closing` | after closing; may repeat, keep it idempotent |

- Closing waits for `transitionend` on the window or its body (1 s fallback): a custom style without a transition closes with that delay.

### 1.5 Position and attributes

- **CSS drives JS**: the computed `--sys-type-body` (`'--MENU--'`, `'--MENU-WINDOW--'`, `'--STATIC--'`) decides the behaviour, so `adaptive` plus media queries switch it. Keep the variable in custom styles.
- Static (in-page block): `static-mode` together with CSS `--STATIC--` (`adaptive="static"`).
- Menu position follows the control: `axis` `x` (side), `y` (below/above), `on` (over `overElement`); it flips when it does not fit.
- JS writes `--<design>-window-sys-inset-x/y`, `--<design>-window-origin-x/y`, `--<design>-window-sys-control-width/height`, `--<design>-window-sys-location`: read, do not set.
- DOM: `__teleport` > `.<design>-window[data-status][data-window-menu]` > `__body` > `__image`, `__close`, `__body__group` (title, `__body__context`, footer).
- `class`, `style`, `aria-label`, `aria-labelledby`, `aria-describedby` go to the root; other attributes to `__body`.

### 1.6 Accessibility

- A non-menu window with `inert` (default on) sets `aria-modal`; with `autoTabIndex` (default on) it also makes the rest of the page `inert`.
- `overscroll` (default on) locks page scroll under a non-menu window (a rule of `mixinWindow`, independent of `inert`).
- `autoTabIndex`: focus moves in and is trapped; it returns on close unless `disableFocusReturn`.
- Always name it with `ariaLabel` or `ariaLabelledby`.

### 1.7 Using Window in a constructor

- `WindowDesign` renders the components `scrollbar`, `button` (the close button; a library styles it through `compMod.button`) and `image`. Styles: `mixinWindow`.
- Inside another constructor use `WindowInclude` (`windowAttrs`): the constructor's defaults, then `windowAttrs` (wins), then the class. Exception: `preparation`, `opening`, `closing` set by the constructor win over `windowAttrs`.

## 2. Modal family

A Window with a layout; it has no element of its own, so it exposes the same methods as Window.

| Region | Scrolls | Slot |
| :--- | :--- | :--- |
| Bars (`bars*`), `__title` | no | `title` |
| `__header`, `__body` | yes | `header`, `default` |
| Actions (`actions*`), `__footer` | no | `footer` |

- Bars render when `barsHide` is off and there is something to show; Actions when `actionsHide` is off and the lists are filled. An action closes the window only with `classesWindow.close`.
- `barsBackHide` (default on): the corner close button is shown and the Bars back button is hidden; off reverses it.
- Plain attributes reach the Window (`<UiModal persistent auto-close>`). **Keys the constructor sets need `window-attrs`**: `adaptive`, `image*`, `closeButton`, `preparation`, `opening`, `closing`, aria links.
- `v-model:open` and `v-model:model-open` both work.
- New variant: extend `ModalAbstract` (defaults for Window, Bars, Actions) and `ModalDesignAbstract`.

### 2.1 Dialog

- Bars are off by default: use `label`, `description`, `icon` (slots `label`, `description`), shown in `__information` inside the scrollable part.
- `buttonOk` / `buttonClose`: unset = translated text, `string` = label, object = merged button attributes, `null` = removed.
- The Close button closes and emits `close` (only that button does; for any closing listen to `@update:open`). OK emits `ok` and closes while `clickOkAndClose` is on.
- `persistent` blocks the backdrop and `Escape`, the buttons still work.
- `success` / `error` replace the icon with `iconSuccess` / `iconError`. The corner button appears only with `closeButton`.
- Async confirm:

```vue
<UiDialog ref="dialog" label="Delete?" :click-ok-and-close="false" @ok="save" />
<!-- save(): await the request, then dialog.value?.toClose() -->
```

### 2.2 Drawer

- `position` (`right` by default, `left`, `top`, `bottom`) sets both `alignment` and `origin`: change placement only with `position`.
- The Window gets `dense`, no divider and right-aligned actions; `divider` draws the Drawer's own lines.
- A link or list item inside does not close it: add `classesWindow.close`.
- Embed it with `DrawerInclude` (`drawerAttrs`).

### 2.3 ActionSheet

- Uses `adaptive: 'actionSheetRight'` on all screens. For a bottom sheet: `:window-attrs="{ adaptive: 'actionSheetBottom' }"`; responsive values are defined by the library.
- `touchClose` (default on): dragging the Bars / `title` area (`__touch`) down closes it, also when `persistent` (`beforeClosing` can still cancel). On touch devices the handle `__tab` replaces the close button.
- Custom styles must keep `top: var(--sys-touch-move-y, 0)` on the block and `touch-action: none` on `__touch` (`mixinActionSheet` provides both).

## 3. Tooltip and Arrow

```vue
<UiTooltip label="Copy">
  <template #control="{ binds }">
    <UiButton v-bind="binds" icon="content_copy" />
  </template>
</UiTooltip>
```

- The control must receive `binds`. Nothing renders without `label`, `description` or a `default` / `description` / `body` slot, or when `disabled`.
- Opens on hover, keyboard focus and click. Closes on leaving (with a short delay, so the pointer can move into it), `Escape`, scroll, outside press.
- `interactive` (default): `region` with `aria-expanded`, `Tab` moves into it. Off: a plain `tooltip` with `aria-describedby` — use it for text without controls.
- `delayHide` closes it automatically (`0` = never). `top` asks for placement above; it flips when there is no room. `embedded` keeps it in place without events, `inDom` keeps it rendered.
- `open` shows it from code; exposed `toggle(open, flash)`; event `tooltip`.
- State classes `--preparation`, `--show`, `--move`, `--top`; JS writes `--<design>-tooltip-sys-x/y/shift`.
- Embed it with `TooltipInclude`: `tooltipLabel`, `tooltipDescription`, `tooltipAttrs`, slot `tooltip`.

`Arrow` is the pointer (used by Tooltip with `arrowShow`).

- Put it inside the box it belongs to: it copies the parent's background, border and radius, and adds its own class to that parent.
- `position: 'auto'` needs `elementTarget` (element or selector) and follows `scroll` and `resize`; a fixed side needs no target. Exposed `update()`.

## 4. Snackbar and SnackbarItem

`Snackbar` is one container; add items through its ref.

```ts
snackbar.value?.add({ value: 'saved', data: { label: 'Saved' } })
```

| Item field | Meaning |
| :--- | :--- |
| `value` | id; the same id replaces the item and restarts its timer |
| `data` | props of the item component |
| `delay` | ms before removal; negative = stays |
| `highPriority` | rendered as `aside` with the priority class |
| `component` | own component: receives the `data` fields as props, plus `value` and `onClose` (call `onClose(value)`) |

- Exposed: `add`, `remove(value)`, `clear`, `isItem`. Events `show`, `hide`: `(value, item)`.
- An empty container renders nothing. The timer starts when the item is really visible; hover pauses all timers; removal waits for the `--hide` transition.

`SnackbarItem` is the default item.

- Content: `label`, `description`, `html` (raw HTML — sanitize it), slot `body`, or `component` with `componentProps`; icons, actions.
- `button` (label or attributes) adds an action button; `closeButton` (default on, needs `iconClose`, which a library sets) emits `close`, which removes the item from its container.
- `error` makes it `role="alert"` / assertive, `success` makes it `status` / polite, unless `role` is set.

## 5. MotionTransform

A `head` that expands into a `body`. Slots receive `isOpen`, `isShow`, `classes`, `idControl`, `idBody`, `binds`.

- **Mode is set by CSS**: with `--sys-type-body: '"--WINDOW--"'` it opens as a window over the page (teleport, `dialog`, the rest `inert`); with `adaptive="planeAlways"` it expands in place. Responsive variants are defined by the library.
- `clickOpen` (default): the head toggles by click, `Enter`, `Space`.
- `autoClose` (default): outside click closes it **only in place mode**; exclude elements with `ignore` or `ignoreSelector`.
- `Escape` closes the window mode, and the in-place mode only with `clickOpen` and an `adaptive` other than `planeAlways`.
- Classes (`<design>-motionTransform--…`): `close` closes, `none` does not toggle, `click` toggles inside a `none` area, `noneGlobal` is ignored by the outside-click handler. Outside slots: `MotionTransformClassesInclude`.
- `closeButton` is shown only in window mode. `section` keeps the head visible, `inDom` keeps the body rendered.
- `v-model:open`; exposed `toOpen`, `toClose`, `toggle`, `setOpen`, `getOpen`, `isShow`; events `transform`, `transformLite` (`{ type, open }`).
- Embed it with `MotionTransformInclude` (`motionTransformAttrs`). `Accordion` is built on it.

## 6. List

```ts
const list = [
  { label: 'Edit', value: 'edit' },
  { type: 'line' },
  { type: 'group', label: 'More', value: [{ label: 'Archive', value: 'archive' }] }
]
```

- Also accepts `string[]` and records. Field names are changed with `keyLabel`, `keyValue`.
- `type`: `item` (default), `space`, `line`, `subtitle`, `html`, `group` (inline, `ListGroup`), `menu` (submenu, `ListMenu`). Children of `group` / `menu` are in `value`.
- `html` renders the slot named as `value`; without such a slot it puts `label` in as raw HTML (sanitize it).
- **List does not change the selection**: pass `selected` and update it from `@click-lite="({ value }) => …"`. Events: `click`, `clickLite`, `clickTo`, `close`.
- Keyboard works while focused, or always with `control`: arrows, `Enter` / `Space` / `→` open, `Escape` / `←` go back (`close` at the top level), `Home`, `End`. Typing highlights matches and, with `control`, jumps to them.
- `showSearch` adds an input; `filterMode` hides non-matching items and shows a "not found" status; matching starts from `highlightLengthStart` characters.
- `lazy` renders off-screen items lightly; `lite` with `liteThreshold` drops heavy fields.
- Attributes: `itemAttrs` for all rows; `itemGroupAttrs`, `itemMenuAttrs`, `itemManagementAttrs` (group and submenu heads).
- Exposed: `isSelected`, `getSelectedList`, `getSelectedNames`, `getSelectedValues`.

### Rows

- `ListItem`: renders `a` with `to` / `href`, otherwise `div` (`tag` overrides). `selected` sets `aria-checked` for checkbox / radio / switch roles and `aria-selected` for `option`; the `--selected` class appears only without `selectionStyle`. `progress` blocks clicks.
- `ListGroup`: head plus body on an in-place `MotionTransform`. It stays open while it holds the selected, focused or highlighted item, or with `open`.
- `ListMenu`: a row whose submenu is a `menu` Window without `inert` and focus trap; it opens to the side (below for a horizontal first level).

## 7. Menu

Window plus List, optional Bars.

```vue
<UiMenu v-model:selected="value" is-selected-by-value :list="list">
  <template #control="{ binds }">
    <UiButton v-bind="binds" label="Actions" />
  </template>
</UiMenu>
```

- **Without `is-selected-by-value` a click does not emit `update:selected`** (and it works for a single value only; handle multiple selection in `@click-lite`).
- `autoClose` is on: any click closes; group and submenu heads, separators and search are `static`. For multi-select set `:auto-close="false"`.
- **Plain attributes do not reach the Window** (they go to the content): use `window-attrs`. The Menu's own `preparation`, `opening`, `closing` cannot be replaced; `beforeOpening`, `beforeClosing` and `adaptive` can.
- The list behaves as a listbox; pass `role-list="menu"` for an action menu.
- `Escape` is handled by the List; with `hide-list` (own content) by the Window.
- Data: `list`, or `ajax` (URL or function) / `request`, loaded on each opening unless `cache`; slots get `loading`. Lists of `liteThreshold` rows or more open in the light mode.
- With `is-selected-by-value`, `previous()` / `next()` move the selection by `step` and emit `updateValue`. `clickSlot` fires for `[data-value]` elements in your slots.
- Slots: `control`, `title`, `contextTop`, `contextBottom`, `footer`, plus List `html` slots.
- Embed it with `MenuInclude` (`menuAttrs`): here the constructor's values **win** over `menuAttrs`.

### 7.1 Ready variants

- `MenuButton`, `MenuChip`: a Button / Chip trigger that behaves like `Select` — form field with value and validation, data from `option`. `multiple` keeps the menu open, `disabled` / `readonly` block it, with an empty `option` and no slot content it does not open. Configure the Menu with `menuAttrs`; `menuAttrs.windowAttrs` is replaced by the constructor.
- `MenuCountry`: Menu filled with countries for `language`, with search, `isSelectedByValue` on. `list` limits the codes; `showPhoneCode` shows dialing codes and groups countries that have several. Events `update:selected`, `click`, `window`, `updateValue`.
- `MenuLanguage`: the same with languages.
- Inside constructors use `MenuCountryInclude` (`menuCountryAttrs`, `countryList`) and `MenuLanguageInclude` (`menuLanguageAttrs`).
