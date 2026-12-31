---
name: constructor-forms-mechanics
description: Field mechanics — field parts, shared include classes, value and validation flow, form registration, select, search, files, sliders. Use when building or debugging input constructors. For usage and validation rules use `ui-forms-inputs-validation-and-masks.md`.
---

# Forms and Fields Mechanics (`@dxtmisha/constructor`)

Prop lists, events, slots and expose are in `ai-types.md`.

## 1. How a Field Is Assembled

A field constructor renders `Field` (label, borders, icons, messages) around its own control and wires shared classes from `classes/Field/`:

| Class | Job |
| :--- | :--- |
| `FieldValueInclude` | value |
| `FieldChangeInclude` | whether the value was committed |
| `FieldValidationInclude` | checks and messages |
| `FieldEventInclude` | `focus`, `blur`, `input`, `change`, `v-model` |
| `FieldFormInclude` | registration in `Form` |
| `FieldElementInclude` | focus and access to the native element |
| `FieldArrowInclude` | steppers and carousel arrows |

A new field reuses these classes — do not re-implement value or validation logic.

Parts of `Field` can be used alone: `FieldLabel`, `FieldMessage` (one message: validation over warning over helper), `FieldCounter`.

The `default` slot of `Field` receives `binds` (`id`, `class`, `disabled`, `readonly`, `data-input`, `aria-invalid`, `aria-describedby`): bind them to the real control.

## 2. Value and Validation Flow

- Input is ignored while `disabled` or `readonly`.
- `*Lite` events carry the value item without the DOM event.
- **Errors stay hidden until the value is committed**: on `blur`, on `change`, or when the field starts with a value. A `validationMessage` prop shows at once.
- `blur` only commits; the `change` event follows the native change, a selection or clearing.
- `v-model` gets `undefined` while a mask is incomplete.

## 3. Form Registration

- A field with `name` inside a `Form` registers itself and unregisters on unmount.
- The form receives its value, validation and `toFocus`.
- `InputCode`, `Slider`, `Mask`, `Dropzone`, `InputFileDropzone` do not register.

## 4. Checkbox, Radio, Switch

- `Radio` and `Switch` are `Checkbox` with another input type and role.
- `v-model` is a `boolean`; with `valueVariant` it emits that value or `undefined`, and a group shares the choice through `v-model:selected`.
- Unchecking the selected variant sets `selected` to `valueVariantHide` (`'0'` by default), not to `undefined`.
- With `name` a hidden input sends `valueVariantHide` in a native form when unchecked.
- A radio is satisfied by `required` when any option of its group is selected.

## 5. Lists and Search

- `Select` (and `InputCountry`, `InputLanguage`, `MenuButton`, `MenuChip`) keeps the list in a `Menu`: `multiple` stays open, a single choice closes, `disabled` / `readonly` block it, with an empty `option` and no slot content it does not open. `selectionStyle="auto"` gives checkbox or radio marks. `SelectValue` shows the chosen value.
- Extra menu settings go through `menuAttrs`; its `windowAttrs` is replaced.
- `InputSearch`: `v-model` and `input` wait for `delay` and need `minQuery` characters (an empty string passes); `Enter` and leaving the field send at once.
- `InputPlace` asks the places service after `delay` and `minQuery`; the provider comes from `initMaps` (OpenStreetMap by default). `InputAddress` is its address variant with a geolocation button.
- `InputPhone` uses `InputPhoneDialCode` for the country code. `InputSocial` sets label, prefix and mask by the network type.

## 6. Codes, Text, Ranges

- `InputCode` renders `InputCodeItem` cells that handle paste and `Backspace`; it emits only `input`.
- `Textarea` with `autosize` grows through `TextareaAutosize` (a hidden clone).
- `SliderField` is `Slider` inside a field with value inputs. `Slider` exposes `increase` / `decrease`.
- `SegmentControl` behaves like tabs; its items are `SegmentControlItem`.

## 7. Files and Images

| Constructor | Behaviour |
| :--- | :--- |
| `Dropzone` | `v-model:files`, exposes `open`, `clear` |
| `InputFileDropzone` | no model: `add(files)`, `reject(files)` (by `maxFileSize`) |
| `InputImage` | image field with crop and resize to `maxPixel` |
| `InputFileItem` | one file row, emits `crop`, `delete`, `retry`; asks before deleting unless `confirmDelete` is `false` |
| `ImageCrop`, `CropArea` | crop coordinates; `CropArea` exposes `get`, `set`, `reset` |
| `InputFile` | drop zone with a file list: `v-model` is `InputFileValueItem[]`, `multiple` by default (`maxlength` limits the count, `counterShow` shows it); events `add`, `reject`, `delete`, `retry`, `crop`; exposes `open`, `clear` |

Uploading is yours: set `status` on the items.
