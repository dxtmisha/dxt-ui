<script setup lang="ts">
import { computed, ref, shallowRef } from 'vue'
import type { InputCodeItemExpose } from '@dxtmisha/constructor/InputCodeItem'
import type { InputCodeItemProps } from '@dxtmisha/d1/D1InputCodeItem'
import { useDemoEvent } from '../../composables/useDemoEvent'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoLinkBlack from '../../components/DemoLinkBlack.vue'
import DemoValue from '../../components/DemoValue.vue'

interface PaletteDemoItem {
  palette: NonNullable<InputCodeItemProps['palette']>
  initial: string
  textSymbol: string
}

const paletteNames: readonly NonNullable<InputCodeItemProps['palette']>[] = [
  'red',
  'orange',
  'amber',
  'yellow',
  'lime',
  'green',
  'emerald',
  'teal',
  'cyan',
  'sky',
  'blue',
  'indigo',
  'violet',
  'purple',
  'fuchsia',
  'pink',
  'rose',
  'slate',
  'gray',
  'zinc',
  'neutral',
  'stone',
  'black',
  'white'
]

const paletteItems: readonly PaletteDemoItem[] = paletteNames.map(palette => ({
  palette,
  initial: palette.charAt(0).toUpperCase(),
  textSymbol: `${palette} palette cell [index]`
}))

const siblingIndices = [0, 1, 2, 3] as const

const { eventName, onEvent } = useDemoEvent()
const { onEvent: logNumeric } = useDemoEvent()
const { onEvent: logAlphanumeric } = useDemoEvent()
const eventPayload = ref<string>('No events triggered yet')

const recordEvent = (name: string, payload: unknown): void => {
  onEvent(name, payload)
  eventPayload.value = JSON.stringify(payload)
}

const dynamicBlur = ref(false)
const dynamicDisabled = ref<boolean>(false)
const dynamicHide = ref<boolean>(false)
const dynamicSuccess = ref<boolean>(false)
const dynamicError = ref<boolean>(false)
const dynamicSkeleton = ref<boolean>(false)

const dynamicStateSummary = computed<string>(() => JSON.stringify({
  blur: dynamicBlur.value,
  disabled: dynamicDisabled.value || dynamicSkeleton.value,
  hide: dynamicHide.value,
  success: dynamicSuccess.value,
  error: dynamicError.value,
  isSkeleton: dynamicSkeleton.value
}))

const numericSiblingRefs = shallowRef<(InputCodeItemExpose | null)[]>([])
const numericSiblingValues = ref<string[]>(['', '', '', ''])
const numericLastEvent = ref<string>('No sibling event yet')
const numericSiblingCode = computed<string>(() => numericSiblingValues.value.join('') || 'Empty')

const setNumericSiblingRef = (cellIndex: number, instance: unknown): void => {
  numericSiblingRefs.value[cellIndex] = (instance as InputCodeItemExpose | null) ?? null
}

const onNumericSiblingInput = (index: string | number | undefined, value: string): void => {
  const numericIndex = Number(index)
  if (!Number.isNaN(numericIndex) && numericIndex >= 0 && numericIndex < numericSiblingValues.value.length) {
    numericSiblingValues.value[numericIndex] = value
  }
  numericLastEvent.value = `input(${String(index)}, "${value}")`
  logNumeric('input', { group: 'numeric-siblings', index, value })
}

const onNumericSiblingBackspace = (index: string | number | undefined): void => {
  numericLastEvent.value = `backspace(${String(index)})`
  logNumeric('backspace', { group: 'numeric-siblings', index })
}

const onNumericSiblingPaste = (index: string | number | undefined, value: string): void => {
  numericLastEvent.value = `paste(${String(index)}, "${value}")`
  logNumeric('paste', { group: 'numeric-siblings', index, value })
}

const onNumericSiblingFocus = (index: string | number | undefined): void => {
  numericLastEvent.value = `focus(${String(index)})`
  logNumeric('focus', { group: 'numeric-siblings', index })
}

const resetNumericSiblings = (): void => {
  numericSiblingRefs.value.forEach(cell => cell?.reset())
  numericSiblingValues.value = ['', '', '', '']
  numericLastEvent.value = 'Cleared'
}

const alphanumericSiblingRefs = shallowRef<(InputCodeItemExpose | null)[]>([])
const alphanumericSiblingValues = ref<string[]>(['', '', '', ''])
const alphanumericLastEvent = ref<string>('No alphanumeric event yet')
const alphanumericSiblingCode = computed<string>(() => alphanumericSiblingValues.value.join('') || 'Empty')

const setAlphanumericSiblingRef = (cellIndex: number, instance: unknown): void => {
  alphanumericSiblingRefs.value[cellIndex] = (instance as InputCodeItemExpose | null) ?? null
}

const onAlphanumericInput = (index: string | number | undefined, value: string): void => {
  const numericIndex = Number(index)
  if (!Number.isNaN(numericIndex) && numericIndex >= 0 && numericIndex < alphanumericSiblingValues.value.length) {
    alphanumericSiblingValues.value[numericIndex] = value
  }
  alphanumericLastEvent.value = `input(${String(index)}, "${value}")`
  logAlphanumeric('input', { group: 'alphanumeric-siblings', index, value })
}

const onAlphanumericBackspace = (index: string | number | undefined): void => {
  alphanumericLastEvent.value = `backspace(${String(index)})`
  logAlphanumeric('backspace', { group: 'alphanumeric-siblings', index })
}

const onAlphanumericPaste = (index: string | number | undefined, value: string): void => {
  alphanumericLastEvent.value = `paste(${String(index)}, "${value}")`
  logAlphanumeric('paste', { group: 'alphanumeric-siblings', index, value })
}

const onAlphanumericFocus = (index: string | number | undefined): void => {
  alphanumericLastEvent.value = `focus(${String(index)})`
  logAlphanumeric('focus', { group: 'alphanumeric-siblings', index })
}

const resetAlphanumericSiblings = (): void => {
  alphanumericSiblingRefs.value.forEach(cell => cell?.reset())
  alphanumericSiblingValues.value = ['', '', '', '']
  alphanumericLastEvent.value = 'Cleared'
}

const exposeRef = shallowRef<InputCodeItemExpose>()
const exposeValue = ref<string>('')
const exposeReadout = ref<string>('No expose method called yet')

const callSet = (value: string): void => {
  exposeRef.value?.set(value)
  exposeValue.value = exposeRef.value?.getValue() ?? ''
  exposeReadout.value = `set("${value}") -> getValue()="${exposeValue.value}"`
}

const callReset = (): void => {
  exposeRef.value?.reset()
  exposeValue.value = exposeRef.value?.getValue() ?? ''
  exposeReadout.value = `reset() -> getValue()="${exposeValue.value}"`
}

const callFocus = (): void => {
  exposeRef.value?.focusInput()
  exposeReadout.value = 'focusInput() called'
}

const callTabindex = (value: number | string | undefined): void => {
  exposeRef.value?.setTabindex(value)
  exposeReadout.value = `setTabindex(${value === undefined ? 'undefined' : JSON.stringify(value)})`
}

const callInspectExpose = (): void => {
  const currentValue = exposeRef.value?.getValue() ?? ''
  const currentIndex = exposeRef.value?.index
  exposeValue.value = currentValue
  exposeReadout.value = `index=${String(currentIndex)}, getValue()="${currentValue}"`
}

const onExposeInput = (index: string | number | undefined, value: string): void => {
  exposeValue.value = value
  recordEvent('input', { index, value })
}

const onExposePaste = (index: string | number | undefined, value: string): void => {
  recordEvent('paste', { index, value })
}

const deletedIndex = ref<string>('None')

const onExposeBackspace = (index: string | number | undefined): void => {
  deletedIndex.value = String(index)
  recordEvent('backspace', { index })
}

const onExposeFocus = (index: string | number | undefined): void => {
  recordEvent('focus', { index })
}

const omittedEvent = ref('')
const composedValue = ref('')
const compositionCount = ref(0)

const onComposedInput = (index: string | number | undefined, value: string): void => {
  composedValue.value = JSON.stringify({ index, value })
  compositionCount.value += 1
}

const onOmittedIndexInput = (index: string | number | undefined, value: string): void => {
  omittedEvent.value = JSON.stringify({ index, value })
}

const blockedEventCount = ref<number>(0)

const onBlockedEvent = (): void => {
  blockedEventCount.value += 1
}

const formRefs = shallowRef<(InputCodeItemExpose | null)[]>([])
const formDigits = ref<string[]>(['', '', '', ''])
const formHasError = ref<boolean>(false)
const formStatus = ref<string>('Not submitted')

const setFormRef = (cellIndex: number, instance: unknown): void => {
  formRefs.value[cellIndex] = (instance as InputCodeItemExpose | null) ?? null
}

const onFormCellInput = (index: string | number | undefined, value: string): void => {
  const numericIndex = Number(index)
  if (!Number.isNaN(numericIndex) && numericIndex >= 0 && numericIndex < formDigits.value.length) {
    formDigits.value[numericIndex] = value
  }
  formHasError.value = false
}

const handleFormSubmit = (): void => {
  const code = formDigits.value.join('')
  if (code.length < formDigits.value.length) {
    formHasError.value = true
    formStatus.value = `Validation error: enter all ${formDigits.value.length} digits`
    return
  }

  formHasError.value = false
  formStatus.value = `Submitted code: ${code}`
}

const handleFormReset = (): void => {
  formRefs.value.forEach(cell => cell?.reset())
  formDigits.value = ['', '', '', '']
  formHasError.value = false
  formStatus.value = 'Form reset'
}

const isMounted = ref<boolean>(true)
</script>

<template>
  <DemoLinkBlack/>
  <D1Page label="InputCodeItem" class="demo-input-code-item-page">
    <D1Section description="An individual input field cell representing a single character or digit within a verification code sequence">
      <D1Group label="Basic & Sizes">
        <DemoFlex align="center">
          <D1InputCodeItem :move="false" size="sm" placeholder="S" :index="0" text-symbol="Small cell [index]"/>
          <D1InputCodeItem :move="false" size="md" placeholder="M" :index="1" text-symbol="Medium cell [index]"/>
          <D1InputCodeItem :move="false" size="lg" placeholder="L" :index="2" text-symbol="Large cell [index]"/>
          <D1InputCodeItem :move="false" size="display" placeholder="D" :index="3" text-symbol="Display cell [index]"/>
        </DemoFlex>
      </D1Group>

      <D1Group label="States (Default, Hide, Success, Error, Disabled, Blur, Skeleton)">
        <DemoFlex>
          <D1Button
            :label="dynamicDisabled ? 'Enable Cell' : 'Disable Cell'"
            size="sm"
            outline
            data-testid="ici-toggle-disabled"
            @click="dynamicDisabled = !dynamicDisabled"
          />
          <D1Button
            label="Hide"
            size="sm"
            :selected="dynamicHide"
            outline
            @click="dynamicHide = !dynamicHide"
          />
          <D1Button
            label="Success"
            size="sm"
            :selected="dynamicSuccess"
            outline
            @click="dynamicSuccess = !dynamicSuccess"
          />
          <D1Button
            label="Error"
            size="sm"
            :selected="dynamicError"
            outline
            @click="dynamicError = !dynamicError"
          />
          <D1Button
            label="Blur"
            size="sm"
            :selected="dynamicBlur"
            outline
            data-testid="ici-toggle-blur"
            @click="dynamicBlur = !dynamicBlur"
          />
          <D1Button
            label="Skeleton"
            size="sm"
            :selected="dynamicSkeleton"
            outline
            @click="dynamicSkeleton = !dynamicSkeleton"
          />
        </DemoFlex>
        <DemoFlex align="center">
          <D1Skeleton :active="dynamicSkeleton" class="demo-input-code-item-page__sample">
            <D1InputCodeItem
              placeholder="0"
              :index="0"
              :disabled="dynamicDisabled || dynamicSkeleton"
              :blur="dynamicBlur"
              :hide="dynamicHide"
              :success="dynamicSuccess"
              :error="dynamicError"
              :is-skeleton="dynamicSkeleton"
              text-symbol="Interactive state cell [index]"
              data-testid="ici-state-toggle"
            />
          </D1Skeleton>
          <D1InputCodeItem :move="false" hide placeholder="*" :index="1" text-symbol="Hidden cell [index]" data-testid="ici-state-hide"/>
          <D1InputCodeItem :move="false" success placeholder="✓" :index="2" text-symbol="Success cell [index]" data-testid="ici-state-success"/>
          <D1InputCodeItem :move="false" error placeholder="!" :index="3" text-symbol="Error cell [index]" data-testid="ici-state-error"/>
          <D1InputCodeItem disabled placeholder="×" :index="4" text-symbol="Disabled cell [index]" data-testid="ici-state-disabled"/>
        </DemoFlex>
        <D1Skeleton :active="true">
          <DemoFlex>
            <D1InputCodeItem is-skeleton disabled :index="0" data-testid="ici-state-skeleton"/>
            <D1InputCodeItem is-skeleton disabled :index="1"/>
          </DemoFlex>
        </D1Skeleton>
        <DemoValue label="Interactive States" :value="dynamicStateSummary"/>
      </D1Group>

      <D1Group label="Palettes (All 24)">
        <DemoFlex>
          <D1InputCodeItem
            v-for="(item, paletteIndex) in paletteItems"
            :key="item.palette"
            :palette="item.palette"
            :move="false"
            class="demo-input-code-item-page__sample"
            :index="paletteIndex"
            :placeholder="item.initial"
            :text-symbol="item.textSymbol"
          />
        </DemoFlex>
      </D1Group>

      <D1Group label="Sibling Navigation (Numeric, move: true)">
        <DemoFlex data-testid="ici-siblings">
          <D1InputCodeItem
            v-for="cellIndex in siblingIndices"
            :key="cellIndex"
            :ref="instance => setNumericSiblingRef(cellIndex, instance)"
            :index="cellIndex"
            :move="true"
            name="pin"
            placeholder="•"
            text-symbol="Pin digit [index]"
            @focus="onNumericSiblingFocus"
            @input="onNumericSiblingInput"
            @paste="onNumericSiblingPaste"
            @backspace="onNumericSiblingBackspace"
          />
        </DemoFlex>
        <DemoFlex>
          <D1Button label="Clear PIN" size="sm" outline @click="resetNumericSiblings"/>
        </DemoFlex>
        <DemoValue label="Numeric Code" :value="numericSiblingCode"/>
        <DemoValue label="Numeric Sibling Event" :value="numericLastEvent"/>
      </D1Group>

      <D1Group label="Alphanumeric Match, Backspace & Arrow Navigation (move: true vs move: false)">
        <DemoFlex data-testid="ici-alpha-siblings">
          <D1InputCodeItem
            v-for="cellIndex in siblingIndices"
            :key="cellIndex"
            :ref="instance => setAlphanumericSiblingRef(cellIndex, instance)"
            :index="cellIndex"
            :move="true"
            :match="/[a-zA-Z0-9]/"
            input-mode="text"
            autocomplete="off"
            name="alpha-code"
            placeholder="A"
            text-symbol="Alphanumeric character [index]"
            @focus="onAlphanumericFocus"
            @input="onAlphanumericInput"
            @paste="onAlphanumericPaste"
            @backspace="onAlphanumericBackspace"
          />
        </DemoFlex>
        <DemoFlex>
          <D1Button label="Clear Alphanumeric" size="sm" outline @click="resetAlphanumericSiblings"/>
        </DemoFlex>
        <DemoValue label="Alphanumeric Code" :value="alphanumericSiblingCode"/>
        <DemoValue label="Alphanumeric Event" :value="alphanumericLastEvent"/>
        <DemoFlex align="center">
          <D1InputCodeItem
            :index="0"
            :move="false"
            :match="/[a-zA-Z0-9]/"
            input-mode="text"
            autocomplete="off"
            placeholder="A"
            text-symbol="Alphanumeric move disabled [index]"
            data-testid="ici-alpha"
          />
          <D1InputCodeItem
            :index="1"
            :move="false"
            :match="/[0-9A-Fa-f]/"
            input-mode="text"
            autocomplete="off"
            placeholder="F"
            text-symbol="Hex character [index]"
            data-testid="ici-hex"
          />
        </DemoFlex>
      </D1Group>

      <D1Group label="IME composition">
        <DemoFlex>
          <D1InputCodeItem
            index="letter"
            name="composed"
            :match="/^\p{L}$/u"
            input-mode="text"
            autocomplete="off"
            :move="false"
            placeholder="A"
            text-symbol="Composed [index]"
            data-testid="ici-composition"
            @input="onComposedInput"
          />
        </DemoFlex>
        <DemoValue label="Confirmed input" :value="composedValue"/>
        <DemoValue label="Input events" :value="compositionCount"/>
      </D1Group>

      <D1Group label="Expose API & Events">
        <DemoFlex>
          <D1Button label="Set '7'" size="sm" data-testid="ici-btn-set" @click="callSet('7')"/>
          <D1Button label="Reset" size="sm" outline data-testid="ici-btn-reset" @click="callReset"/>
          <D1Button label="Focus" size="sm" outline data-testid="ici-btn-focus" @click="callFocus"/>
          <D1Button label="Tabindex -1" size="sm" outline data-testid="ici-btn-tab-off" @click="callTabindex(-1)"/>
          <D1Button label="Tabindex 0" size="sm" outline data-testid="ici-btn-tab-on" @click="callTabindex(0)"/>
          <D1Button label="Tabindex '0'" size="sm" outline @click="callTabindex('0')"/>
          <D1Button label="Tabindex undefined" size="sm" outline @click="callTabindex(undefined)"/>
          <D1Button label="Read index & getValue()" size="sm" outline @click="callInspectExpose"/>
        </DemoFlex>
        <DemoFlex>
          <D1InputCodeItem
            ref="exposeRef"
            :index="0"
            :tabindex="0"
            name="demo-code"
            placeholder="0"
            text-symbol="Code digit [index]"
            data-testid="ici-expose"
            @focus="onExposeFocus"
            @input="onExposeInput"
            @paste="onExposePaste"
            @backspace="onExposeBackspace"
          />
        </DemoFlex>
        <DemoValue :value="exposeValue" label="Current Cell Value"/>
        <DemoValue :value="exposeReadout" label="Expose Output"/>
        <DemoValue :value="eventName" label="Last Event"/>
        <DemoValue :value="eventPayload" label="Last Event Payload"/>
        <DemoValue :value="deletedIndex" label="Last Backspace Index"/>
      </D1Group>

      <D1Group label="Blocked & Guarded Actions">
        <DemoFlex align="center">
          <D1InputCodeItem
            disabled
            :index="0"
            placeholder="×"
            text-symbol="Blocked disabled cell [index]"
            data-testid="ici-blocked-disabled"
            @focus="onBlockedEvent"
            @input="onBlockedEvent"
            @paste="onBlockedEvent"
            @backspace="onBlockedEvent"
          />
        </DemoFlex>
        <DemoValue label="Blocked Event Count" :value="blockedEventCount"/>
      </D1Group>

      <D1Group label="Form Integration">
        <form id="demo-input-code-item-form" @submit.prevent="handleFormSubmit" @reset="handleFormReset">
          <DemoFlex direction="column">
            <DemoFlex>
              <D1InputCodeItem
                v-for="cellIndex in siblingIndices"
                :key="cellIndex"
                :ref="instance => setFormRef(cellIndex, instance)"
                :index="cellIndex"
                :error="formHasError"
                name="otp"
                autocomplete="one-time-code"
                placeholder="•"
                text-symbol="OTP digit [index]"
                @input="onFormCellInput"
              />
            </DemoFlex>
            <DemoFlex>
              <D1Button label="Submit Code" tag="button" type="submit" size="sm" primary/>
              <D1Button label="Reset Form" tag="button" type="reset" size="sm" outline/>
            </DemoFlex>
          </DemoFlex>
        </form>
        <DemoValue label="Form Status" :value="formStatus"/>
      </D1Group>

      <D1Group label="Accessibility (ARIA, String Index & Roving Tabindex)">
        <DemoFlex align="center">
          <D1InputCodeItem :move="false" :index="0" :tabindex="0" text-symbol="Verification digit [index]" placeholder="1"/>
          <D1InputCodeItem :move="false" index="A" tabindex="0" text-symbol="Segment [index]" placeholder="A"/>
          <D1InputCodeItem :move="false" :index="2" :tabindex="-1" error text-symbol="Invalid digit [index]" placeholder="!"/>
          <D1InputCodeItem :move="false" :index="3" disabled text-symbol="Disabled digit [index]" placeholder="×"/>
          <D1InputCodeItem :move="false" :index="4" text-symbol="Standalone verification cell" placeholder="?"/>
        </DemoFlex>
      </D1Group>

      <D1Group label="Boundary, Input Modes & Narrow Container">
        <DemoFlex align="center">
          <D1InputCodeItem :move="false" :index="0" placeholder="" text-symbol="Empty placeholder [index]"/>
          <D1InputCodeItem :move="false" :index="1" placeholder="   " text-symbol="Whitespace placeholder [index]"/>
          <D1InputCodeItem :move="false" :index="2" name="" input-mode="decimal" placeholder="0" text-symbol="Decimal mode [index]"/>
          <D1InputCodeItem :move="false" :index="3" input-mode="tel" placeholder="#" text-symbol="Tel mode [index]"/>
          <D1InputCodeItem :move="false" :index="4" input-mode="none" placeholder="★" text-symbol="No virtual keyboard [index]"/>
        </DemoFlex>
        <DemoFlex align="center">
          <D1InputCodeItem :move="false" :index="5" input-mode="search" placeholder="S" text-symbol="Search mode [index]"/>
          <D1InputCodeItem :move="false" :index="6" input-mode="email" placeholder="@" text-symbol="Email mode [index]"/>
          <D1InputCodeItem :move="false" :index="7" input-mode="url" placeholder="/" text-symbol="URL mode [index]"/>
        </DemoFlex>
        <DemoFlex>
          <D1InputCodeItem
            placeholder="Code digit"
            data-testid="ici-omitted"
            @input="onOmittedIndexInput"
          />
        </DemoFlex>
        <DemoValue label="Input without index" :value="omittedEvent"/>
        <DemoBox class="demo-input-code-item-page__narrow">
          <DemoFlex>
            <D1InputCodeItem
              :index="0"
              placeholder="0"
              :tabindex="-1"
              text-symbol="Zero test [index]"
              data-testid="ici-narrow"
            />
          </DemoFlex>
        </DemoBox>
      </D1Group>

      <D1Group label="Lifecycle (v-if Mount / Unmount)">
        <DemoFlex align="center">
          <D1Button
            :label="isMounted ? 'Unmount' : 'Mount'"
            size="sm"
            outline
            data-testid="ici-toggle-mount"
            @click="isMounted = !isMounted"
          />
          <DemoValue label="Mounted" :value="isMounted"/>
        </DemoFlex>
        <DemoFlex v-if="isMounted">
          <D1InputCodeItem :index="0" placeholder="•" text-symbol="Lifecycle cell [index]" data-testid="ici-lifecycle"/>
        </DemoFlex>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
@use '@dxtmisha/d1/ui-properties' as ui;

.demo-input-code-item-page {
  &__sample {
    min-width: ui.v('?ref.spacing.12');
  }

  &__narrow {
    max-width: 240px;
  }
}
</style>
