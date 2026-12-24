<script setup lang="ts">
import { ref } from 'vue'
import type { GeoDate } from '@dxtmisha/functional'
import type { FieldMasks, FieldValidationItem } from '@dxtmisha/constructor'
import type { MaskExpose, MaskProps } from '@dxtmisha/constructor/Mask'
import { useDemoEvent } from '../../composables/useDemoEvent'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoLinkBlack from '../../components/DemoLinkBlack.vue'
import DemoValue from '../../components/DemoValue.vue'

const { eventName, onEvent } = useDemoEvent()
const eventPayload = ref<string>('No events triggered yet')
const lastValueEventDetail = ref<string>('None')
const lastEventArgCount = ref<string>('None')
const inputEventCount = ref<number>(0)
const changeEventCount = ref<number>(0)
const resetEventCount = ref<number>(0)
const prefixInputEventCount = ref<number>(0)
const prefixChangeEventCount = ref<number>(0)

// Playground combinator state (all major props mixable together)
const mixType = ref<NonNullable<MaskProps['type']>>('text')
const mixLanguage = ref<string>('en-US')
const mixCurrency = ref<string>('USD')
const mixCurrencyHide = ref<boolean>(false)
const mixFraction = ref<MaskProps['fraction']>(2)
const mixAlign = ref<MaskProps['align']>(undefined)
const mixDir = ref<MaskProps['dir']>(undefined)
const mixVisible = ref<boolean>(true)
const mixVisiblePartly = ref<boolean>(false)
const mixOutlineNone = ref<boolean>(true)
const mixFullOnly = ref<boolean>(false)
const mixGroupSave = ref<boolean>(true)
const mixDisabled = ref<boolean>(false)
const mixReadonly = ref<boolean>(false)
const mixValue = ref<string>('1234')
const mixBasicReadout = ref<string>('')
const mixEventValueReadout = ref<string>('')
const mixReference = ref<MaskExpose | undefined>()

const valuePhone = ref<string>('+7 (900) 123-45-67')
const valueMulti = ref<string>('123456')
const dynamicMaskPattern = ref<string>('***-***')
const valueDynamicMask = ref<string>('123456')
const valueDate = ref<string>('2005-02-12')
const dateLanguage = ref<string>('en-US')
const valueShortDateType = ref<Extract<GeoDate, 'month' | 'day' | 'day-month' | 'hour' | 'minute' | 'second'>>('day-month')
const valueShortDate = ref<string>('09-23')
const valueTime = ref<string>('')
const valueNumber = ref<string>('123456')
const numberLanguage = ref<string>('en-US')
const valueNumberEmpty = ref<string>('')
const numberEmptyLanguage = ref<string>('en-US')
const valueNegativeNumber = ref<string>('-42')
const valueNumberPrecision = ref<string>('1234567890.1234567890')
const valueNumberAr = ref<string>('1234.56')
const valueNumberFa = ref<string>('1234.56')
const valueNumberBn = ref<string>('1234.56')
const valueCurrency = ref<string>('123456.7')
const currencyCode = ref<string>('EUR')
const currencyHideFlag = ref<boolean>(false)
const valueCurrencyVnd = ref<string>('150000')
const valueCurrencyJpy = ref<string>('1500')
const valueCurrencyBhd = ref<string>('12.345')
const valueCurrencyArEg = ref<string>('98.76')
const valueGroups = ref<string>('12ab')
const valueRubber = ref<string>('')
const valueRubberRepeated = ref<string>('')
const valueRubberMixed = ref<string>('')
const valueGroupSaveOn = ref<string>('123456')
const valueGroupSaveOff = ref<string>('123456')
const valueMatchHex = ref<string>('A1B2C3')
const valueMatchLetters = ref<string>('AbCdEf')
const valuePatternObject = ref<string>('25')
const valueCheckFunction = ref<string>('')
const checkFunctionStatus = ref<string>('Pending')
const valueFullOnly = ref<string>('')
const valueCombinedSafe = ref<string>('')
const valueCombinedStatus = ref<string>('Pending')
const valueForm = ref<string>('')
const formStatus = ref<string>('Not submitted')
const formDataSummary = ref<string>('None')
const valueExternalForm = ref<string>('777888')
const externalFormStatus = ref<string>('Not submitted')
const externalFormDataSummary = ref<string>('None')
const valueInputMaskObject = ref<string | number | undefined>('150.50')
const valueInputNumberFormat = ref<string | number | undefined>(42.125)
const valueInputCurrencyVnd = ref<string | number | undefined>('150000')
const valueInputDate = ref<string | number | undefined>('2023-02-28')
const exposedValue = ref<string>('')
const exposedBasicValue = ref<string>('')
const exposedActionResult = ref<string>('None')
const isLifecycleMounted = ref<boolean>(true)

type MaskExposeTarget = Omit<MaskExpose, 'elementHtml'> & {
  elementHtml?: HTMLInputElement
}

const maskReference = ref<MaskExposeTarget | undefined>()
const eventsMaskReference = ref<MaskExpose | undefined>()
const formReference = ref<HTMLFormElement | null>(null)
const externalFormReference = ref<HTMLFormElement | null>(null)

const xssPayload = '<img src=x onerror=alert(1)>'

const specialGroups = {
  n: {
    match: /[0-9]/,
    view: 'N'
  },
  a: {
    match: /[a-zA-Z]/,
    view: 'A'
  }
}

const rubberSpecial = {
  '*': {
    rubber: true,
    transitionChar: ['-', '.'],
    minLength: 2,
    maxLength: 5
  },
  '#': {
    defaultValue: '0',
    match: /[0-9]/,
    pattern: '[0-9]{2}'
  }
}

const rubberRepeatedSpecial = {
  '*': {
    rubber: true,
    transitionChar: ['-'],
    maxLength: 4,
    match: /[0-9]/
  },
  'n': {
    match: /[a-zA-Z]/,
    view: 'A'
  }
}

const rubberMixedSpecial = {
  '*': {
    rubber: true,
    transitionChar: ['-'],
    maxLength: 4,
    match: /[0-9]/
  },
  'a': {
    match: /[a-zA-Z]/,
    view: 'A',
    pattern: '[A-Z]{2}'
  },
  '#': {
    defaultValue: '0',
    match: /[0-9]/,
    pattern: '[0-9]{2}'
  }
}

const alignOptions: Array<MaskProps['align']> = [undefined, 'left', 'center', 'right']
const dirOptions: Array<MaskProps['dir']> = [undefined, 'ltr', 'rtl']
const mixTypeOptions: Array<NonNullable<MaskProps['type']>> = [
  'text',
  'number',
  'number-format',
  'currency',
  'date',
  'datetime',
  'time'
]
const localeOptions = ['en-US', 'ru-RU', 'ar-EG', 'ar-SA', 'fa-IR', 'bn-BD', 'th-TH'] as const
const currencyOptions = ['USD', 'EUR', 'VND', 'JPY', 'BHD', 'EGP'] as const
const fractionOptions: Array<MaskProps['fraction']> = [0, 2, 3, 10, true]
const externalFormInputAttrs: MaskProps['inputAttrs'] = {
  'aria-label': 'External form linked mask',
  'form': 'demo-mask-external-form'
}
const shortDateTypeMap: Record<
  Extract<GeoDate, 'month' | 'day' | 'day-month' | 'hour' | 'minute' | 'second'>,
  string
> = {
  'month': '09',
  'day': '23',
  'day-month': '09-23',
  'hour': '14',
  'minute': '30',
  'second': '05'
}

const dynamicPattern = (groups?: FieldMasks): string => {
  const firstGroup = groups?.['*']?.value ?? ''
  return firstGroup.startsWith('9') ? '9[0-9]{2}' : '[1-8][0-9]{2}'
}

const dynamicCheck = (groups?: FieldMasks) => {
  const value = groups?.['*']?.value ?? ''
  return value === '1234' ? {} : { pattern: '1234' }
}

const resolveMixMask = () => {
  if (mixType.value === 'text') {
    return '***-***'
  }
  return undefined
}

const onSwitchMixType = (nextType: NonNullable<MaskProps['type']>): void => {
  mixType.value = nextType
  if (nextType === 'date' || nextType === 'datetime') {
    mixValue.value = '2026-09-23T14:30:00'
  } else if (nextType === 'time') {
    mixValue.value = '14:30:00'
  } else if (nextType === 'currency' || nextType === 'number-format' || nextType === 'number') {
    mixValue.value = '123.45'
  } else {
    mixValue.value = '1234'
  }
}

const onMixInput = (validation: FieldValidationItem): void => {
  mixEventValueReadout.value = JSON.stringify(validation)
}

const onMixRead = (): void => {
  mixBasicReadout.value = mixReference.value?.getValueBasic() ?? ''
  mixEventValueReadout.value = mixReference.value?.getValue() ?? ''
}

const onSwitchShortDateType = (
  nextType: Extract<GeoDate, 'month' | 'day' | 'day-month' | 'hour' | 'minute' | 'second'>
): void => {
  valueShortDateType.value = nextType
  valueShortDate.value = shortDateTypeMap[nextType]
}

const onShortDateInput = (validation: FieldValidationItem): void => {
  valueShortDate.value = String(validation.value ?? '')
}

const onUpdateExposed = (): void => {
  exposedValue.value = maskReference.value?.getValue() ?? ''
  exposedBasicValue.value = maskReference.value?.getValueBasic() ?? ''
}

const onSetExposed = (): void => {
  const result = maskReference.value?.setValue('987654')
  exposedActionResult.value = `setValue('987654') -> ${String(result)}`
  onUpdateExposed()
}

const onSetEmptyExposed = (): void => {
  const result = maskReference.value?.setValue('')
  exposedActionResult.value = `setValue('') -> ${String(result)}`
  onUpdateExposed()
}

const onClearExposed = (): void => {
  const result = maskReference.value?.clear()
  exposedActionResult.value = `clear() -> ${String(result)}`
  onUpdateExposed()
}

const onFocusExposed = (): void => {
  maskReference.value?.toFocus()
  const isFocused = document.activeElement === maskReference.value?.elementHtml
  exposedActionResult.value = `toFocus() -> focused=${String(isFocused)}`
}

const onTriggerEventsReset = (): void => {
  eventsMaskReference.value?.clear()
}

const onTriggerEventsSet = (): void => {
  eventsMaskReference.value?.setValue('12345678')
}

const onPhoneInput = (validation: FieldValidationItem): void => {
  valuePhone.value = String(validation.value ?? '')
}

const onMultiInput = (validation: FieldValidationItem): void => {
  valueMulti.value = String(validation.value ?? '')
}

const onDynamicMaskInput = (validation: FieldValidationItem): void => {
  valueDynamicMask.value = String(validation.value ?? '')
}

const onGroupsInput = (validation: FieldValidationItem): void => {
  valueGroups.value = String(validation.value ?? '')
}

const onRubberInput = (validation: FieldValidationItem): void => {
  valueRubber.value = String(validation.value ?? '')
}

const onRubberRepeatedInput = (validation: FieldValidationItem): void => {
  valueRubberRepeated.value = String(validation.value ?? '')
}

const onRubberMixedInput = (validation: FieldValidationItem): void => {
  valueRubberMixed.value = String(validation.value ?? '')
}

const onGroupSaveOnInput = (validation: FieldValidationItem): void => {
  valueGroupSaveOn.value = String(validation.value ?? '')
}

const onGroupSaveOffInput = (validation: FieldValidationItem): void => {
  valueGroupSaveOff.value = String(validation.value ?? '')
}

const onMatchHexInput = (validation: FieldValidationItem): void => {
  valueMatchHex.value = String(validation.value ?? '')
}

const onMatchLettersInput = (validation: FieldValidationItem): void => {
  valueMatchLetters.value = String(validation.value ?? '')
}

const onPatternObjectInput = (validation: FieldValidationItem): void => {
  valuePatternObject.value = String(validation.value ?? '')
}

const onCheckFunctionInput = (validation: FieldValidationItem): void => {
  valueCheckFunction.value = String(validation.value ?? '')
  checkFunctionStatus.value = validation.status ? 'Valid' : 'Invalid'
}

const onFullOnlyInput = (validation: FieldValidationItem): void => {
  valueFullOnly.value = String(validation.value ?? '')
}

const onCombinedSafeInput = (validation: FieldValidationItem): void => {
  valueCombinedSafe.value = String(validation.value ?? '')
  valueCombinedStatus.value = `${validation.status ? 'Valid' : 'Invalid'} / full=${String(validation.isFull)}`
}

const onDateInput = (validation: FieldValidationItem): void => {
  valueDate.value = String(validation.value ?? '')
}

const onTimeInput = (validation: FieldValidationItem): void => {
  valueTime.value = String(validation.value ?? '')
}

const onNumberInput = (validation: FieldValidationItem): void => {
  valueNumber.value = String(validation.value ?? '')
}

const onNumberEmptyInput = (validation: FieldValidationItem): void => {
  valueNumberEmpty.value = String(validation.value ?? '')
}

const onNegativeNumberInput = (validation: FieldValidationItem): void => {
  valueNegativeNumber.value = String(validation.value ?? '')
}

const onNumberPrecisionInput = (validation: FieldValidationItem): void => {
  valueNumberPrecision.value = String(validation.value ?? '')
}

const onNumberArInput = (validation: FieldValidationItem): void => {
  valueNumberAr.value = String(validation.value ?? '')
}

const onNumberFaInput = (validation: FieldValidationItem): void => {
  valueNumberFa.value = String(validation.value ?? '')
}

const onNumberBnInput = (validation: FieldValidationItem): void => {
  valueNumberBn.value = String(validation.value ?? '')
}

const onCurrencyInput = (validation: FieldValidationItem): void => {
  valueCurrency.value = String(validation.value ?? '')
}

const onCurrencyVndInput = (validation: FieldValidationItem): void => {
  valueCurrencyVnd.value = String(validation.value ?? '')
}

const onCurrencyJpyInput = (validation: FieldValidationItem): void => {
  valueCurrencyJpy.value = String(validation.value ?? '')
}

const onCurrencyBhdInput = (validation: FieldValidationItem): void => {
  valueCurrencyBhd.value = String(validation.value ?? '')
}

const onCurrencyArEgInput = (validation: FieldValidationItem): void => {
  valueCurrencyArEg.value = String(validation.value ?? '')
}

const onFormInput = (validation: FieldValidationItem): void => {
  valueForm.value = String(validation.value ?? '')
}

const onFormSubmit = (): void => {
  const formElement = formReference.value
  if (!formElement) {
    return
  }

  const isValid = formElement.checkValidity()
  const data = new FormData(formElement)

  formStatus.value = isValid ? 'Submitted (valid)' : 'Invalid form'
  formDataSummary.value = JSON.stringify(Object.fromEntries(data.entries()))
}

const onFormReset = (): void => {
  valueForm.value = ''
  formStatus.value = 'Reset'
  formDataSummary.value = 'None'
}

const onExternalFormInput = (validation: FieldValidationItem): void => {
  valueExternalForm.value = String(validation.value ?? '')
}

const onExternalFormSubmit = (): void => {
  const formElement = externalFormReference.value
  if (!formElement) {
    return
  }

  const data = new FormData(formElement)
  externalFormStatus.value = formElement.checkValidity() ? 'Submitted (valid)' : 'Invalid'
  externalFormDataSummary.value = JSON.stringify(Object.fromEntries(data.entries()))
}

const onExternalFormReset = (): void => {
  valueExternalForm.value = ''
  externalFormStatus.value = 'Reset'
  externalFormDataSummary.value = 'None'
}

const trackEvent = (name: string, payload?: unknown, argCount?: number): void => {
  onEvent(name, payload)

  if (argCount !== undefined) {
    lastEventArgCount.value = `${name}: args=${argCount}`
  }

  if (name === 'input') {
    inputEventCount.value++
  } else if (name === 'change') {
    changeEventCount.value++
  } else if (name === 'reset') {
    resetEventCount.value++
  }

  if (payload && typeof payload === 'object' && 'type' in payload) {
    eventPayload.value = `type=${String((payload as Event).type)}`
  } else {
    eventPayload.value = payload !== undefined ? JSON.stringify(payload) : 'Triggered'
  }
}

const trackDomValueEvent = (
  name: 'input' | 'change',
  domEvent: Event,
  validation: FieldValidationItem,
  argCount?: number
): void => {
  lastValueEventDetail.value = `${name}:${domEvent.constructor.name}(type=${domEvent.type})`
  trackEvent(name, validation, argCount)
}

const onResetEventCounters = (): void => {
  inputEventCount.value = 0
  changeEventCount.value = 0
  resetEventCount.value = 0
  prefixInputEventCount.value = 0
  prefixChangeEventCount.value = 0
  lastValueEventDetail.value = 'None'
  lastEventArgCount.value = 'None'
  eventPayload.value = 'Reset counters'
}
</script>

<template>
  <DemoLinkBlack/>
  <D1Page label="Mask">
    <D1Section class="demo-mask-page" description="Input masking utility for text, numbers, currency and dates with flexible patterns, locales, and validation.">
      <D1Group label="Minimal Smoke Reference">
        <DemoBox>
          <D1Mask
            mask="***-***"
            :input-attrs="{ 'aria-label': 'Minimal default mask' }"
          />
        </DemoBox>
      </D1Group>

      <D1Group label="Interactive Combinations Playground (Mix Props Live)">
        <DemoBox>
          <DemoFlex direction="column">
            <DemoFlex>
              <D1Button
                v-for="typeOption in mixTypeOptions"
                :key="typeOption"
                :label="`type:${typeOption}`"
                size="sm"
                :outline="mixType !== typeOption"
                @click="onSwitchMixType(typeOption)"
              />
            </DemoFlex>
            <DemoFlex>
              <D1Button
                v-for="localeOption in localeOptions"
                :key="localeOption"
                :label="localeOption"
                size="sm"
                :outline="mixLanguage !== localeOption"
                @click="mixLanguage = localeOption"
              />
            </DemoFlex>
            <DemoFlex>
              <D1Button
                v-for="currencyOption in currencyOptions"
                :key="currencyOption"
                :label="currencyOption"
                size="sm"
                :outline="mixCurrency !== currencyOption"
                @click="mixCurrency = currencyOption"
              />
              <D1Button
                v-for="fractionOption in fractionOptions"
                :key="String(fractionOption)"
                :label="`frac:${String(fractionOption)}`"
                size="sm"
                :outline="mixFraction !== fractionOption"
                @click="mixFraction = fractionOption"
              />
            </DemoFlex>
            <DemoFlex>
              <D1Button
                v-for="alignOption in alignOptions"
                :key="String(alignOption)"
                :label="`align:${alignOption ?? 'default'}`"
                size="sm"
                :outline="mixAlign !== alignOption"
                @click="mixAlign = alignOption"
              />
              <D1Button
                v-for="dirOption in dirOptions"
                :key="String(dirOption)"
                :label="`dir:${dirOption ?? 'auto'}`"
                size="sm"
                :outline="mixDir !== dirOption"
                @click="mixDir = dirOption"
              />
            </DemoFlex>
            <DemoFlex>
              <D1Button :label="`visible:${String(mixVisible)}`" size="sm" :outline="!mixVisible" @click="mixVisible = !mixVisible"/>
              <D1Button :label="`partly:${String(mixVisiblePartly)}`" size="sm" :outline="!mixVisiblePartly" @click="mixVisiblePartly = !mixVisiblePartly"/>
              <D1Button :label="`outlineNone:${String(mixOutlineNone)}`" size="sm" :outline="!mixOutlineNone" @click="mixOutlineNone = !mixOutlineNone"/>
              <D1Button :label="`currencyHide:${String(mixCurrencyHide)}`" size="sm" :outline="!mixCurrencyHide" @click="mixCurrencyHide = !mixCurrencyHide"/>
              <D1Button :label="`fullOnly:${String(mixFullOnly)}`" size="sm" :outline="!mixFullOnly" @click="mixFullOnly = !mixFullOnly"/>
              <D1Button :label="`groupSave:${String(mixGroupSave)}`" size="sm" :outline="!mixGroupSave" @click="mixGroupSave = !mixGroupSave"/>
              <D1Button :label="`disabled:${String(mixDisabled)}`" size="sm" :outline="!mixDisabled" @click="mixDisabled = !mixDisabled"/>
              <D1Button :label="`readonly:${String(mixReadonly)}`" size="sm" :outline="!mixReadonly" @click="mixReadonly = !mixReadonly"/>
            </DemoFlex>
            <D1Mask
              ref="mixReference"
              :type="mixType"
              :mask="resolveMixMask()"
              :value="mixValue"
              :language="mixLanguage"
              :currency="mixCurrency"
              :currency-hide="mixCurrencyHide"
              :fraction="mixFraction"
              :align="mixAlign"
              :dir="mixDir"
              :visible="mixVisible"
              :visible-partly="mixVisiblePartly"
              :outline-none="mixOutlineNone"
              :full-only="mixFullOnly"
              :group-save="mixGroupSave"
              :input-attrs="{
                'aria-label': 'Interactive combinator mask',
                'disabled': mixDisabled,
                'readOnly': mixReadonly
              }"
              @input="(_, validation) => onMixInput(validation)"
            />
            <DemoFlex>
              <D1Button label="Read Playground" size="sm" @click="onMixRead"/>
              <D1Button label="Set '' (empty)" size="sm" outline @click="mixValue = ''"/>
              <D1Button label="Clear Playground" size="sm" outline @click="mixReference?.clear(); onMixRead()"/>
            </DemoFlex>
            <DemoValue label="mixBasic" :value="mixBasicReadout"/>
            <DemoValue label="mixValidation" :value="mixEventValueReadout"/>
          </DemoFlex>
        </DemoBox>
      </D1Group>

      <D1Group label="Standard & Multi-Pattern Masks">
        <DemoFlex direction="column">
          <DemoBox>
            <D1Mask
              mask="+7 (***) ***-**-**"
              name="phone-empty"
              dir="ltr"
              :input-attrs="{ 'aria-label': 'Empty phone mask' }"
            />
          </DemoBox>
          <DemoBox>
            <D1Mask
              :value="valuePhone"
              mask="+7 (***) ***-**-**"
              name="phone-filled"
              dir="ltr"
              :input-attrs="{ 'aria-label': 'Phone mask with value', 'inputMode': 'tel' }"
              @input-lite="onPhoneInput"
            />
            <DemoFlex>
              <D1Button label="Set Sample Phone" size="sm" @click="valuePhone = '+7 (911) 222-33-44'"/>
              <D1Button label="Clear Phone" size="sm" outline @click="valuePhone = ''"/>
            </DemoFlex>
            <DemoValue :value="valuePhone"/>
          </DemoBox>
          <DemoBox>
            <D1Mask
              :value="valueMulti"
              :mask="['***-***', '****-****']"
              :input-attrs="{ 'aria-label': 'Multi-pattern mask' }"
              @input-lite="onMultiInput"
            />
            <DemoValue :value="valueMulti"/>
          </DemoBox>
          <DemoBox>
            <D1Mask
              :value="valueDynamicMask"
              :mask="dynamicMaskPattern"
              :input-attrs="{ 'aria-label': 'Dynamic mask template' }"
              @input-lite="onDynamicMaskInput"
            />
            <DemoFlex>
              <D1Button label="Mask ***-***" size="sm" :outline="dynamicMaskPattern !== '***-***'" @click="dynamicMaskPattern = '***-***'"/>
              <D1Button label="Mask **-**-**" size="sm" :outline="dynamicMaskPattern !== '**-**-**'" @click="dynamicMaskPattern = '**-**-**'"/>
            </DemoFlex>
            <DemoValue label="dynamicMask" :value="valueDynamicMask"/>
          </DemoBox>
          <DemoBox>
            <D1Mask
              :value="0"
              :value-default="0"
              type="number"
              :input-attrs="{ 'aria-label': 'Numeric zero mask' }"
            />
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Special Characters, Rubber Groups & Matching">
        <DemoFlex direction="column">
          <DemoBox>
            <D1Mask
              mask="XX.XX.XXXX"
              special="X"
              view="0"
              :input-attrs="{ 'aria-label': 'Custom special symbol' }"
            />
          </DemoBox>
          <DemoBox>
            <D1Mask
              :value="valueGroups"
              mask="n-n-a-a"
              :special="specialGroups"
              :input-attrs="{ 'aria-label': 'Custom special groups' }"
              @input-lite="onGroupsInput"
            />
            <DemoValue :value="valueGroups"/>
          </DemoBox>
          <DemoBox>
            <D1Mask
              :value="valueRubber"
              mask="*-##"
              name="rubber-field"
              :special="rubberSpecial"
              :input-attrs="{ 'aria-label': 'Rubber mask' }"
              @input-lite="onRubberInput"
            />
            <DemoValue label="rubberValue" :value="valueRubber"/>
          </DemoBox>
          <DemoBox>
            <D1Mask
              :value="valueRubberRepeated"
              mask="*-n-n"
              :special="rubberRepeatedSpecial"
              :input-attrs="{ 'aria-label': 'Rubber transition multi-group mask' }"
              @input-lite="onRubberRepeatedInput"
            />
            <DemoValue label="rubberRepeatedValue" :value="valueRubberRepeated"/>
          </DemoBox>
          <DemoBox>
            <D1Mask
              :value="valueRubberMixed"
              mask="*-aa-##"
              :special="rubberMixedSpecial"
              :group-save="true"
              :full-only="true"
              :input-attrs="{ 'aria-label': 'Combined rubber alpha default fullOnly mask' }"
              @input-lite="onRubberMixedInput"
            />
            <DemoValue label="rubberMixedValue" :value="valueRubberMixed"/>
          </DemoBox>
          <DemoBox>
            <DemoFlex>
              <D1Mask
                mask="***-***"
                view=""
                :input-attrs="{ 'aria-label': 'Empty view fallback mask' }"
              />
              <D1Mask
                mask="***-***"
                special=""
                value="123"
                :input-attrs="{ 'aria-label': 'Empty special mask' }"
              />
            </DemoFlex>
          </DemoBox>
          <DemoBox>
            <D1Mask
              :value="valueGroupSaveOn"
              mask="***-###"
              :special="['*', '#']"
              :group-save="true"
              :input-attrs="{ 'aria-label': 'Group save enabled' }"
              @input-lite="onGroupSaveOnInput"
            />
            <DemoValue label="groupSaveOn" :value="valueGroupSaveOn"/>
          </DemoBox>
          <DemoBox>
            <D1Mask
              :value="valueGroupSaveOff"
              mask="***-###"
              :special="['*', '#']"
              :group-save="false"
              :input-attrs="{ 'aria-label': 'Group save disabled' }"
              @input-lite="onGroupSaveOffInput"
            />
            <DemoValue label="groupSaveOff" :value="valueGroupSaveOff"/>
          </DemoBox>
          <DemoBox>
            <D1Mask
              :value="valueMatchHex"
              mask="***-***"
              :match="/[A-F0-9]/"
              :input-attrs="{ 'aria-label': 'RegExp hex match' }"
              @input-lite="onMatchHexInput"
            />
            <DemoValue label="matchHex" :value="valueMatchHex"/>
          </DemoBox>
          <DemoBox>
            <D1Mask
              :value="valueMatchLetters"
              mask="***-***"
              match="[A-Za-z]"
              :input-attrs="{ 'aria-label': 'String letter match' }"
              @input-lite="onMatchLettersInput"
            />
            <DemoValue label="matchLetters" :value="valueMatchLetters"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Validation, Full-Only & Combined Rules">
        <DemoFlex direction="column">
          <DemoBox>
            <D1Mask
              mask="***"
              pattern="[6-9]{3}"
              value="123"
              :input-attrs="{ 'aria-label': 'Pattern validation error state' }"
            />
          </DemoBox>
          <DemoBox>
            <D1Mask
              :value="valuePatternObject"
              mask="**"
              :pattern="{ type: 'number', min: '10', max: '50' }"
              :input-attrs="{ 'aria-label': 'Object range pattern mask' }"
              @input-lite="onPatternObjectInput"
            />
            <DemoValue label="patternObject" :value="valuePatternObject"/>
          </DemoBox>
          <DemoBox>
            <D1Mask
              mask="***"
              :pattern="dynamicPattern"
              value="912"
              :input-attrs="{ 'aria-label': 'Function pattern mask' }"
            />
          </DemoBox>
          <DemoBox>
            <D1Mask
              mask="****"
              check="^1234$"
              value="1299"
              :input-attrs="{ 'aria-label': 'Global check pattern' }"
            />
          </DemoBox>
          <DemoBox>
            <D1Mask
              :value="valueCheckFunction"
              mask="****"
              :check="dynamicCheck"
              :input-attrs="{ 'aria-label': 'Function check pattern mask' }"
              @input-lite="onCheckFunctionInput"
            />
            <DemoValue label="checkStatus" :value="checkFunctionStatus"/>
          </DemoBox>
          <DemoBox>
            <D1Mask
              :value="valueFullOnly"
              mask="****"
              :full-only="true"
              :input-attrs="{ 'aria-label': 'Full only mask' }"
              @input-lite="onFullOnlyInput"
            />
            <DemoValue :value="valueFullOnly"/>
          </DemoBox>
          <DemoBox>
            <D1Mask
              :value="valueCombinedSafe"
              mask="***-###"
              :special="{
                '*': { match: /[0-9]/, view: 'X', pattern: '[1-9][0-9]{2}' },
                '#': { match: /[A-Z]/, view: 'A' }
              }"
              :group-save="true"
              :full-only="true"
              :outline-none="false"
              :input-attrs="{ 'aria-label': 'Combined groups + fullOnly + groupSave + outlineNone false' }"
              @input-lite="onCombinedSafeInput"
            />
            <DemoValue label="combinedSafe" :value="valueCombinedSafe"/>
            <DemoValue label="combinedStatus" :value="valueCombinedStatus"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Blocked States (Disabled & Readonly)">
        <DemoFlex direction="column">
          <DemoBox>
            <D1Mask
              mask="***-***"
              value="123456"
              :input-attrs="{ 'aria-label': 'Disabled mask input', 'disabled': true }"
            />
          </DemoBox>
          <DemoBox>
            <D1Mask
              mask="***-***"
              value="654321"
              :input-attrs="{ 'aria-label': 'Readonly mask input', 'readOnly': true }"
            />
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Visibility, Alignment, Direction & Outline Matrix">
        <DemoFlex direction="column">
          <DemoBox>
            <D1Mask
              mask="+1 (***) ***"
              :visible="true"
              dir="ltr"
              :input-attrs="{ 'aria-label': 'Visible mask' }"
            />
          </DemoBox>
          <DemoBox>
            <D1Mask
              mask="+1 (***) ***"
              :visible="false"
              dir="ltr"
              :input-attrs="{ 'aria-label': 'Hidden mask placeholder' }"
            />
          </DemoBox>
          <DemoBox>
            <D1Mask
              mask="+1 (***) ***"
              :visible="false"
              :visible-partly="true"
              dir="ltr"
              :input-attrs="{ 'aria-label': 'Partly visible mask' }"
            />
          </DemoBox>
          <DemoBox>
            <D1Mask
              mask="****"
              value="12"
              align="left"
              :input-attrs="{ 'aria-label': 'Left aligned mask' }"
            />
          </DemoBox>
          <DemoBox>
            <D1Mask
              mask="****"
              value="12"
              align="center"
              :input-attrs="{ 'aria-label': 'Center aligned mask' }"
            />
          </DemoBox>
          <DemoBox>
            <D1Mask
              mask="****"
              value="12"
              align="right"
              :input-attrs="{ 'aria-label': 'Right aligned mask' }"
            />
          </DemoBox>
          <DemoBox>
            <D1Mask
              mask="****"
              value="12"
              dir="ltr"
              :input-attrs="{ 'aria-label': 'LTR mask' }"
            />
          </DemoBox>
          <DemoBox>
            <D1Mask
              mask="****"
              value="12"
              dir="rtl"
              :input-attrs="{ 'aria-label': 'RTL mask' }"
            />
          </DemoBox>
          <DemoBox>
            <DemoFlex>
              <D1Mask
                mask="****"
                value="12"
                align="right"
                dir="ltr"
                :visible="false"
                :visible-partly="true"
                :input-attrs="{ 'aria-label': 'Combined align right + dir ltr + visiblePartly' }"
              />
              <D1Mask
                mask="****"
                value="12"
                align="left"
                dir="rtl"
                :outline-none="false"
                :input-attrs="{ 'aria-label': 'Combined align left + dir rtl + outlineNone false' }"
              />
            </DemoFlex>
          </DemoBox>
          <DemoBox>
            <DemoFlex>
              <D1Mask
                mask="****-****"
                value="1234"
                :outline-none="true"
                :input-attrs="{ 'aria-label': 'Standalone outlineNone true (default)' }"
              />
              <D1Mask
                mask="****-****"
                value="1234"
                :outline-none="false"
                :input-attrs="{ 'aria-label': 'Standalone outlineNone false (visible focus ring)' }"
              />
            </DemoFlex>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Date & Time Masks (Locales & GeoDate Variants)">
        <DemoFlex direction="column">
          <DemoBox>
            <DemoFlex>
              <D1Mask type="full" :input-attrs="{ 'aria-label': 'Full datetime mask' }"/>
              <D1Mask type="datetime" :input-attrs="{ 'aria-label': 'Datetime mask' }"/>
              <D1Mask type="date" language="en-US" :input-attrs="{ 'aria-label': 'Date mask' }"/>
              <D1Mask type="year-month" :input-attrs="{ 'aria-label': 'Year and month mask' }"/>
              <D1Mask type="year" :input-attrs="{ 'aria-label': 'Year mask' }"/>
              <D1Mask type="month" :input-attrs="{ 'aria-label': 'Month mask' }"/>
              <D1Mask type="day" :input-attrs="{ 'aria-label': 'Day mask' }"/>
              <D1Mask type="day-month" :input-attrs="{ 'aria-label': 'Day and month mask' }"/>
              <D1Mask type="time" :input-attrs="{ 'aria-label': 'Time mask' }"/>
              <D1Mask type="hour-minute" :input-attrs="{ 'aria-label': 'Hour and minute mask' }"/>
              <D1Mask type="hour" :input-attrs="{ 'aria-label': 'Hour mask' }"/>
              <D1Mask type="minute" :input-attrs="{ 'aria-label': 'Minute mask' }"/>
              <D1Mask type="second" :input-attrs="{ 'aria-label': 'Second mask' }"/>
            </DemoFlex>
          </DemoBox>
          <DemoBox>
            <D1Mask
              :value="valueDate"
              type="date"
              :language="dateLanguage"
              :input-attrs="{ 'aria-label': 'Interactive date mask' }"
              @input-lite="onDateInput"
            />
            <DemoFlex>
              <D1Button label="Date en-US" size="sm" :outline="dateLanguage !== 'en-US'" @click="dateLanguage = 'en-US'"/>
              <D1Button label="Date ru-RU" size="sm" :outline="dateLanguage !== 'ru-RU'" @click="dateLanguage = 'ru-RU'"/>
              <D1Button label="Date ar-EG" size="sm" :outline="dateLanguage !== 'ar-EG'" @click="dateLanguage = 'ar-EG'"/>
              <D1Button label="Date ar-SA" size="sm" :outline="dateLanguage !== 'ar-SA'" @click="dateLanguage = 'ar-SA'"/>
              <D1Button label="Date fa-IR" size="sm" :outline="dateLanguage !== 'fa-IR'" @click="dateLanguage = 'fa-IR'"/>
              <D1Button label="Date bn-BD" size="sm" :outline="dateLanguage !== 'bn-BD'" @click="dateLanguage = 'bn-BD'"/>
              <D1Button label="Date th-TH" size="sm" :outline="dateLanguage !== 'th-TH'" @click="dateLanguage = 'th-TH'"/>
            </DemoFlex>
            <DemoValue label="dateValue" :value="valueDate"/>
          </DemoBox>
          <DemoBox>
            <D1Mask
              :value="valueShortDate"
              :type="valueShortDateType"
              language="en-US"
              :input-attrs="{ 'aria-label': 'Short GeoDate round-trip mask' }"
              @input-lite="onShortDateInput"
            />
            <DemoFlex>
              <D1Button
                v-for="shortType in (['month', 'day', 'day-month', 'hour', 'minute', 'second'] as const)"
                :key="shortType"
                :label="shortType"
                size="sm"
                :outline="valueShortDateType !== shortType"
                @click="onSwitchShortDateType(shortType)"
              />
            </DemoFlex>
            <DemoValue label="shortDateValue" :value="valueShortDate"/>
          </DemoBox>
          <DemoBox>
            <D1Mask
              :value="valueTime"
              type="hour-minute"
              :input-attrs="{ 'aria-label': 'Interactive time mask' }"
              @input-lite="onTimeInput"
            />
            <DemoValue label="timeValue" :value="valueTime"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Number & Currency Masks (ISO 4217, Precision & Non-Latin)">
        <DemoFlex direction="column">
          <DemoBox>
            <DemoFlex>
              <D1Mask type="number" :fraction="2" :input-attrs="{ 'aria-label': 'Number with 2 decimals mask' }"/>
              <D1Mask type="number-format" fraction="3" language="en-US" :input-attrs="{ 'aria-label': 'Formatted number with 3 decimals mask' }"/>
              <D1Mask type="number-format" :fraction="true" language="en-US" :input-attrs="{ 'aria-label': 'Formatted number with dynamic decimals mask' }"/>
              <D1Mask type="currency" currency="USD" language="en-US" :input-attrs="{ 'aria-label': 'USD currency mask' }"/>
              <D1Mask type="currency" currency="USD" :currency-hide="true" language="en-US" :input-attrs="{ 'aria-label': 'USD currency hidden symbol mask' }"/>
            </DemoFlex>
          </DemoBox>
          <DemoBox>
            <D1Mask
              :value="valueNumber"
              type="number-format"
              :fraction="true"
              :language="numberLanguage"
              :input-attrs="{ 'aria-label': 'Interactive formatted number mask' }"
              @input-lite="onNumberInput"
            />
            <DemoFlex>
              <D1Button label="Number en-US" size="sm" :outline="numberLanguage !== 'en-US'" @click="numberLanguage = 'en-US'"/>
              <D1Button label="Number ru-RU" size="sm" :outline="numberLanguage !== 'ru-RU'" @click="numberLanguage = 'ru-RU'"/>
            </DemoFlex>
            <DemoValue label="numberValue" :value="valueNumber"/>
          </DemoBox>
          <DemoBox>
            <D1Mask
              :value="valueNumberEmpty"
              type="number-format"
              :fraction="2"
              :language="numberEmptyLanguage"
              :input-attrs="{ 'aria-label': 'Interactive empty formatted number mask' }"
              @input-lite="onNumberEmptyInput"
            />
            <DemoFlex>
              <D1Button label="Empty Number en-US" size="sm" :outline="numberEmptyLanguage !== 'en-US'" @click="numberEmptyLanguage = 'en-US'"/>
              <D1Button label="Empty Number ru-RU" size="sm" :outline="numberEmptyLanguage !== 'ru-RU'" @click="numberEmptyLanguage = 'ru-RU'"/>
              <D1Button label="Reset Empty Number" size="sm" outline @click="valueNumberEmpty = ''"/>
            </DemoFlex>
            <DemoValue label="emptyNumberValue" :value="valueNumberEmpty"/>
          </DemoBox>
          <DemoBox>
            <D1Mask
              :value="valueNegativeNumber"
              type="number"
              :fraction="true"
              :input-attrs="{ 'aria-label': 'Interactive negative number mask' }"
              @input-lite="onNegativeNumberInput"
            />
            <DemoValue label="negativeNumberValue" :value="valueNegativeNumber"/>
          </DemoBox>
          <DemoBox>
            <D1Mask
              :value="valueNumberPrecision"
              type="number-format"
              :fraction="10"
              language="en-US"
              :input-attrs="{ 'aria-label': 'High precision 10 fraction mask' }"
              @input-lite="onNumberPrecisionInput"
            />
            <DemoValue label="precisionValue" :value="valueNumberPrecision"/>
          </DemoBox>
          <DemoBox>
            <DemoFlex>
              <div>
                <D1Mask
                  :value="valueNumberAr"
                  type="number-format"
                  :fraction="2"
                  language="ar-EG"
                  :input-attrs="{ 'aria-label': 'Arabic number-format ar-EG' }"
                  @input-lite="onNumberArInput"
                />
                <DemoValue label="ar-EG" :value="valueNumberAr"/>
              </div>
              <div>
                <D1Mask
                  :value="valueNumberFa"
                  type="number-format"
                  :fraction="2"
                  language="fa-IR"
                  :input-attrs="{ 'aria-label': 'Persian number-format fa-IR' }"
                  @input-lite="onNumberFaInput"
                />
                <DemoValue label="fa-IR" :value="valueNumberFa"/>
              </div>
              <div>
                <D1Mask
                  :value="valueNumberBn"
                  type="number-format"
                  :fraction="2"
                  language="bn-BD"
                  :input-attrs="{ 'aria-label': 'Bengali number-format bn-BD' }"
                  @input-lite="onNumberBnInput"
                />
                <DemoValue label="bn-BD" :value="valueNumberBn"/>
              </div>
            </DemoFlex>
          </DemoBox>
          <DemoBox>
            <D1Mask
              :value="valueCurrency"
              type="currency"
              :currency="currencyCode"
              :currency-hide="currencyHideFlag"
              language="en-US"
              :input-attrs="{ 'aria-label': 'Interactive currency mask' }"
              @input-lite="onCurrencyInput"
            />
            <DemoFlex>
              <D1Button label="EUR" size="sm" :outline="currencyCode !== 'EUR'" @click="currencyCode = 'EUR'"/>
              <D1Button label="USD" size="sm" :outline="currencyCode !== 'USD'" @click="currencyCode = 'USD'"/>
              <D1Button :label="currencyHideFlag ? 'Show Currency' : 'Hide Currency'" size="sm" :outline="!currencyHideFlag" @click="currencyHideFlag = !currencyHideFlag"/>
            </DemoFlex>
            <DemoValue label="currencyValue" :value="valueCurrency"/>
          </DemoBox>
          <DemoBox>
            <DemoFlex>
              <div>
                <D1Mask
                  :value="valueCurrencyVnd"
                  type="currency"
                  currency="VND"
                  language="vi-VN"
                  :input-attrs="{ 'aria-label': 'Currency VND 0 decimals' }"
                  @input-lite="onCurrencyVndInput"
                />
                <DemoValue label="VND" :value="valueCurrencyVnd"/>
              </div>
              <div>
                <D1Mask
                  :value="valueCurrencyJpy"
                  type="currency"
                  currency="JPY"
                  language="ja-JP"
                  :input-attrs="{ 'aria-label': 'Currency JPY 0 decimals' }"
                  @input-lite="onCurrencyJpyInput"
                />
                <DemoValue label="JPY" :value="valueCurrencyJpy"/>
              </div>
              <div>
                <D1Mask
                  :value="valueCurrencyBhd"
                  type="currency"
                  currency="BHD"
                  language="en-US"
                  :input-attrs="{ 'aria-label': 'Currency BHD 3 decimals' }"
                  @input-lite="onCurrencyBhdInput"
                />
                <DemoValue label="BHD" :value="valueCurrencyBhd"/>
              </div>
              <div>
                <D1Mask
                  :value="valueCurrencyArEg"
                  type="currency"
                  currency="EGP"
                  language="ar-EG"
                  :input-attrs="{ 'aria-label': 'Currency EGP ar-EG non-Latin' }"
                  @input-lite="onCurrencyArEgInput"
                />
                <DemoValue label="EGP" :value="valueCurrencyArEg"/>
              </div>
            </DemoFlex>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="D1Input + D1Mask Integration (MaskInclude)">
        <DemoFlex direction="column">
          <DemoBox>
            <D1Input
              v-model="valueInputMaskObject"
              label="Input with :mask currency object (MaskInclude)"
              :mask="{ type: 'currency', currency: 'EUR', language: 'en-US' }"
              clear
            />
            <DemoValue label="inputMaskObject" :value="valueInputMaskObject"/>
          </DemoBox>
          <DemoBox>
            <D1Input
              v-model="valueInputNumberFormat"
              label="Input type=number-format ru-RU arrow=auto"
              type="number-format"
              language="ru-RU"
              :fraction="3"
              arrow="auto"
              clear
            />
            <DemoValue label="inputNumberFormat" :value="valueInputNumberFormat"/>
          </DemoBox>
          <DemoBox>
            <D1Input
              v-model="valueInputCurrencyVnd"
              label="Input type=currency VND 0 decimals (v-model)"
              type="currency"
              currency="VND"
              language="vi-VN"
              clear
            />
            <DemoValue label="inputCurrencyVnd" :value="valueInputCurrencyVnd"/>
          </DemoBox>
          <DemoBox>
            <D1Input
              v-model="valueInputDate"
              label="Input type=date en-US v-model (invalid keeps input)"
              type="date"
              language="en-US"
              clear
            />
            <DemoValue label="inputDate" :value="valueInputDate"/>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Form Integration & Validation">
        <form
          ref="formReference"
          @submit.prevent="onFormSubmit"
          @reset="onFormReset"
        >
          <DemoFlex direction="column">
            <DemoBox>
              <D1Mask
                :value="valueForm"
                name="account-code"
                mask="***-***"
                pattern="[0-9]{6}"
                :input-attrs="{ 'aria-label': 'Account code', 'required': true }"
                @input-lite="onFormInput"
              />
            </DemoBox>
            <DemoFlex>
              <D1Button type="submit" label="Submit Form"/>
              <D1Button type="reset" label="Reset Form" outline/>
            </DemoFlex>
            <DemoValue label="formValue" :value="valueForm"/>
            <DemoValue label="formStatus" :value="formStatus"/>
            <DemoValue label="formData" :value="formDataSummary"/>
          </DemoFlex>
        </form>
      </D1Group>

      <D1Group label="External Form Association (inputAttrs.form)">
        <form
          id="demo-mask-external-form"
          ref="externalFormReference"
          @submit.prevent="onExternalFormSubmit"
          @reset="onExternalFormReset"
        />
        <DemoFlex direction="column">
          <DemoBox>
            <D1Mask
              :value="valueExternalForm"
              name="external-account"
              mask="***-***"
              :input-attrs="externalFormInputAttrs"
              @input-lite="onExternalFormInput"
            />
          </DemoBox>
          <DemoFlex>
            <D1Button type="submit" form="demo-mask-external-form" label="Submit External Form"/>
            <D1Button type="reset" form="demo-mask-external-form" label="Reset External Form" outline/>
          </DemoFlex>
          <DemoValue label="externalFormStatus" :value="externalFormStatus"/>
          <DemoValue label="externalFormData" :value="externalFormDataSummary"/>
        </DemoFlex>
      </D1Group>

      <D1Group label="Exposed API Controls">
        <DemoFlex direction="column">
          <DemoBox>
            <D1Mask
              ref="maskReference"
              mask="***-***"
              value="123"
              value-default="000"
              :input-attrs="{ 'aria-label': 'Exposed API mask' }"
            />
          </DemoBox>
          <DemoFlex>
            <D1Button label="Read Values" @click="onUpdateExposed"/>
            <D1Button label="Set 987654" @click="onSetExposed"/>
            <D1Button label="Set Empty" outline @click="onSetEmptyExposed"/>
            <D1Button label="Clear" outline @click="onClearExposed"/>
            <D1Button label="Focus Mask" outline @click="onFocusExposed"/>
          </DemoFlex>
          <DemoValue label="getValue" :value="exposedValue"/>
          <DemoValue label="getValueBasic" :value="exposedBasicValue"/>
          <DemoValue label="lastActionResult" :value="exposedActionResult"/>
        </DemoFlex>
      </D1Group>

      <D1Group label="Events">
        <DemoFlex direction="column">
          <DemoBox>
            <D1Mask
              ref="eventsMaskReference"
              mask="****-****"
              :input-attrs="{ 'aria-label': 'Events tracker mask' }"
              @focus="(...args) => trackEvent('focus', args[0], args.length)"
              @blur="(...args) => trackEvent('blur', args[0], args.length)"
              @keydown="(...args) => trackEvent('keydown', { key: (args[0] as KeyboardEvent).key }, args.length)"
              @keyup="(...args) => trackEvent('keyup', { key: (args[0] as KeyboardEvent).key }, args.length)"
              @beforeinput="(...args) => trackEvent('beforeinput', { data: (args[0] as InputEvent).data }, args.length)"
              @input="(...args) => trackDomValueEvent('input', args[0] as InputEvent, args[1] as FieldValidationItem, args.length)"
              @input-lite="(validation) => trackEvent('inputLite', validation)"
              @change="(...args) => trackDomValueEvent('change', args[0] as InputEvent, args[1] as FieldValidationItem, args.length)"
              @change-lite="(validation) => trackEvent('changeLite', validation)"
              @paste="(...args) => trackEvent('paste', args[0], args.length)"
              @reset="(...args) => trackEvent('reset', args[0], args.length)"
            />
          </DemoBox>
          <DemoBox>
            <D1Mask
              mask="+7 (***) ***"
              dir="ltr"
              value="900"
              :input-attrs="{ 'aria-label': 'Events prefix mask' }"
              @input="() => { prefixInputEventCount++ }"
              @change="() => { prefixChangeEventCount++ }"
            />
          </DemoBox>
          <DemoFlex>
            <D1Button label="Set Sample Value" size="sm" @click="onTriggerEventsSet"/>
            <D1Button label="Trigger Reset" size="sm" outline @click="onTriggerEventsReset"/>
            <D1Button label="Reset Event Counters" size="sm" outline @click="onResetEventCounters"/>
          </DemoFlex>
          <DemoValue label="event" :value="eventName"/>
          <DemoValue label="payload" :value="eventPayload"/>
          <DemoValue label="lastEventArgs" :value="lastEventArgCount"/>
          <DemoValue label="lastValueEvent" :value="lastValueEventDetail"/>
          <DemoValue label="eventCounts" :value="`input=${inputEventCount}, change=${changeEventCount}, reset=${resetEventCount}`"/>
          <DemoValue label="prefixEventCounts" :value="`input=${prefixInputEventCount}, change=${prefixChangeEventCount}`"/>
        </DemoFlex>
      </D1Group>

      <D1Group label="Accessibility (A11y)">
        <DemoBox>
          <DemoFlex direction="column">
            <D1Mask
              mask="****-****"
              value="1234"
              :outline-none="false"
              :input-attrs="{
                'aria-label': 'Accessible security code',
                'aria-describedby': 'demo-mask-a11y-hint',
                'inputMode': 'numeric'
              }"
            />
            <div id="demo-mask-a11y-hint">
              Enter 8 digits; standalone outlineNone=false renders focus-visible outline while decorative overlay stays hidden from screen readers.
            </div>
          </DemoFlex>
        </DemoBox>
      </D1Group>

      <D1Group label="Boundary & Edge Cases">
        <DemoFlex direction="column">
          <DemoBox>
            <DemoFlex>
              <D1Mask mask="****" value="" :input-attrs="{ 'aria-label': 'Empty string value mask' }"/>
              <D1Mask mask="****" value="   " :input-attrs="{ 'aria-label': 'Whitespace value mask' }"/>
              <D1Mask mask="****" :value="undefined" :input-attrs="{ 'aria-label': 'Undefined value mask' }"/>
            </DemoFlex>
          </DemoBox>
          <DemoBox>
            <D1Mask
              type="text"
              mask="********************************"
              match="."
              value="Học tiếng Việt / Привет 🚀🔥✨"
              :input-attrs="{ 'aria-label': 'Unicode mask' }"
            />
          </DemoBox>
          <DemoBox>
            <D1Mask
              type="text"
              mask="******************************"
              match="."
              :value="xssPayload"
              :input-attrs="{ 'aria-label': 'XSS escaped mask' }"
            />
          </DemoBox>
          <DemoBox>
            <div class="demo-mask-page__narrow">
              <D1Mask
                mask="+1 (***) ***-**-** ext. ****"
                value="20255501479999"
                dir="ltr"
                :input-attrs="{ 'aria-label': 'Overflow clipped long mask' }"
              />
            </div>
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Lifecycle (Mount / Unmount)">
        <DemoFlex>
          <D1Button
            :label="isLifecycleMounted ? 'Unmount Mask' : 'Mount Mask'"
            outline
            @click="isLifecycleMounted = !isLifecycleMounted"
          />
          <DemoValue label="mounted" :value="isLifecycleMounted"/>
        </DemoFlex>
        <DemoBox>
          <D1Mask
            v-if="isLifecycleMounted"
            mask="***-***"
            value="456789"
            :input-attrs="{ 'aria-label': 'Lifecycle managed mask' }"
          />
        </DemoBox>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
.demo-mask-page {
  &__narrow {
    max-width: 240px;
  }
}
</style>
