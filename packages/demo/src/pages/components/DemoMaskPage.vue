<script setup lang="ts">
import { ref } from 'vue'
import type { FieldMasks, FieldValidationItem } from '@dxtmisha/constructor'
import type { MaskExpose } from '@dxtmisha/constructor/Mask'
import { useDemoEvent } from '../../composables/useDemoEvent'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoLinkBlack from '../../components/DemoLinkBlack.vue'
import DemoValue from '../../components/DemoValue.vue'

const { eventName, onEvent } = useDemoEvent()
const eventPayload = ref<string>('No events triggered yet')

const valuePhone = ref<string>('+7 (900) 123-45-67')
const valueMulti = ref<string>('123456')
const dynamicMaskPattern = ref<string>('***-***')
const valueDynamicMask = ref<string>('123456')
const valueDate = ref<string>('2005-02-12')
const dateLanguage = ref<string>('en-US')
const valueTime = ref<string>('')
const valueNumber = ref<string>('123456')
const numberLanguage = ref<string>('en-US')
const valueNumberEmpty = ref<string>('')
const numberEmptyLanguage = ref<string>('en-US')
const valueNegativeNumber = ref<string>('-42')
const valueCurrency = ref<string>('123456.7')
const currencyCode = ref<string>('EUR')
const currencyHideFlag = ref<boolean>(false)
const valueGroups = ref<string>('12ab')
const valueRubber = ref<string>('')
const valueGroupSaveOn = ref<string>('123456')
const valueGroupSaveOff = ref<string>('123456')
const valueMatchHex = ref<string>('A1B2C3')
const valueMatchLetters = ref<string>('AbCdEf')
const valuePatternObject = ref<string>('25')
const valueCheckFunction = ref<string>('')
const checkFunctionStatus = ref<string>('Pending')
const valueFullOnly = ref<string>('')
const valueForm = ref<string>('')
const formStatus = ref<string>('Not submitted')
const formDataSummary = ref<string>('None')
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

const dynamicPattern = (groups?: FieldMasks): string => {
  const firstGroup = groups?.['*']?.value ?? ''
  return firstGroup.startsWith('9') ? '9[0-9]{2}' : '[1-8][0-9]{2}'
}

const dynamicCheck = (groups?: FieldMasks) => {
  const value = groups?.['*']?.value ?? ''
  return value === '1234' ? {} : { pattern: '1234' }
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

const onCurrencyInput = (validation: FieldValidationItem): void => {
  valueCurrency.value = String(validation.value ?? '')
}

const onFullOnlyInput = (validation: FieldValidationItem): void => {
  valueFullOnly.value = String(validation.value ?? '')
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

const trackEvent = (name: string, payload?: unknown): void => {
  onEvent(name, payload)
  if (payload && typeof payload === 'object' && 'type' in payload) {
    eventPayload.value = `type=${String((payload as Event).type)}`
  } else {
    eventPayload.value = payload !== undefined ? JSON.stringify(payload) : 'Triggered'
  }
}
</script>

<template>
  <DemoLinkBlack/>
  <D1Page label="Mask">
    <D1Section class="demo-mask-page" description="Input masking utility for text, numbers, currency and dates with flexible patterns and validation.">
      <D1Group label="Standard & Multi-Pattern Masks">
        <DemoFlex direction="column">
          <DemoBox>
            <D1Mask
              mask="+7 (***) ***-**-**"
              name="phone-empty"
              :input-attrs="{ 'aria-label': 'Empty phone mask' }"
            />
          </DemoBox>
          <DemoBox>
            <D1Mask
              :value="valuePhone"
              mask="+7 (***) ***-**-**"
              name="phone-filled"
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
              <D1Button label="Mask ***-***" size="sm" @click="dynamicMaskPattern = '***-***'"/>
              <D1Button label="Mask **-**-**" size="sm" outline @click="dynamicMaskPattern = '**-**-**'"/>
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

      <D1Group label="Validation & Full-Only Mode">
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

      <D1Group label="Visibility, Alignment & Direction">
        <DemoFlex direction="column">
          <DemoBox>
            <D1Mask
              mask="+1 (***) ***"
              :visible="true"
              :input-attrs="{ 'aria-label': 'Visible mask' }"
            />
          </DemoBox>
          <DemoBox>
            <D1Mask
              mask="+1 (***) ***"
              :visible="false"
              :input-attrs="{ 'aria-label': 'Hidden mask placeholder' }"
            />
          </DemoBox>
          <DemoBox>
            <D1Mask
              mask="+1 (***) ***"
              :visible="false"
              :visible-partly="true"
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
        </DemoFlex>
      </D1Group>

      <D1Group label="Date & Time Masks">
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
              <D1Button label="Date en-US" size="sm" @click="dateLanguage = 'en-US'"/>
              <D1Button label="Date ru-RU" size="sm" outline @click="dateLanguage = 'ru-RU'"/>
            </DemoFlex>
            <DemoValue label="dateValue" :value="valueDate"/>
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

      <D1Group label="Number & Currency Masks">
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
              <D1Button label="Number en-US" size="sm" @click="numberLanguage = 'en-US'"/>
              <D1Button label="Number ru-RU" size="sm" outline @click="numberLanguage = 'ru-RU'"/>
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
              <D1Button label="Empty Number en-US" size="sm" @click="numberEmptyLanguage = 'en-US'"/>
              <D1Button label="Empty Number ru-RU" size="sm" outline @click="numberEmptyLanguage = 'ru-RU'"/>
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
              :value="valueCurrency"
              type="currency"
              :currency="currencyCode"
              :currency-hide="currencyHideFlag"
              language="en-US"
              :input-attrs="{ 'aria-label': 'Interactive currency mask' }"
              @input-lite="onCurrencyInput"
            />
            <DemoFlex>
              <D1Button label="EUR" size="sm" @click="currencyCode = 'EUR'"/>
              <D1Button label="USD" size="sm" outline @click="currencyCode = 'USD'"/>
              <D1Button :label="currencyHideFlag ? 'Show Currency' : 'Hide Currency'" size="sm" outline @click="currencyHideFlag = !currencyHideFlag"/>
            </DemoFlex>
            <DemoValue label="currencyValue" :value="valueCurrency"/>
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
        <D1Mask
          ref="eventsMaskReference"
          mask="****-****"
          :input-attrs="{ 'aria-label': 'Events tracker mask' }"
          @focus="(event) => trackEvent('focus', event)"
          @blur="(event) => trackEvent('blur', event)"
          @keydown="(event) => trackEvent('keydown', { key: event.key })"
          @keyup="(event) => trackEvent('keyup', { key: event.key })"
          @beforeinput="(event) => trackEvent('beforeinput', { data: event.data })"
          @input="(_, validation) => trackEvent('input', validation)"
          @input-lite="(validation) => trackEvent('inputLite', validation)"
          @change="(_, validation) => trackEvent('change', validation)"
          @change-lite="(validation) => trackEvent('changeLite', validation)"
          @paste="(event) => trackEvent('paste', event)"
          @reset="(event) => trackEvent('reset', event)"
        />
        <DemoFlex>
          <D1Button label="Set Sample Value" size="sm" @click="onTriggerEventsSet"/>
          <D1Button label="Trigger Reset" size="sm" outline @click="onTriggerEventsReset"/>
        </DemoFlex>
        <DemoValue label="event" :value="eventName"/>
        <DemoValue label="payload" :value="eventPayload"/>
      </D1Group>

      <D1Group label="Accessibility (A11y)">
        <DemoBox>
          <D1Mask
            mask="****-****"
            value="1234"
            :input-attrs="{
              'aria-label': 'Accessible security code',
              'aria-describedby': 'demo-mask-a11y-hint',
              'inputMode': 'numeric'
            }"
          />
          <div id="demo-mask-a11y-hint">
            Enter 8 digits; decorative character overlay stays hidden from screen readers.
          </div>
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
