<script setup lang="ts">
import { ref } from 'vue'
import type { InputLanguageExpose } from '@dxtmisha/constructor/InputLanguage'
import { useDemoEvent } from '../../composables/useDemoEvent'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const { eventName, onEvent } = useDemoEvent()
const eventPayload = ref<string>('No events triggered yet')
const eventCount = ref<number>(0)

const singleLanguage = ref<string>('vi')
const multipleLanguages = ref<string[]>(['en', 'vi'])
const editableLanguage = ref<string>('en')
const carouselLanguage = ref<string>('vi')
const stepperLanguage = ref<string>('ru')

const customLanguageList = ref<string[]>(['en', 'vi', 'ru', 'fr', 'de', 'es', 'ja', 'zh'])
const filteredLanguage = ref<string>('vi')
const phoneCodeLanguage = ref<string>('vi')

const isFlagVisible = ref<boolean>(true)
const toggleFlagSingle = ref<string>('vi')
const toggleFlagMultiple = ref<string[]>(['en', 'vi', 'ru'])
const fallbackIconLanguage = ref<string>('')

const displayLanguage = ref<string>('en')
const localizedSingle = ref<string>('vi')
const localizedMultiple = ref<string[]>(['en', 'vi', 'ru'])
const rtlLanguage = ref<string>('ar')

const isDynamicDisabled = ref<boolean>(false)
const isDynamicReadonly = ref<boolean>(false)
const dynamicStateLanguage = ref<string>('en')

const formPrimaryLanguage = ref<string>('')
const formSpokenLanguages = ref<string[]>(['en'])
const formStatus = ref<string>('Not submitted yet')
const d1FormReference = ref<{
  checkValidity: () => boolean
  getValues: () => Record<string, unknown>
  reset: () => void
}>()

const slotLanguage = ref<string>('vi')
const hideListLanguage = ref<string>('en')

const exposeLanguage = ref<string>('vi')
const inputLanguageExposeReference = ref<InputLanguageExpose>()
const exposeOutput = ref<string>('No expose action executed yet')

const boundaryEmpty = ref<string>('')
const boundaryUndefined = ref<string | undefined>(undefined)
const boundaryUnknown = ref<string>('zz')
const boundaryNarrow = ref<string>('vi')
const isDynamicMounted = ref<boolean>(true)
const lifecycleLanguage = ref<string>('en')

const handleTrackEvent = (name: string, payload: unknown): void => {
  eventCount.value += 1
  onEvent(name, payload)
  eventPayload.value = JSON.stringify(payload)
}

const handleReadExposed = (): void => {
  const reference = inputLanguageExposeReference.value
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
  await inputLanguageExposeReference.value?.toOpen()
  handleReadExposed()
}

const handleCloseExposed = async (): Promise<void> => {
  await inputLanguageExposeReference.value?.toClose()
  handleReadExposed()
}

const handleToggleExposed = async (): Promise<void> => {
  await inputLanguageExposeReference.value?.toggle()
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
  formPrimaryLanguage.value = ''
  formSpokenLanguages.value = ['en']
  formStatus.value = 'Form reset'
}
</script>

<template>
  <D1Page label="InputLanguage">
    <D1Section description="Form select input for choosing languages with automatic flag icons, localized and native names, and built-in search">
      <D1Group label="Basic Modes (Default, Search, Filter, EditValue, Arrow, Selection Style, Cancel)">
        <DemoFlex>
          <D1InputLanguage
            label="Default (Full List)"
            placeholder="Select a language"
            width="280px"
          />
          <D1InputLanguage
            label="Search & Filter (min 2)"
            placeholder="Type language or code"
            :highlight-length-start="2"
            show-search
            filter-mode
            width="280px"
          />
          <D1InputLanguage
            label="Without Search"
            :show-search="false"
            :list="['en', 'vi', 'ru', 'fr', 'de']"
            width="280px"
          />
          <D1InputLanguage
            v-model="editableLanguage"
            label="Editable Value (editValue)"
            placeholder="Type or select"
            edit-value
            filter-mode
            autocomplete="language"
            :list="['en', 'vi', 'ru', 'fr', 'de', 'ja']"
            width="280px"
          />
          <D1InputLanguage
            v-model="carouselLanguage"
            label="Arrow Carousel"
            arrow="carousel"
            :list="['en', 'vi', 'ru', 'fr']"
            width="280px"
          />
          <D1InputLanguage
            v-model="stepperLanguage"
            label="Arrow Stepper"
            arrow="stepper"
            :list="['en', 'vi', 'ru', 'fr']"
            width="280px"
          />
          <D1InputLanguage
            label="Selection Style (Auto)"
            selection-style="auto"
            :list="['en', 'vi', 'ru', 'fr']"
            width="280px"
          />
          <D1InputLanguage
            label="Selection Style (Checkbox)"
            selection-style="checkbox"
            :list="['en', 'vi', 'ru', 'fr']"
            width="280px"
          />
          <D1InputLanguage
            label="Selection Style (Radio)"
            selection-style="radio"
            :list="['en', 'vi', 'ru', 'fr']"
            width="280px"
          />
          <D1InputLanguage
            label="Selection Style (Checkmark)"
            selection-style="checkmark"
            :list="['en', 'vi', 'ru', 'fr']"
            width="280px"
          />
          <D1InputLanguage
            label="Cancel Always"
            cancel="always"
            model-value="vi"
            :list="['en', 'vi', 'ru', 'fr']"
            width="280px"
          />
          <D1InputLanguage
            label="Cancel None"
            cancel="none"
            model-value="en"
            :list="['en', 'vi', 'ru', 'fr']"
            width="280px"
          />
        </DemoFlex>
        <DemoFlex>
          <DemoValue label="editableLanguage" :value="editableLanguage"/>
          <DemoValue label="carouselLanguage" :value="carouselLanguage"/>
          <DemoValue label="stepperLanguage" :value="stepperLanguage"/>
        </DemoFlex>
      </D1Group>

      <D1Group label="Reactive v-model Binding (Single, Multiple & Max Limit)">
        <DemoFlex>
          <D1Button label="Set en" outline size="sm" @click="singleLanguage = 'en'"/>
          <D1Button label="Set vi" outline size="sm" @click="singleLanguage = 'vi'"/>
          <D1Button label="Set ru" outline size="sm" @click="singleLanguage = 'ru'"/>
          <D1Button label="Set fr" outline size="sm" @click="singleLanguage = 'fr'"/>
          <D1Button label="Clear Single" outline size="sm" @click="singleLanguage = ''"/>
        </DemoFlex>
        <D1InputLanguage
          v-model="singleLanguage"
          label="Single Language"
          placeholder="Select language"
          :list="['en', 'vi', 'ru', 'fr', 'de', 'ja']"
          width="320px"
        />
        <DemoValue label="singleLanguage" :value="singleLanguage"/>

        <DemoFlex>
          <D1Button label="Set en, vi" outline size="sm" @click="multipleLanguages = ['en', 'vi']"/>
          <D1Button label="Set ru, fr, ja" outline size="sm" @click="multipleLanguages = ['ru', 'fr', 'ja']"/>
          <D1Button label="Clear Multiple" outline size="sm" @click="multipleLanguages = []"/>
        </DemoFlex>
        <D1InputLanguage
          v-model="multipleLanguages"
          label="Multiple Languages (max=3)"
          multiple
          :max="3"
          :list="['en', 'vi', 'ru', 'fr', 'de', 'ja']"
          width="min(420px, 100%)"
        />
        <DemoValue label="multipleLanguages" :value="multipleLanguages"/>
      </D1Group>

      <D1Group label="Filtered List (list) & Optional Phone Codes">
        <DemoFlex>
          <D1Button
            label="8 Languages"
            outline
            size="sm"
            @click="customLanguageList = ['en', 'vi', 'ru', 'fr', 'de', 'es', 'ja', 'zh']"
          />
          <D1Button
            label="Asian (4)"
            outline
            size="sm"
            @click="customLanguageList = ['vi', 'ja', 'ko', 'zh']"
          />
          <D1Button
            label="European (5)"
            outline
            size="sm"
            @click="customLanguageList = ['en', 'fr', 'de', 'es', 'it']"
          />
          <D1Button
            label="All Languages ([])"
            outline
            size="sm"
            @click="customLanguageList = []"
          />
        </DemoFlex>
        <DemoFlex>
          <D1InputLanguage
            v-model="filteredLanguage"
            label="Dynamic Filtered List"
            :list="customLanguageList"
            width="300px"
          />
          <D1InputLanguage
            v-model="phoneCodeLanguage"
            label="With show-phone-code"
            :list="['en', 'vi', 'ru', 'fr', 'de']"
            show-phone-code
            width="300px"
          />
        </DemoFlex>
        <DemoFlex>
          <DemoValue label="filteredLanguage" :value="filteredLanguage"/>
          <DemoValue label="phoneCodeLanguage" :value="phoneCodeLanguage"/>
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
          <D1Button label="Select vi" outline size="sm" @click="fallbackIconLanguage = 'vi'"/>
          <D1Button label="Clear Fallback Field" outline size="sm" @click="fallbackIconLanguage = ''"/>
        </DemoFlex>
        <DemoFlex>
          <D1InputLanguage
            v-model="toggleFlagSingle"
            label="Toggleable Single Flag"
            :icon-show="isFlagVisible"
            :list="['en', 'vi', 'ru', 'fr']"
            width="280px"
          />
          <D1InputLanguage
            v-model="toggleFlagMultiple"
            label="Toggleable Chip Flags"
            :icon-show="isFlagVisible"
            multiple
            :list="['en', 'vi', 'ru', 'fr']"
            width="min(360px, 100%)"
          />
          <D1InputLanguage
            model-value="en"
            label="Disabled Flag + Custom Icon"
            :icon-show="false"
            icon="translate"
            :list="['en', 'vi', 'ru']"
            width="280px"
          />
          <D1InputLanguage
            v-model="fallbackIconLanguage"
            label="Custom Icon Until Selected"
            placeholder="Shows translate when empty"
            icon="translate"
            cancel="always"
            :list="['en', 'vi', 'ru']"
            width="280px"
          />
          <D1InputLanguage
            :model-value="['en', 'vi', 'ru']"
            label="Custom Chip Flags (selectValueAttrs)"
            multiple
            :select-value-attrs="{ iconAttrs: { circle: true, size: 'x' } }"
            :list="['en', 'vi', 'ru', 'fr']"
            width="min(380px, 100%)"
          />
        </DemoFlex>
      </D1Group>

      <D1Group label="Display Localization (language) & RTL">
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
          <D1InputLanguage
            v-model="localizedSingle"
            label="Localized Single"
            :language="displayLanguage"
            :list="['en', 'vi', 'ru', 'fr', 'de', 'ja']"
            width="300px"
          />
          <D1InputLanguage
            v-model="localizedMultiple"
            label="Localized Multiple"
            :language="displayLanguage"
            multiple
            :list="['en', 'vi', 'ru', 'fr', 'de', 'ja']"
            width="min(400px, 100%)"
          />
          <DemoBox dir="rtl">
            <D1InputLanguage
              v-model="rtlLanguage"
              label="اللغة (RTL)"
              language="ar"
              :list="['ar', 'en', 'vi', 'fr']"
              width="280px"
            />
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Appearances, Sizes, Palettes & Layout">
        <DemoFlex>
          <D1InputLanguage label="Classic" classic model-value="vi" :list="['en', 'vi', 'ru']" width="260px"/>
          <D1InputLanguage label="Filled" filled model-value="en" :list="['en', 'vi', 'ru']" width="260px"/>
          <D1InputLanguage label="Outlined" outlined model-value="ru" :list="['en', 'vi', 'ru']" width="260px"/>
          <D1InputLanguage label="Tonal" tonal model-value="fr" :list="['en', 'fr', 'de']" width="260px"/>
          <D1InputLanguage label="Boxed" boxed model-value="de" :list="['en', 'fr', 'de']" width="260px"/>
          <D1InputLanguage label="Basic" basic model-value="ja" :list="['en', 'vi', 'ja']" width="260px"/>
        </DemoFlex>

        <DemoFlex>
          <D1InputLanguage label="Small (sm)" size="sm" model-value="vi" :list="['en', 'vi', 'ru']" width="260px"/>
          <D1InputLanguage label="Medium (md)" size="md" model-value="en" :list="['en', 'vi', 'ru']" width="260px"/>
          <D1InputLanguage label="Large (lg)" size="lg" model-value="ru" :list="['en', 'vi', 'ru']" width="260px"/>
          <D1InputLanguage label="Display" size="display" model-value="fr" :list="['en', 'vi', 'fr']" width="260px"/>
        </DemoFlex>

        <DemoFlex>
          <D1InputLanguage label="Palette Blue" palette="blue" model-value="vi" :list="['en', 'vi', 'ru']" width="260px"/>
          <D1InputLanguage label="Palette Emerald" palette="emerald" model-value="en" :list="['en', 'vi', 'ru']" width="260px"/>
          <D1InputLanguage label="Palette Red" palette="red" model-value="ru" :list="['en', 'vi', 'ru']" width="260px"/>
          <D1InputLanguage label="Palette Amber" palette="amber" model-value="fr" :list="['en', 'vi', 'fr']" width="260px"/>
        </DemoFlex>

        <D1InputLanguage label="Block Width" block model-value="vi" :list="['en', 'vi', 'ru', 'fr']"/>
      </D1Group>

      <D1Group label="States, Validation & D1Form Integration">
        <DemoFlex>
          <D1InputLanguage label="Disabled Empty" disabled placeholder="Disabled" :list="['en', 'vi']" width="260px"/>
          <D1InputLanguage label="Disabled Selected" disabled model-value="vi" :list="['en', 'vi']" width="260px"/>
          <D1InputLanguage label="Disabled EditValue" disabled edit-value model-value="en" :list="['en', 'vi']" width="260px"/>
          <D1InputLanguage label="Readonly" readonly model-value="ru" :list="['en', 'vi', 'ru']" width="260px"/>
          <D1InputLanguage label="Readonly EditValue" readonly edit-value model-value="fr" :list="['en', 'fr']" width="260px"/>
          <D1InputLanguage label="Focus" focus model-value="vi" :list="['en', 'vi']" width="260px"/>
          <D1InputLanguage label="Loading" loading model-value="en" :list="['en', 'vi']" width="260px"/>
          <D1InputLanguage
            label="Validation Error"
            validation-message="Language selection is required"
            force-show-message
            :list="['en', 'vi']"
            width="260px"
          />
          <D1InputLanguage
            label="Warning Message"
            warning-message="Partial translation coverage"
            model-value="vi"
            :list="['en', 'vi']"
            width="260px"
          />
          <D1Skeleton active>
            <D1InputLanguage label="Skeleton" is-skeleton helper-message="Loading languages..." :list="['en', 'vi']" width="260px"/>
          </D1Skeleton>
        </DemoFlex>

        <DemoFlex>
          <D1Button :label="isDynamicDisabled ? 'Enable Dynamic' : 'Disable Dynamic'" outline size="sm" @click="isDynamicDisabled = !isDynamicDisabled"/>
          <D1Button :label="isDynamicReadonly ? 'Unset Readonly' : 'Set Readonly'" outline size="sm" @click="isDynamicReadonly = !isDynamicReadonly"/>
        </DemoFlex>
        <D1InputLanguage
          v-model="dynamicStateLanguage"
          label="Dynamic Guarded Language"
          :disabled="isDynamicDisabled"
          :readonly="isDynamicReadonly"
          :list="['en', 'vi', 'ru', 'fr']"
          width="320px"
        />

        <D1Form ref="d1FormReference" @submit.prevent="handleFormSubmit">
          <DemoFlex>
            <D1InputLanguage
              v-model="formPrimaryLanguage"
              name="primaryLanguage"
              label="Primary Language (Required)"
              required
              helper-message="Choose your interface language"
              :list="['en', 'vi', 'ru', 'fr', 'de']"
              width="320px"
            />
            <D1InputLanguage
              v-model="formSpokenLanguages"
              name="spokenLanguages"
              label="Spoken Languages"
              multiple
              :list="['en', 'vi', 'ru', 'fr', 'de']"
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
          <D1InputLanguage
            v-model="slotLanguage"
            aria-label="Language with custom slots"
            :list="['en', 'vi', 'ru', 'fr']"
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
          </D1InputLanguage>

          <D1InputLanguage
            v-model="hideListLanguage"
            label="Hidden List With Context Slot"
            hide-list
            :list="['en', 'vi']"
            width="320px"
          >
            <template #contextTop>
              <span>Custom panel when hideList=true</span>
            </template>
          </D1InputLanguage>
        </DemoFlex>
      </D1Group>

      <D1Group label="Events">
        <D1InputLanguage
          label="Event Tracker"
          :list="['en', 'vi', 'ru', 'fr']"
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
          <D1Button label="toFocus()" outline size="sm" @click="inputLanguageExposeReference?.toFocus(); handleReadExposed()"/>
          <D1Button label="setValue('en')" outline size="sm" @click="inputLanguageExposeReference?.setValue('en'); handleReadExposed()"/>
          <D1Button label="setValue('ru')" outline size="sm" @click="inputLanguageExposeReference?.setValue('ru'); handleReadExposed()"/>
          <D1Button label="clear()" outline size="sm" @click="inputLanguageExposeReference?.clear(); handleReadExposed()"/>
          <D1Button label="previous()" outline size="sm" @click="inputLanguageExposeReference?.previous(); handleReadExposed()"/>
          <D1Button label="next()" outline size="sm" @click="inputLanguageExposeReference?.next(); handleReadExposed()"/>
          <D1Button label="Read Expose" secondary size="sm" @click="handleReadExposed"/>
        </DemoFlex>
        <D1InputLanguage
          ref="inputLanguageExposeReference"
          v-model="exposeLanguage"
          label="Exposed Language Input"
          :list="['en', 'vi', 'ru', 'fr']"
          width="320px"
        />
        <DemoValue label="exposeOutput" :value="exposeOutput"/>
      </D1Group>

      <D1Group label="Boundary Cases & Lifecycle (Empty, Undefined, Unknown Code, Narrow, inDom, v-if)">
        <DemoFlex>
          <D1InputLanguage
            v-model="boundaryEmpty"
            label="Empty String ''"
            placeholder="No selection"
            :list="['en', 'vi', 'ru']"
            width="240px"
          />
          <D1InputLanguage
            v-model="boundaryUndefined"
            label="Undefined Value"
            placeholder="Undefined"
            :list="['en', 'vi', 'ru']"
            width="240px"
          />
          <D1InputLanguage
            v-model="boundaryUnknown"
            label="Unknown Code (zz)"
            :list="['zz', 'xx', 'en', 'vi']"
            width="240px"
          />
          <D1InputLanguage
            v-model="boundaryNarrow"
            label="Narrow Container (220px)"
            width="220px"
            :list="['en', 'vi', 'ru']"
          />
          <D1InputLanguage
            model-value="vi"
            label="In-DOM Menu (menu-attrs)"
            :menu-attrs="{ windowAttrs: { inDom: true } }"
            :list="['en', 'vi', 'ru']"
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
        <D1InputLanguage
          v-if="isDynamicMounted"
          v-model="lifecycleLanguage"
          label="Dynamic Lifecycle InputLanguage"
          :list="['en', 'vi', 'ru']"
          width="300px"
        />
      </D1Group>
    </D1Section>
  </D1Page>
</template>
