---
name: constructor-forms-properties
description: Per-component properties.json setup for Form, Input, Select, Checkbox, Radio, Switch, Slider, InputFile, Field and other inputs. Use when configuring fields, toggles, sliders or file inputs in a UI library; for JSON syntax use `@dxtmisha/constructor:constructor-component-properties-json-and-design-tokens.md`.
---

# Forms and Inputs: `properties.json`

Configure each component in the UI library file `src/components/Ui/<Name>/properties.json`, then run `npm run ui -- --name <Name>`.

Syntax: `@dxtmisha/constructor:constructor-component-properties-json-and-design-tokens.md`. Which component to take: `@dxtmisha/constructor:ui-forms-inputs-validation-and-masks.md`.

## 1. Rules

- Start with `"main": "{d.<name>}"` (camelCase name): it brings the constructor hooks. Never copy them by hand.
- Only set or extend the keys listed for the component. Tokens in examples are samples: use your library's tokens.
- A variable without default or fallback should get a value, otherwise its style has no effect.
- The look of text fields (`Input`, `Select`, `InputPhone` and others) is configured in `Field`; their own files only hold what is listed below.
- `Radio` and `Switch` inherit `Checkbox` (`link|checkbox`).

## 2. Components

### `Form`
No hooks.

### `Input`, `InputSearch`, `InputSocial`, `Textarea`
No own hooks: style `Field` (and `TextareaAutosize` for `Textarea`).

### `InputCode`
Style `#context`; `~validation` is the message state.
- Elements: `#context`
- Modifiers: `~validation`

```json
{
  "main": "{d.inputCode}",
  "#context": {"gap": "{sys.spacing.xs}"}
}
```

### `InputPhone`, `InputCountry`, `InputLanguage`, `Select`
No own hooks: style `Field`, `SelectValue` and `Menu`.

### `InputPlace`
Style `#input` and `#menu`.
- Elements: `#input` `#menu`

### `InputAddress`
Style `#input`, `#menu`, `#geolocation`.
- Elements: `#input` `#menu` `#geolocation`

### `Checkbox`
Style `#item` (box), `#icon`, `#label`, `#info`; `focus`, `checked`, `disabled` are hooks the library maps to `&__input` selectors. `~required` takes a `color` variable.
- Variables: `color`
- Elements: `#input` `#body` `#item` `#icon` `#loading` `#info` `#label`
- Modifiers: `~block` on by default; `~adaptive` (rightAlways); `~required`; `~itemCenter` on by default
- States: `focus` `checked` `disabled`

```json
{
  "main": "{d.checkbox}",
  "#body": {"gap": "{sys.spacing.md}"}
}
```

### `Radio`
Inherits `Checkbox`; override the shape and the checked mark.
- Inherits: `"link|checkbox": "{d.checkbox}"`

```json
{
  "main": "{d.radio}",
  "link|checkbox": "{?checkbox}"
}
```

### `Switch`
Inherits `Checkbox` and adds `#track`.
- Inherits: `"link|checkbox": "{d.checkbox}"`
- Elements: `#track`

### `SegmentControl`
Inherits `TabsNavigation` styling (through `link`); add `~size`.
- Inherits: `"link|button": "{d.TabsNavigation}"`
- A library usually adds: `~size`

### `Slider`
Set `height`, `railHeight`, `thumbSize`, `thumbAreaSize`, `thumbAreaShift`, `markSize`; style `#rail`, `#thumb`, `#select`, `#label`.
- Variables: `height`, `railHeight`, `thumbSize`, `thumbAreaSize`, `thumbAreaShift` (fallback `0`), `markSize`
- Elements: `#rail` `#thumb` `#thumbMin` `#thumbMax` `#track` `#marks` `#mark` `#label` `#select`
- Modifiers: `~selected`; `~disabled`; `~vertical`
- A library usually adds: `~size`

```json
{
  "main": "{d.slider}",
  "height": "{ref.spacing.10}",
  "railHeight": "{ref.spacing.2}",
  "thumbSize": "{ref.spacing.6}",
  "thumbAreaSize": "{ref.spacing.12}",
  "thumbAreaShift": "{ref.spacing.1}",
  "markSize": "{ref.spacing.1}"
}
```

### `SliderField`
Set `width`, `sliderMargin`, `markMargin`; style `#labelSlider` and inputs.
- Variables: `width`, `sliderMargin`, `markMargin`
- Elements: `#body` `#hidden` `#labelSlider` `#labelLeading` `#labelTrailing` `#input` `#inputMin` `#inputMax` `#value` `#valueMin` `#valueMax` `#slider`
- Modifiers: `~disabled`; `~vertical`

```json
{
  "main": "{d.sliderField}",
  "sliderMargin": "{sys.spacing.sm}",
  "markMargin": "{sys.spacing.lg}"
}
```

### `InputFile`
Style `#dropzone`, `#list`, `#item`; `~appearance` picks list, compact or tile.
- Elements: `#dropzone` `#list` `#item`
- Modifiers: `~disabled`; `~readonly`; `~appearance` (list, compact, tile) default `list`

### `InputFileDropzone`
Style `#body`, `#dropzone`.
- Elements: `#body` `#dropzone`
- Modifiers: `~disabled`; `~readonly`

```json
{
  "main": "{d.inputFileDropzone}",
  "#body": {"height": "{ref.spacing.64}"}
}
```

### `InputImage`
Style `#crop`, `#dropzone`, `#actions`; `~hasImage` is set by code.
- Elements: `#body` `#crop` `#dropzone` `#actions`
- Modifiers: `~disabled`; `~readonly`; `~hasImage` [no prop]
- A library usually adds: `~size`

```json
{
  "main": "{d.inputImage}",
  "#actions": {"padding-top": "{sys.spacing.x}"}
}
```

### `Dropzone`
Define the drag-over look in `~enter` (set by code).
- Elements: `#input`
- Modifiers: `~enter` [no prop]
- States: `disabled` `readonly`
- A library usually adds: `~blur`

### `ImageCrop`
Set `width` (read by code); style `#cropArea`, `#loading`.
- Variables: `width` (read by code)
- Elements: `#body` `#image` `#cropArea` `#loading`
- Modifiers: `~disabled`; `~readonly`

## 3. Subcomponents

### `Field`
Set the field geometry: `padding`, `space`, `height`, `border-*`; `focusWithin`, `warning`, `validation` are variable groups for those states. Define style variants (`~basic`, `~boxed`, `~tonal`, `~filled`, `~outlined`, `~classic`) and `~size`.
- Variables: `padding`, `space`, `height`, `border-width`, `border-color`, `border-opacity`, `border-radius`, `focusWithin`, `warning` (read by code), `validation` (read by code)
- Elements: `#body` `#input` `#title` `#label` `#text` `#scoreboard` `#left` `#right` `#space` `#border` `#required`
- Modifiers: `~selected`; `~block`; `~isValue`; `~basic`; `~boxed`; `~tonal`; `~filled`; `~outlined`; `~classic`; `~arrowCarousel`; `~arrowStepper`; `~arrowAlign` (center, right, left) default `right`; `~cancel` (auto, always, none) default `auto`; `~align` (center, right, left); `~width`
- States: `focus` `active` `readonly` `disabled`
- A library usually adds: `~size` `~blur`

```json
{
  "main": "{d.field}",
  "padding": "{??height} * {?sys.spacing.adaptive.md}",
  "space": "{sys.spacing.x}",
  "border-width": "{sys.spacing.outline}",
  "border-color": "{sys.palette.outline}",
  "border-opacity": "{sys.opacity.border}",
  "border-radius": "{??height} * {?sys.rounded.adaptive.md}",
  "focusWithin": {"color": "{sys.palette.primary}", "color-opacity": "{sys.opacity.primary.high}", "border-color": "{sys.palette.primary}", "border-width": "{ref.spacing.2px}", "outline-color": "{sys.palette.primary}", "outline-opacity": "{sys.opacity.border}", "outline-width": "{ref.spacing.1}", "caption": {"opacity": "{sys.opacity.surface.disabled}"}},
  "warning": {"color": "{sys.palette.warning}", "border-color": "{sys.palette.warning}", "_type": "var"},
  "validation": {"color": "{sys.palette.error}", "border-color": "{sys.palette.error}"}
}
```

### `FieldLabel`
Style `#label`, `#required`.
- Elements: `#label` `#required`

```json
{
  "main": "{d.fieldLabel}",
  "link|font": "{font.bodyMedium}"
}
```

### `FieldMessage`
Style `#info`, `#error`, `#fieldCounter`, `warning`.
- Variables: `padding`
- Elements: `#info` `#error` `#fieldCounter`
- Modifiers: `~validation` [no prop]
- States: `warning`

```json
{
  "main": "{d.fieldMessage}",
  "link|font": "{font.bodyMedium}"
}
```

### `FieldCounter`
Style the root and `#aria`.
- Elements: `#aria`
- Modifiers: `~dir`

### `TextareaAutosize`
Set `min-height`; `~autosize` is on by default.
- Variables: `min-height`
- Elements: `#clone`
- Modifiers: `~autosize` on by default
- A library usually adds: `~height`

### `Mask`
Set `color`, `color-opacity`, `caret-opacity`; style `#character` and `~placeholder`.
- Variables: `color`, `color-opacity` (fallback `1`), `caret-opacity` (fallback `1`)
- Elements: `#input` `#character` `#item`
- Modifiers: `~placeholder`; `~visible` on by default; `~visiblePartly`; `~align` (center, left, right); `~dir` (ltr, rtl)

```json
{
  "main": "{d.mask}",
  "color-opacity": "{sys.opacity.surface.disabled}"
}
```

### `InputCodeItem`
Set `paddingX`, `height`; style `~success`, `~error`, `~hide`.
- Variables: `paddingX`, `height`
- Elements: `#input` `#sub`
- Modifiers: `~success`; `~error`; `~hide`
- States: `disabled`
- A library usually adds: `~size` `~blur`

```json
{
  "main": "{d.inputCodeItem}",
  "paddingX": "{sys.spacing.x}"
}
```

### `InputFileItem`
Style `#thumbnail`, `#progress`, buttons; define `~status` and `~appearance`.
- Elements: `#thumbnail` `#body` `#label` `#caption` `#progress` `#actions` `#buttonCrop` `#buttonDelete` `#buttonRetry`
- Modifiers: `~selected`; `~disabled`; `~readonly`; `~appearance` (list, compact, tile) default `list`; `~status` (uploading, uploaded, error, idle) default `idle`

```json
{
  "main": "{d.inputFileItem}",
  "#thumbnail": {"background-color": "{sys.palette.onSurface}", "background-opacity": "{sys.opacity.overlay}"}
}
```

### `InputPhoneDialCode`
Style `#button` and `#menuCountry`.
- Elements: `#button` `#menuCountry`

### `SelectValue`
Style `#item`, `#trailing`, `~placeholder`.
- Elements: `#item` `#trailing`
- Modifiers: `~placeholder` [no prop]

```json
{
  "main": "{d.selectValue}",
  "#trailing": {"=?icon-width": "{ref.spacing.6}"}
}
```

### `SegmentControlItem`
Inherits `TabItem`; add segment look and `~size`.
- Inherits: `"link|tabItem": "{d.tabItem}"`
- A library usually adds: `~size`

```json
{
  "main": "{d.segmentControlItem}",
  "link|tabItem": "{?tabItem}"
}
```

### `CropArea`
Set `handleSize` (resize handle); style `#crop`, `#move`, side areas.
- Variables: `handleSize` (default `16px`)
- Elements: `#left` `#center` `#right` `#crop` `#move`
- Modifiers: `~readonly`; `~disabled`; `~disabledTop`; `~disabledRight`; `~disabledBottom`; `~disabledLeft`

```json
{
  "main": "{d.cropArea}",
  "handleSize": "{ref.spacing.8}"
}
```
