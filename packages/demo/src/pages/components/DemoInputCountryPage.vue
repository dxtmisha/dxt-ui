<script setup lang="ts">
import { ref } from 'vue'
import type { InputCountryExpose } from '@dxtmisha/constructor/InputCountry'
import { useDemoEvent } from '../../composables/useDemoEvent'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const { eventName, onEvent } = useDemoEvent()
const eventPayload = ref<string>('No events triggered yet')
const eventCount = ref<number>(0)

const singleCountry = ref<string>('VN')
const multipleCountries = ref<string[]>(['VN', 'US'])
const editableCountry = ref<string>('US')
const carouselCountry = ref<string>('VN')
const stepperCountry = ref<string>('GB')

const customCountryList = ref<string[]>(['VN', 'RU', 'US', 'GB', 'FR', 'DE', 'CN', 'JP'])
const filteredCountry = ref<string>('VN')
const phoneCodeCountry = ref<string>('DO')
const phoneCodeMultiple = ref<string[]>(['VN', 'DO'])

const isFlagVisible = ref<boolean>(true)
const toggleFlagSingle = ref<string>('VN')
const toggleFlagMultiple = ref<string[]>(['VN', 'JP'])
const fallbackIconCountry = ref<string>('')

const displayLanguage = ref<string>('en')
const localizedSingle = ref<string>('VN')
const localizedMultiple = ref<string[]>(['VN', 'US', 'JP'])
const rtlCountry = ref<string>('VN')

const isDynamicDisabled = ref<boolean>(false)
const isDynamicReadonly = ref<boolean>(false)
const dynamicStateCountry = ref<string>('VN')

const formBillingCountry = ref<string>('')
const formShippingCountries = ref<string[]>(['VN'])
const formStatus = ref<string>('Not submitted yet')
const d1FormReference = ref<{
  checkValidity: () => boolean
  getValues: () => Record<string, unknown>
  reset: () => void
}>()

const slotCountry = ref<string>('VN')
const hideListCountry = ref<string>('US')

const exposeCountry = ref<string>('VN')
const inputCountryExposeReference = ref<InputCountryExpose>()
const exposeOutput = ref<string>('No expose action executed yet')

const boundaryEmpty = ref<string>('')
const boundaryUndefined = ref<string | undefined>(undefined)
const boundaryUnknown = ref<string>('ZZ')
const boundaryNarrow = ref<string>('VN')
const isDynamicMounted = ref<boolean>(true)
const lifecycleCountry = ref<string>('US')

const handleTrackEvent = (name: string, payload: unknown): void => {
  eventCount.value += 1
  onEvent(name, payload)
  eventPayload.value = JSON.stringify(payload)
}

const handleReadExposed = (): void => {
  const reference = inputCountryExposeReference.value
  if (!reference) {
    exposeOutput.value = 'Ref not initialized'
    return
  }

  exposeOutput.value = [
    `value=${JSON.stringify(reference.getValue())}`,
    `open=${String(reference.getOpen())}`,
    `valid=${String(reference.checkValidity())}`,
    `changed=${String(reference.isChanged())}`,
    `values=${JSON.stringify(reference.getSelectedValues())}`,
    `names=${JSON.stringify(reference.getSelectedNames())}`,
    `msg=${JSON.stringify(reference.getValidationMessage())}`
  ].join(', ')
}

const handleOpenExposed = async (): Promise<void> => {
  await inputCountryExposeReference.value?.toOpen()
  handleReadExposed()
}

const handleCloseExposed = async (): Promise<void> => {
  await inputCountryExposeReference.value?.toClose()
  handleReadExposed()
}

const handleToggleExposed = async (): Promise<void> => {
  await inputCountryExposeReference.value?.toggle()
  handleReadExposed()
}

const handleFormSubmit = (): void => {
  if (!d1FormReference.value?.checkValidity()) {
    formStatus.value = 'Form invalid (blocked)'
    return
  }

  formStatus.value = `Submitted: ${JSON.stringify(d1FormReference.value.getValues())}`
}

const handleFormReset = (): void => {
  d1FormReference.value?.reset()
  formBillingCountry.value = ''
  formShippingCountries.value = ['VN']
  formStatus.value = 'Form reset'
}
</script>

<template>
  <D1Page label="InputCountry">
    <D1Section description="Form select input for choosing countries with automatic flag icons, localized names, phone dial codes, and built-in search">
      <D1Group label="Basic Modes (Default, Search, Filter, EditValue, Arrow, Selection Style, Cancel)">
        <DemoFlex>
          <D1InputCountry
            label="Default (Full List)"
            placeholder="Select a country"
            width="280px"
          />
          <D1InputCountry
            label="Search & Filter (min 2)"
            placeholder="Type country or code"
            :highlight-length-start="2"
            show-search
            filter-mode
            width="280px"
          />
          <D1InputCountry
            label="Without Search"
            :show-search="false"
            :list="['VN', 'US', 'GB', 'JP', 'FR']"
            width="280px"
          />
          <D1InputCountry
            v-model="editableCountry"
            label="Editable Value (editValue)"
            placeholder="Type or select"
            edit-value
            filter-mode
            autocomplete="country-name"
            :list="['VN', 'US', 'GB', 'JP', 'FR', 'DE']"
            width="280px"
          />
          <D1InputCountry
            v-model="carouselCountry"
            label="Arrow Carousel"
            arrow="carousel"
            :list="['VN', 'US', 'GB', 'JP']"
            width="280px"
          />
          <D1InputCountry
            v-model="stepperCountry"
            label="Arrow Stepper"
            arrow="stepper"
            :list="['VN', 'US', 'GB', 'JP']"
            width="280px"
          />
          <D1InputCountry
            label="Selection Style (Auto)"
            selection-style="auto"
            :list="['VN', 'US', 'GB', 'JP']"
            width="280px"
          />
          <D1InputCountry
            label="Selection Style (Checkbox)"
            selection-style="checkbox"
            :list="['VN', 'US', 'GB', 'JP']"
            width="280px"
          />
          <D1InputCountry
            label="Selection Style (Radio)"
            selection-style="radio"
            :list="['VN', 'US', 'GB', 'JP']"
            width="280px"
          />
          <D1InputCountry
            label="Selection Style (Checkmark)"
            selection-style="checkmark"
            :list="['VN', 'US', 'GB', 'JP']"
            width="280px"
          />
          <D1InputCountry
            label="Cancel Always"
            cancel="always"
            model-value="VN"
            :list="['VN', 'US', 'GB', 'JP']"
            width="280px"
          />
          <D1InputCountry
            label="Cancel None"
            cancel="none"
            model-value="US"
            :list="['VN', 'US', 'GB', 'JP']"
            width="280px"
          />
        </DemoFlex>
        <DemoFlex>
          <DemoValue label="editableCountry" :value="editableCountry"/>
          <DemoValue label="carouselCountry" :value="carouselCountry"/>
          <DemoValue label="stepperCountry" :value="stepperCountry"/>
        </DemoFlex>
      </D1Group>

      <D1Group label="Reactive v-model Binding (Single, Multiple & Max Limit)">
        <DemoFlex>
          <D1Button label="Set VN" outline size="sm" @click="singleCountry = 'VN'"/>
          <D1Button label="Set US" outline size="sm" @click="singleCountry = 'US'"/>
          <D1Button label="Set GB" outline size="sm" @click="singleCountry = 'GB'"/>
          <D1Button label="Set JP" outline size="sm" @click="singleCountry = 'JP'"/>
          <D1Button label="Clear Single" outline size="sm" @click="singleCountry = ''"/>
        </DemoFlex>
        <D1InputCountry
          v-model="singleCountry"
          label="Single Country"
          placeholder="Select country"
          :list="['VN', 'US', 'GB', 'JP', 'FR', 'DE']"
          width="320px"
        />
        <DemoValue label="singleCountry" :value="singleCountry"/>

        <DemoFlex>
          <D1Button label="Set VN, US, JP" outline size="sm" @click="multipleCountries = ['VN', 'US', 'JP']"/>
          <D1Button label="Set GB, FR" outline size="sm" @click="multipleCountries = ['GB', 'FR']"/>
          <D1Button label="Clear Multiple" outline size="sm" @click="multipleCountries = []"/>
        </DemoFlex>
        <D1InputCountry
          v-model="multipleCountries"
          label="Multiple Countries (max=3)"
          multiple
          :max="3"
          :list="['VN', 'US', 'GB', 'JP', 'FR', 'DE']"
          width="min(420px, 100%)"
        />
        <DemoValue label="multipleCountries" :value="multipleCountries"/>
      </D1Group>

      <D1Group label="Filtered List (list) & Phone Dial Codes (show-phone-code)">
        <DemoFlex>
          <D1Button
            label="8 Countries"
            outline
            size="sm"
            @click="customCountryList = ['VN', 'RU', 'US', 'GB', 'FR', 'DE', 'CN', 'JP']"
          />
          <D1Button
            label="North America"
            outline
            size="sm"
            @click="customCountryList = ['US', 'CA', 'MX']"
          />
          <D1Button
            label="Multi-code Dial (DO, VA)"
            outline
            size="sm"
            @click="customCountryList = ['VN', 'US', 'DO', 'VA']"
          />
          <D1Button
            label="All Countries ([])"
            outline
            size="sm"
            @click="customCountryList = []"
          />
        </DemoFlex>
        <DemoFlex>
          <D1InputCountry
            v-model="filteredCountry"
            label="Dynamic Filtered List"
            :list="customCountryList"
            width="300px"
          />
          <D1InputCountry
            v-model="phoneCodeCountry"
            label="Phone Dial Codes & Groups"
            :list="['VN', 'RU', 'US', 'GB', 'DO', 'VA']"
            show-phone-code
            filter-mode
            width="300px"
          />
          <D1InputCountry
            v-model="phoneCodeMultiple"
            label="Multiple With Dial Codes"
            :list="['VN', 'RU', 'US', 'GB', 'DO']"
            show-phone-code
            multiple
            width="min(360px, 100%)"
          />
        </DemoFlex>
        <DemoFlex>
          <DemoValue label="filteredCountry" :value="filteredCountry"/>
          <DemoValue label="phoneCodeCountry" :value="phoneCodeCountry"/>
          <DemoValue label="phoneCodeMultiple" :value="phoneCodeMultiple"/>
        </DemoFlex>
      </D1Group>

      <D1Group label="Flag Icon Visibility (icon-show) & Fallback Icon">
        <DemoFlex>
          <D1Button
            :label="`iconShow: ${String(isFlagVisible)}`"
            :secondary="!isFlagVisible"
            size="sm"
            @click="isFlagVisible = !isFlagVisible"
          />
          <D1Button label="Select VN" outline size="sm" @click="fallbackIconCountry = 'VN'"/>
          <D1Button label="Clear Fallback Field" outline size="sm" @click="fallbackIconCountry = ''"/>
        </DemoFlex>
        <DemoFlex>
          <D1InputCountry
            v-model="toggleFlagSingle"
            label="Toggleable Single Flag"
            :icon-show="isFlagVisible"
            :list="['VN', 'US', 'GB', 'JP']"
            width="280px"
          />
          <D1InputCountry
            v-model="toggleFlagMultiple"
            label="Toggleable Chip Flags"
            :icon-show="isFlagVisible"
            multiple
            :list="['VN', 'US', 'GB', 'JP']"
            width="min(360px, 100%)"
          />
          <D1InputCountry
            model-value="US"
            label="Disabled Flag + Custom Icon"
            :icon-show="false"
            icon="public"
            :list="['VN', 'US', 'GB']"
            width="280px"
          />
          <D1InputCountry
            v-model="fallbackIconCountry"
            label="Custom Icon Until Selected"
            placeholder="Shows globe when empty"
            icon="public"
            cancel="always"
            :list="['VN', 'US', 'GB']"
            width="280px"
          />
          <D1InputCountry
            :model-value="['VN', 'US', 'DE']"
            label="Custom Chip Flags (selectValueAttrs)"
            multiple
            :select-value-attrs="{ iconAttrs: { circle: true, size: 'x' } }"
            :list="['VN', 'US', 'DE', 'JP']"
            width="min(380px, 100%)"
          />
        </DemoFlex>
      </D1Group>

      <D1Group label="Localization (language) & RTL">
        <DemoFlex>
          <D1Button label="en" size="sm" :secondary="displayLanguage !== 'en'" @click="displayLanguage = 'en'"/>
          <D1Button label="ru" size="sm" :secondary="displayLanguage !== 'ru'" @click="displayLanguage = 'ru'"/>
          <D1Button label="vi" size="sm" :secondary="displayLanguage !== 'vi'" @click="displayLanguage = 'vi'"/>
          <D1Button label="fr" size="sm" :secondary="displayLanguage !== 'fr'" @click="displayLanguage = 'fr'"/>
          <D1Button label="de" size="sm" :secondary="displayLanguage !== 'de'" @click="displayLanguage = 'de'"/>
          <D1Button label="ja" size="sm" :secondary="displayLanguage !== 'ja'" @click="displayLanguage = 'ja'"/>
          <D1Button label="ar" size="sm" :secondary="displayLanguage !== 'ar'" @click="displayLanguage = 'ar'"/>
          <DemoValue label="language" :value="displayLanguage"/>
        </DemoFlex>
        <DemoFlex>
          <D1InputCountry
            v-model="localizedSingle"
            label="Localized Single"
            :language="displayLanguage"
            :list="['VN', 'RU', 'US', 'GB', 'FR', 'DE', 'JP']"
            width="300px"
          />
          <D1InputCountry
            v-model="localizedMultiple"
            label="Localized Multiple"
            :language="displayLanguage"
            multiple
            :list="['VN', 'RU', 'US', 'GB', 'FR', 'DE', 'JP']"
            width="min(400px, 100%)"
          />
          <DemoBox dir="rtl">
            <D1InputCountry
              v-model="rtlCountry"
              label="الدولة (RTL)"
              language="ar"
              :list="['VN', 'US', 'GB', 'SA', 'AE']"
              width="280px"
            />
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Appearances, Sizes, Palettes & Layout">
        <DemoFlex>
          <D1InputCountry label="Classic" classic model-value="VN" :list="['VN', 'US', 'GB']" width="260px"/>
          <D1InputCountry label="Filled" filled model-value="US" :list="['VN', 'US', 'GB']" width="260px"/>
          <D1InputCountry label="Outlined" outlined model-value="GB" :list="['VN', 'US', 'GB']" width="260px"/>
          <D1InputCountry label="Tonal" tonal model-value="JP" :list="['VN', 'US', 'JP']" width="260px"/>
          <D1InputCountry label="Boxed" boxed model-value="FR" :list="['VN', 'FR', 'DE']" width="260px"/>
          <D1InputCountry label="Basic" basic model-value="DE" :list="['VN', 'FR', 'DE']" width="260px"/>
        </DemoFlex>

        <DemoFlex>
          <D1InputCountry label="Small (sm)" size="sm" model-value="VN" :list="['VN', 'US', 'GB']" width="260px"/>
          <D1InputCountry label="Medium (md)" size="md" model-value="US" :list="['VN', 'US', 'GB']" width="260px"/>
          <D1InputCountry label="Large (lg)" size="lg" model-value="GB" :list="['VN', 'US', 'GB']" width="260px"/>
          <D1InputCountry label="Display" size="display" model-value="JP" :list="['VN', 'US', 'JP']" width="260px"/>
        </DemoFlex>

        <DemoFlex>
          <D1InputCountry label="Palette Blue" palette="blue" model-value="VN" :list="['VN', 'US', 'GB']" width="260px"/>
          <D1InputCountry label="Palette Emerald" palette="emerald" model-value="US" :list="['VN', 'US', 'GB']" width="260px"/>
          <D1InputCountry label="Palette Red" palette="red" model-value="GB" :list="['VN', 'US', 'GB']" width="260px"/>
          <D1InputCountry label="Palette Amber" palette="amber" model-value="JP" :list="['VN', 'US', 'JP']" width="260px"/>
        </DemoFlex>

        <D1InputCountry label="Block Width" block model-value="VN" :list="['VN', 'US', 'GB', 'JP']"/>
      </D1Group>

      <D1Group label="States, Validation & D1Form Integration">
        <DemoFlex>
          <D1InputCountry label="Disabled Empty" disabled placeholder="Disabled" :list="['VN', 'US']" width="260px"/>
          <D1InputCountry label="Disabled Selected" disabled model-value="VN" :list="['VN', 'US']" width="260px"/>
          <D1InputCountry label="Disabled EditValue" disabled edit-value model-value="US" :list="['VN', 'US']" width="260px"/>
          <D1InputCountry label="Readonly" readonly model-value="GB" :list="['VN', 'US', 'GB']" width="260px"/>
          <D1InputCountry label="Readonly EditValue" readonly edit-value model-value="JP" :list="['VN', 'JP']" width="260px"/>
          <D1InputCountry label="Focus" focus model-value="VN" :list="['VN', 'US']" width="260px"/>
          <D1InputCountry label="Loading" loading model-value="US" :list="['VN', 'US']" width="260px"/>
          <D1InputCountry
            label="Validation Error"
            validation-message="Country selection is required"
            force-show-message
            :list="['VN', 'US']"
            width="260px"
          />
          <D1InputCountry
            label="Warning Message"
            warning-message="Shipping restrictions may apply"
            model-value="US"
            :list="['VN', 'US']"
            width="260px"
          />
          <D1Skeleton active>
            <D1InputCountry label="Skeleton" is-skeleton helper-message="Loading countries..." :list="['VN', 'US']" width="260px"/>
          </D1Skeleton>
        </DemoFlex>

        <DemoFlex>
          <D1Button :label="isDynamicDisabled ? 'Enable Dynamic' : 'Disable Dynamic'" outline size="sm" @click="isDynamicDisabled = !isDynamicDisabled"/>
          <D1Button :label="isDynamicReadonly ? 'Unset Readonly' : 'Set Readonly'" outline size="sm" @click="isDynamicReadonly = !isDynamicReadonly"/>
        </DemoFlex>
        <D1InputCountry
          v-model="dynamicStateCountry"
          label="Dynamic Guarded Country"
          :disabled="isDynamicDisabled"
          :readonly="isDynamicReadonly"
          :list="['VN', 'US', 'GB', 'JP']"
          width="320px"
        />

        <D1Form ref="d1FormReference" @submit.prevent="handleFormSubmit">
          <DemoFlex>
            <D1InputCountry
              v-model="formBillingCountry"
              name="billingCountry"
              label="Billing Country (Required)"
              required
              helper-message="Choose your billing country"
              :list="['VN', 'US', 'GB', 'JP', 'DE']"
              width="320px"
            />
            <D1InputCountry
              v-model="formShippingCountries"
              name="shippingCountries"
              label="Shipping Destinations"
              multiple
              :list="['VN', 'US', 'GB', 'JP', 'DE']"
              width="min(360px, 100%)"
            />
          </DemoFlex>
          <DemoFlex>
            <D1Button type="submit" label="Submit D1Form" size="sm"/>
            <D1Button type="button" label="Reset D1Form" outline size="sm" @click="handleFormReset"/>
          </DemoFlex>
        </D1Form>
        <DemoValue label="formStatus" :value="formStatus"/>
      </D1Group>

      <D1Group label="Slots (Field & Menu) & hide-list">
        <DemoFlex>
          <D1InputCountry
            v-model="slotCountry"
            aria-label="Country with custom slots"
            :list="['VN', 'US', 'GB', 'JP']"
            width="min(380px, 100%)"
          >
            <template #label>
              <strong>Custom #label Slot</strong>
            </template>
            <template #prefix>
              <span>[PRE]</span>
            </template>
            <template #suffix>
              <span>[SUF]</span>
            </template>
            <template #caption>
              <span>ISO</span>
            </template>
            <template #leading>
              <span>★</span>
            </template>
            <template #trailing>
              <span>▾</span>
            </template>
            <template #title>
              <span>Menu #title</span>
            </template>
            <template #contextTop>
              <span>Menu #contextTop</span>
            </template>
            <template #contextBottom>
              <span>Menu #contextBottom</span>
            </template>
            <template #footer>
              <span>Menu #footer</span>
            </template>
          </D1InputCountry>

          <D1InputCountry
            v-model="hideListCountry"
            label="Hidden List With Context Slot"
            hide-list
            :list="['VN', 'US']"
            width="320px"
          >
            <template #contextTop>
              <span>Custom panel when hideList=true</span>
            </template>
          </D1InputCountry>
        </DemoFlex>
      </D1Group>

      <D1Group label="Events">
        <D1InputCountry
          label="Event Tracker"
          :list="['VN', 'US', 'GB', 'JP']"
          width="320px"
          @input="(event, data) => handleTrackEvent('input', { type: event.type, value: data.value })"
          @input-lite="(data) => handleTrackEvent('inputLite', data)"
          @change="(event, data) => handleTrackEvent('change', { type: event.type, value: data.value })"
          @change-lite="(data) => handleTrackEvent('changeLite', data)"
          @focus="(event) => handleTrackEvent('focus', { type: event.type })"
          @blur="(event) => handleTrackEvent('blur', { type: event.type })"
          @update:model-value="(value) => handleTrackEvent('update:modelValue', { value })"
          @update:value="(value) => handleTrackEvent('update:value', { value })"
        />
        <DemoFlex>
          <DemoValue label="eventCount" :value="eventCount"/>
          <DemoValue label="eventName" :value="eventName || 'none'"/>
          <DemoValue label="eventPayload" :value="eventPayload"/>
        </DemoFlex>
      </D1Group>

      <D1Group label="Programmatic Control (Expose)">
        <DemoFlex>
          <D1Button label="toOpen()" outline size="sm" @click="handleOpenExposed"/>
          <D1Button label="toClose()" outline size="sm" @click="handleCloseExposed"/>
          <D1Button label="toggle()" outline size="sm" @click="handleToggleExposed"/>
          <D1Button label="toFocus()" outline size="sm" @click="inputCountryExposeReference?.toFocus(); handleReadExposed()"/>
          <D1Button label="setValue('US')" outline size="sm" @click="inputCountryExposeReference?.setValue('US'); handleReadExposed()"/>
          <D1Button label="setValue('JP')" outline size="sm" @click="inputCountryExposeReference?.setValue('JP'); handleReadExposed()"/>
          <D1Button label="clear()" outline size="sm" @click="inputCountryExposeReference?.clear(); handleReadExposed()"/>
          <D1Button label="previous()" outline size="sm" @click="inputCountryExposeReference?.previous(); handleReadExposed()"/>
          <D1Button label="next()" outline size="sm" @click="inputCountryExposeReference?.next(); handleReadExposed()"/>
          <D1Button label="Read Expose" secondary size="sm" @click="handleReadExposed"/>
        </DemoFlex>
        <D1InputCountry
          ref="inputCountryExposeReference"
          v-model="exposeCountry"
          label="Exposed Country Input"
          :list="['VN', 'US', 'GB', 'JP']"
          width="320px"
        />
        <DemoValue label="exposeOutput" :value="exposeOutput"/>
      </D1Group>

      <D1Group label="Boundary Cases & Lifecycle (Empty, Undefined, Unknown Code, Narrow, inDom, v-if)">
        <DemoFlex>
          <D1InputCountry
            v-model="boundaryEmpty"
            label="Empty String ''"
            placeholder="No selection"
            :list="['VN', 'US', 'GB']"
            width="240px"
          />
          <D1InputCountry
            v-model="boundaryUndefined"
            label="Undefined Value"
            placeholder="Undefined"
            :list="['VN', 'US', 'GB']"
            width="240px"
          />
          <D1InputCountry
            v-model="boundaryUnknown"
            label="Unknown Code (ZZ)"
            :list="['ZZ', 'XX', 'VN', 'US']"
            width="240px"
          />
          <D1InputCountry
            v-model="boundaryNarrow"
            label="Narrow Container (220px)"
            width="220px"
            :list="['VN', 'US', 'GB', 'DO']"
            show-phone-code
          />
          <D1InputCountry
            model-value="VN"
            label="In-DOM Menu (menu-attrs)"
            :menu-attrs="{ windowAttrs: { inDom: true } }"
            :list="['VN', 'US', 'GB']"
            width="240px"
          />
        </DemoFlex>

        <DemoFlex>
          <D1Button
            :label="isDynamicMounted ? 'Unmount (v-if)' : 'Mount (v-if)'"
            outline
            size="sm"
            @click="isDynamicMounted = !isDynamicMounted"
          />
        </DemoFlex>
        <D1InputCountry
          v-if="isDynamicMounted"
          v-model="lifecycleCountry"
          label="Dynamic Lifecycle InputCountry"
          :list="['VN', 'US', 'GB']"
          width="300px"
        />
      </D1Group>
    </D1Section>
  </D1Page>
</template>
