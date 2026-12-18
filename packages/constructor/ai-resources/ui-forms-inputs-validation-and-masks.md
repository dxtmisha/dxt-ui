---
name: ui-forms-inputs-validation-and-masks
description: Example-driven guide for using form and input UI components (Form, Input, InputPhone, InputCode, InputSearch, InputSocial, Textarea, Select, Checkbox, Switch, Radio, Slider, SliderField, InputImage, InputFileDropzone, Dropzone, Mask, Field, FieldLabel, FieldMessage, FieldCounter), Form expose (FormExpose), configuring HTML5/cross-field validation (validationCode, match), input masks, and v-model bindings in Vue 3 UI libraries built on @dxtmisha/constructor. Use when building forms, wiring inputs, configuring masks, or validating user input.
---

# Forms, Fields, Validation & Input Masks

Practical guide for using ready-made form controls, validation props, input masks, and `v-model` bindings in Vue 3 UI libraries built on `@dxtmisha/constructor`.

> **Verify your active UI library first**:
> - `Ui*` (`<UiForm>`, `<UiInput>`, `<UiSelect>`) in the examples below is a placeholder prefix. Replace it with your project's component prefix (from `package.json`, `vite.config.ts`, `src/library/design.ts`, or `ai-types.md`).
> - **Not every design system includes all components listed below** — always check your active UI library's exports (`ai-types.md` / `package.json`) to confirm a component exists before using it.
> - **Design-system-specific props**: each concrete UI library component adds its own props (variants, sizes, palettes, rounding, tokens) on top of `@dxtmisha/constructor` — **always study that component's props in the active library's `ai-types.md` / `props.ts`**.

Related guides: `@dxtmisha/constructor:constructor-component-scaffolding-and-child-wiring.md`, `@dxtmisha/constructor:constructor-vite-vue-ssr-design-system-setup.md`, `@dxtmisha/functional:a11y-web-ui-accessibility-wcag-and-aria.md`.

---

## 1. Component Imports & `v-model` Sync

If Vite auto-import (`ui<Design>VitePlugin()`) is enabled, `<prefix>-*` / `<Prefix>*` tags work in templates automatically. Otherwise import components from `<packageName>/<Prefix><Component>` (or `<packageName>`).

Most field components emit both `update:modelValue` and `update:value`, plus enriched validation events (`input`, `input-lite`, `change`, `change-lite`):

```vue
<script setup lang="ts">
import { ref } from 'vue'
import type { FieldValidationItem } from '@dxtmisha/constructor'
// Or rely on Vite plugin auto-imports; replace '@scope/ui-lib' and 'Ui*' with your active library
import { UiCheckbox, UiInput, UiInputPhone, UiSelect } from '@scope/ui-lib'

const email = ref('')
const phone = ref('')
const phoneCountry = ref('VN')
const phoneE164 = ref<string | undefined>()
const phoneDigits = ref<string | undefined>()
const role = ref('editor')
const selectedPlans = ref<string | undefined>('pro')
const accepted = ref(false)

function onEmailInput(event: InputEvent | Event, item: FieldValidationItem<string>) {
  // item -> { status, value, valueInput, validationMessage, validityMessage, validity, isFull, detail }
  console.info('Typing:', item.value, 'valid:', item.status)
}
</script>

<template>
  <!-- Standard v-model + validation events -->
  <UiInput
    v-model="email"
    type="email"
    label="Email"
    required
    @input="onEmailInput"
    @change-lite="(item) => console.info('Committed:', item.value)"
  />

  <!-- Named v-model:* bindings on InputPhone -->
  <UiInputPhone
    v-model="phone"
    v-model:country="phoneCountry"
    v-model:e164="phoneE164"
    v-model:digits="phoneDigits"
    label="Phone"
  />

  <!-- Select -->
  <UiSelect
    v-model="role"
    label="Role"
    :option="[
      { label: 'Admin', value: 'admin' },
      { label: 'Editor', value: 'editor' }
    ]"
  />

  <!-- Checkbox boolean v-model vs group v-model:selected -->
  <UiCheckbox v-model="accepted" label="Accept terms" required />
  <UiCheckbox v-model:selected="selectedPlans" value-variant="pro" label="Pro plan" />
</template>
```

- **One-way controlled mode**: pass `:value="..."` instead of `v-model` and listen to `@update:value`, `@input-lite`, or `@change-lite`.
- **Masked & option-value sync**: `v-model` updates to `undefined` while an input mask is incomplete, or emits `valueVariant` when `value-variant` is set on `Checkbox`, `Radio`, or `Switch`.
- **Template ref API**: field refs expose `value`, `getValue()`, `setValue(val)`, `clear()`, `isChanged()`, `checkValidity()`, and `getValidationMessage()`.

---

## 2. Form Coordination (`UiForm`)

Wrap named fields inside `<UiForm>` to collect values, synchronize `v-model`, reset to initial values, and run form-level validation:

```vue
<script setup lang="ts">
import { ref } from 'vue'
import type { FormElementsValues, FormExpose } from '@dxtmisha/constructor/Form'

const formRef = ref<FormExpose>()
const formValues = ref<FormElementsValues>({
  email: 'alice@example.com',
  role: 'editor',
  agree: true
})

function handleSubmit(event: SubmitEvent) {
  event.preventDefault()

  if (!formRef.value?.checkValidity()) {
    return
  }

  console.info('Submit payload:', formRef.value.getValues())
}

function patchEmail() {
  formRef.value?.setValues({ email: 'bob@example.com' }) // Keeps other fields intact & emits model
  // formRef.value?.setValuesAll({ email: 'bob@example.com' }) // Clears omitted fields
  // formRef.value?.set('email', 'bob@example.com') // Sets single field value
}
</script>

<template>
  <UiForm
    ref="formRef"
    v-model="formValues"
    @input-values="(values) => console.info('Live values:', values)"
    @change-values="(values) => console.info('Changed values:', values)"
    @submit="handleSubmit"
  >
    <UiInput name="email" type="email" label="Email" required />
    <UiInput name="password" type="password" label="Password" minlength="8" required />
    <UiInput name="confirmPassword" type="password" label="Confirm" match="password" required />
    <UiSelect
      name="role"
      label="Role"
      :option="[{ label: 'Admin', value: 'admin' }, { label: 'Editor', value: 'editor' }]"
    />
    <UiCheckbox name="agree" label="Agree to terms" required />

    <template #footer>
      <button type="button" @click="patchEmail">Fill Email</button>
      <button type="button" @click="formRef?.reset()">Reset</button>
      <button type="submit">Submit</button>
    </template>
  </UiForm>
</template>
```

### Form Behavior & Caveats

- **Components that auto-register with `<UiForm>` when given `name`**: `Input`, `InputPhone`, `InputSearch`, `InputSocial`, `Textarea`, `Select`, `Checkbox`, `Switch`, `Radio`, `SliderField`, `InputImage`, `MenuButton`, and `MenuChip`.
- **Components that do NOT auto-register with `<UiForm>`**: `InputCode`, `Slider`, `Mask`, `Dropzone`, and `InputFileDropzone`. (`InputCode`, `Slider`, and `Mask` render `<input type="hidden" :name="name">`, so they work with `<UiForm native>` or native `<form>` submission, not with default `<UiForm>` state.)
- **Native HTML mode (`native`)**: validates and collects native `<input>`, `<textarea>`, and `<select>` elements inside `<form>` instead of UI component bindings.
- **`checkValidity()`**: `formRef.checkValidity()` returns `true` when all registered fields are valid and `false` otherwise; it does not expose per-field error maps on `FormExpose` and does not mark untouched fields as changed/dirty.
- **Reset & submit**: initial `value` / `modelValue` is saved on mount so `formRef.reset()` restores starting values; `<form>` renders with `novalidate="true"` and supports `#header`, `#default`, and `#footer` slots. Calling `formRef.submit()` triggers native `requestSubmit()` (firing `@submit`) with fallback to `submit()`.

---

## 3. Component Catalog & Usage Examples

### Components Quick Reference

| Component | Model / Events Contract | Key Props & Features |
|---|---|---|
| `Form` | `v-model` / `value`: `FormElementsValues`; emits `input*`, `change*`, `reset`, `submit` | `native`, `action`, `method`, `enctype`, `target`, `autocomplete`; `FormExpose` |
| `Input` | `v-model` / `value`: `NumberOrString`; `FieldBasicEmits` | Auto-activates mask for numeric/date types, password visibility toggle, `arrow` steppers |
| `InputPhone` | `v-model` + `v-model:country`, `:digits`, `:e164`; `FieldBasicEmits` | Country dial-code selector, `country-default`, `country-block`, `country-readonly`, `format-output`, `phone-match` |
| `InputCode` | `v-model` / `value`: `string`; emits `input(value)` | `length` (`4`), `match` (`/[0-9]/`), `autocomplete: 'one-time-code'`, `input-mode: 'numeric'`, `success`, `loading`, `validation` |
| `InputSearch` | `v-model` / `value`: `string`; `FieldBasicEmits` | `min-query` (`2`), `delay` (`320` ms), `input-mode: 'search'`, search icon |
| `InputSocial` | `v-model` / `value`: `string`; `FieldBasicEmits` | `social-type` automatically sets `label`, `prefix`, `suffix`, `icon`, and hidden input mask |
| `Textarea` | `v-model` / `value`: `string`; `FieldBasicEmits` | `rows`, `cols`, `wrap`, `field-sizing`, `autosize` |
| `Select` | `v-model` / `value`: selected value or array; `FieldBasicEmits` | `option`, `multiple`, `show-search`, `filter-mode`, `edit-value` |
| `Checkbox` | `v-model`: `boolean`, `v-model:selected`: `string`; `FieldBasicEmits` | `value-variant`, `value-variant-hide` (`'0'`), `indeterminate`, `label-props`, `description-props` |
| `Switch` | Same contract as `Checkbox` | Toggle switch UI with `role="switch"` |
| `Radio` | Same contract as `Checkbox` (`type="radio"`) | Mutually exclusive selection via `v-model:selected` + `value-variant` |
| `Slider` | `v-model` / `value`: number or `[number, number]`; emits `input*` / `change*` | `min` (`0`), `max` (`100`), `step` (`1`), `multiple`, `minimum-distance` (`1`), `marks`, `magnet`, `vertical` |
| `SliderField` | `v-model` / `value`: number or `[number, number]`; `FieldBasicEmits` | Labeled slider with `show-value`, `show-input`, `show-value-in-label` |
| `InputImage` | `v-model` / `value`: `InputImageItem`; `FieldBasicEmits<FieldFileValue>` | `accept: 'image/*'`, `crop`, `max-pixel` (`1280`), `max-file-size` |
| `InputFileDropzone` | No `v-model`; emits `add(files: File[])`, `reject(files: File[])` | `accept`, `multiple`, `max-file-size`, `label`, helper/validation messages; `open()` |
| `Dropzone` | `v-model:files`: `FileList \| undefined`; emits `update:files` | `accept`, `multiple`, drag-and-drop; `open()`, `clear()` |
| `Mask` | `value` / `value-default` (no `v-model`); emits `input*`, `change*` | Pattern, numeric, currency, date/time masks, rubber groups, per-group validation |
| `Field` | Wrapper layout with label, messages, counter, clear (`cancel`), `arrow` | Slots `#default`, `#leading`, `#trailing`, `#label`, `#caption`, `#prefix`, `#suffix` |
| `FieldLabel` | Label element (`for`, `required`) | Supports embedded counter and loading progress |
| `FieldMessage` | Status messages (`validation-message`, `warning-message`, `helper-message`) | Priority (`validation` > `warning` > `helper`), `force-show`, `has-html-code` |
| `FieldCounter` | Character count display (`counter`, `maxlength`, `maxlength-once`) | `template` (`[c]` / `[m]`), `text-character-limit` / `text-character-remaining` screen-reader alerts |

> `InputFile` is currently an unimplemented placeholder; use `InputFileDropzone`, `InputImage`, or `Dropzone`.

### Phone, OTP Code, Search & Social Examples

```vue
<script setup lang="ts">
import { ref } from 'vue'
import type { InputPhoneValidationContext } from '@dxtmisha/constructor/InputPhone'

const phone = ref('')
const e164 = ref<string | undefined>()
const otp = ref('')
const query = ref('')
const telegram = ref('')

// Custom phone rule: return true | '' (valid), false (default message), or string (custom error)
const phoneMatch = {
  VN: (context: InputPhoneValidationContext) =>
    context.digits.length === 11 || 'Enter a valid 9-digit Vietnamese mobile number'
}
</script>

<template>
  <!-- International phone with masked v-model, v-model:e164 binding, and per-country validation -->
  <UiInputPhone
    v-model="phone"
    v-model:e164="e164"
    name="phone"
    label="Phone"
    country-default="VN"
    format-output="mask"
    :phone-match="phoneMatch"
    required
  />

  <!-- 6-digit OTP input (auto-focuses next box, handles paste & backspace) -->
  <UiInputCode
    v-model="otp"
    label="Verification code"
    :length="6"
    :loading="false"
    :success="otp.length === 6"
    @input="(code) => console.info('Code:', code)"
  />

  <!-- Debounced search (fires after >= 2 chars and 320 ms pause) -->
  <UiInputSearch
    v-model="query"
    :min-query="2"
    :delay="320"
    @input-lite="(item) => console.info('Search API:', item.value)"
  />

  <!-- Social handle field: adds Telegram label, 'https://t.me/' prefix, icon & hidden mask -->
  <UiInputSocial v-model="telegram" name="telegram" social-type="telegram" />
</template>
```

### Select, Radio Group, Range Slider & File/Image Examples

```vue
<script setup lang="ts">
import { ref } from 'vue'
import type { InputImageItem } from '@dxtmisha/constructor/InputImage'

const tags = ref<string[]>([])
const delivery = ref('courier')
const priceRange = ref<[number, number]>([20, 80])
const avatar = ref<InputImageItem>()
const droppedFiles = ref<FileList>()
</script>

<template>
  <!-- Multi-select dropdown with search filtering -->
  <UiSelect
    v-model="tags"
    name="tags"
    label="Tags"
    multiple
    show-search
    filter-mode
    :option="[
      { label: 'Frontend', value: 'fe' },
      { label: 'Backend', value: 'be' },
      { label: 'Design', value: 'ux' }
    ]"
  />

  <!-- Mutually exclusive Radio options sharing v-model:selected -->
  <UiRadio v-model:selected="delivery" name="delivery" value-variant="courier" label="Courier" />
  <UiRadio v-model:selected="delivery" name="delivery" value-variant="pickup" label="Store pickup" />

  <!-- Labeled two-thumb SliderField with numeric input boxes -->
  <UiSliderField
    v-model="priceRange"
    name="price"
    label="Price range"
    :min="0"
    :max="200"
    :step="5"
    multiple
    show-input
    show-value-in-label
  />

  <!-- Image upload with preview, resize (maxPixel), and crop coordinates -->
  <UiInputImage
    v-model="avatar"
    name="avatar"
    label="Profile photo"
    :max-pixel="1024"
    :max-file-size="5 * 1024 * 1024"
  />

  <!-- File dropzone (events-only; or use UiDropzone with v-model:files) -->
  <UiInputFileDropzone
    label="Attachments"
    accept=".pdf,.png"
    multiple
    :max-file-size="10 * 1024 * 1024"
    @add="(files) => console.info('Accepted:', files)"
    @reject="(files) => console.warn('Too large:', files)"
  />
  <UiDropzone v-model:files="droppedFiles" accept="image/*" multiple />
</template>
```

---

## 4. Validation, Error Messages & Cross-Field Matching

Configure constraints with native HTML props (`required`, `minlength`, `maxlength`, `min`, `max`, `step`, `pattern`), custom `ValidityState` message maps (`validation-code`), explicit server errors (`validation-message`), and password matching (`match`):

```vue
<script setup lang="ts">
import { ref } from 'vue'

const password = ref('')
const confirmPassword = ref('')
const serverError = ref('')
const bio = ref('')
</script>

<template>
  <UiInput
    v-model="password"
    name="password"
    type="password"
    label="Password"
    minlength="8"
    required
    :validation-code="{
      valueMissing: 'Password is required.',
      tooShort: 'Must be at least 8 characters.'
    }"
  />

  <!-- Cross-field matching (supported on Input) -->
  <UiInput
    v-model="confirmPassword"
    name="confirmPassword"
    type="password"
    label="Confirm password"
    required
    :match="{
      name: 'password',
      validationMessage: 'Passwords do not match.'
    }"
  />

  <!-- Explicit external error + advisory messages + counter -->
  <UiInput
    v-model="bio"
    name="bio"
    label="Bio"
    maxlength="120"
    counter-show
    counter-template="[c] / [m]"
    helper-message="Visible on your public profile."
    :validation-message="serverError"
  />
</template>
```

### Validation Rules & Behavior

1. **Resolution order**:
   1. **Explicit `validation-message`**: marks the field invalid immediately and shows the error right away (even before blur).
   2. **Mask / live input length check**: mask validation results or live `minlength` checks during typing.
   3. **Client-side HTML5 constraint check**: runs in the browser (SSR-safe) using `type`, `name`, `required`, `multiple`, `step`, `min`, `max`, `minlength`, `maxlength`, `accept`, `pattern`, and `input-attrs`. Built-in default patterns apply automatically for `type="email"` and `type="password"`, and numeric bounds (`min`/`max`/`step`) are enforced on `'text'`, `'number-format'`, and `'currency'` inputs.
   4. **Cross-field matching (`match`)**: supported on `Input`; compares against the target field by `name`, CSS selector, or `HTMLInputElement`.
2. **`validation-code`**: accepts either a single fallback `string` or a `ValidityState` dictionary (`valueMissing`, `typeMismatch`, `patternMismatch`, `tooShort`, `tooLong`, `rangeUnderflow`, `rangeOverflow`, `stepMismatch`, `customError`).
3. **When errors appear**: constraint and `match` errors stay hidden until `blur`, an explicit committed `change`, or a non-empty initial `value`/`modelValue`.
4. **Messages & counter**: when multiple messages exist, visual priority is `validation-message` > `warning-message` > `helper-message`. The character counter displays only when `counter-show` is `true` alongside `counter` or `maxlength`.
5. **`input-mode` & `autocomplete`**: `input-mode` (`numeric`, `decimal`, `tel`, `email`, `url`, `search`) is inferred from `type` unless overridden. Note that `Input` defaults `autocomplete` to `'off'`, so pass `autocomplete="email"` etc. explicitly when browser autofill is desired.

---

## 5. Input Masks

### Using Masks Through `UiInput` (Recommended for `v-model`)

`UiInput` activates masking automatically when `mask` is passed **or** `type` is `'number'`, `'number-format'`, `'currency'`, `'datetime'`, `'date'`, `'year-month'`, `'time'`, or `'hour-minute'` (disable with `mask-none`):

```vue
<script setup lang="ts">
import { ref } from 'vue'

const price = ref<string | number>('1250.5')
const birthDate = ref('')
const cardOrId = ref('')
const customCode = ref('')
</script>

<template>
  <!-- 1. Auto-activated currency & date masks -->
  <UiInput v-model="price" type="currency" currency="USD" label="Price" />
  <UiInput v-model="birthDate" type="date" label="Birth date" />
  <UiInput v-model="price" type="number-format" :fraction="true" label="Flexible decimals" />

  <!-- 2. Custom pattern mask & multi-template switching -->
  <UiInput
    v-model="cardOrId"
    label="Document ID"
    :mask="{ mask: ['***-***', '***-***-****'], visiblePartly: true }"
  />

  <!-- 3. Per-token special config with rubber group & full-value regex check -->
  <UiInput
    v-model="customCode"
    label="SKU"
    :mask="{
      mask: 'AA-**',
      special: {
        A: { match: /[A-Z]/, view: 'A' },
        '*': { match: /[0-9]/, rubber: true, maxLength: 5 }
      },
      check: '^[A-Z]{2}-[0-9]{2,5}$'
    }"
  />
</template>
```

### Standalone `<UiMask>` (No `v-model`)

`<UiMask>` reads `value` / `value-default` and emits `input` / `input-lite` / `change` / `change-lite` (it does **not** accept `modelValue` or emit `update:modelValue`):

```vue
<script setup lang="ts">
import { ref } from 'vue'
import type { FieldValidationItem } from '@dxtmisha/constructor'
import type { MaskExpose } from '@dxtmisha/constructor/Mask'

const maskRef = ref<MaskExpose>()
const dateValue = ref('2026-05-15')

function onMaskInput(event: InputEvent, item: FieldValidationItem<string>) {
  if (item.isFull && item.status) {
    dateValue.value = item.value
  }
}
</script>

<template>
  <UiMask
    ref="maskRef"
    type="date"
    :value="dateValue"
    full-only
    @input="onMaskInput"
  />
</template>
```

### Mask Types & Options Reference

| Type Group | `type` Values | Built-in Behavior |
|---|---|---|
| **Custom Pattern** | `'text'` (default) | Template characters (`mask`) + special token (`special`, default `'*'`) + character matcher (`match`, default `/[0-9]/`), `view` (default `'_'`) |
| **Numeric / Currency** | `'number'`, `'number-format'`, `'currency'` | Locale-aware grouping and decimal separators, `currency`, `currency-hide`, `fraction` (`number` or `true`), expandable integer/fraction groups |
| **Date & Time** | `'full'`, `'datetime'`, `'date'`, `'year-month'`, `'year'`, `'month'`, `'day'`, `'day-month'`, `'time'`, `'hour-minute'`, `'hour'`, `'minute'`, `'second'` | Locale-aware date/time segment order with calendar validation (`Y`: 4 digits, `M`: `1..12`, `D`: `1..maxDay(Y, M)`, `h`: `0..23`, `m`/`s`: `0..59`) |

- **Two-stage mask validation (SSR-safe)**: Stage 1 validates each completed group (`special[group].pattern ?? pattern`, or calendar rules for date/time types). Stage 2 validates the full value **only against `check`** once all required groups are filled (`isFull === true`).
- **Display & completeness options**: `visible` / `mask-visible` (default `true`), `visible-partly`, `align` (`'left' | 'center' | 'right'`), `dir` (`'ltr' | 'rtl'`), `group-save` (default `true`), `full-only` (emits `''` until all groups are filled for `'text'` masks); `MaskExpose` provides `getValueBasic()`, `getValue()`, `setValue(val)`, and `clear()`.
