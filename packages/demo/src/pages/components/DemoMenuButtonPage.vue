<script setup lang="ts">
import { ref } from 'vue'
import type { FormElementsValues, FormExpose } from '@dxtmisha/constructor/Form'
import type { MenuButtonExpose } from '@dxtmisha/constructor/MenuButton'
import { useDemoEvent } from '../../composables/useDemoEvent'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoLinkBlack from '../../components/DemoLinkBlack.vue'
import DemoValue from '../../components/DemoValue.vue'

const { eventName, onEvent } = useDemoEvent()
const eventPayload = ref<string>('No events triggered yet')
const eventHistory = ref<string[]>([])

const languageOptions = ref([
  { label: 'JavaScript', value: 'js', icon: 'code' },
  { label: 'TypeScript', value: 'ts', icon: 'code' },
  { label: 'Python', value: 'py', icon: 'code' },
  { label: 'Java', value: 'java', icon: 'code' },
  { label: 'C++', value: 'cpp', icon: 'code', disabled: true },
  { label: 'Ruby', value: 'rb', icon: 'code' },
  { label: 'Go', value: 'go', icon: 'code' },
  { label: 'PHP', value: 'php', icon: 'code' }
])

const boundaryOptions = ref([
  { label: 'Zero Option (0)', value: 0 },
  { label: 'False Option', value: false },
  { label: 'First Option', value: 'option1' },
  { label: 'Second Option', value: 'option2' },
  { label: 'Tiếng Việt 🇻🇳 / Кириллица / العربية', value: 'unicode' },
  { label: 'Extremely Long Label Option To Verify Narrow Button Wrapping And Overflow Safety', value: 'long' },
  { label: 'Superlongunbrokenoptionlabelwithoutanyspacesfortestingoverflowbehavior1234567890', value: 'unbroken' },
  { label: '<img src=x onerror=alert(1)>', value: 'xss' }
])

const emptyOptions = ref<Array<{ label: string, value: string }>>([])

const selectedLanguage = ref<string>('js')
const singleValue = ref<string | number | boolean | undefined>('option2')
const multipleValue = ref<Array<string | number | boolean>>(['option1', 'unicode'])
const zeroValue = ref<string | number>(0)
const falseValue = ref<boolean>(false)
const emptyValue = ref<string | undefined>(undefined)
const eventTrackedValue = ref<string>('js')
const xssValue = ref<string>('xss')
const unbrokenValue = ref<string>('unbroken')
const emptyIconObject = {}

const isDynamicDisabled = ref<boolean>(false)
const isDynamicReadonly = ref<boolean>(false)
const isDynamicLoading = ref<boolean>(false)
const isDynamicSkeleton = ref<boolean>(false)

const d1FormRef = ref<FormExpose>()
const d1FormValues = ref<FormElementsValues>({
  menuButtonFormField: 'option2',
  menuButtonRequiredField: '',
  menuButtonDisabledField: 'js'
})
const d1FormStatus = ref<string>('Not submitted')

const menuButtonExposeReference = ref<MenuButtonExpose>()
const exposeOutput = ref<string>('No expose action executed yet')
const isDynamicMounted = ref<boolean>(true)

const handleTrackEvent = (name: string, payload: unknown): void => {
  onEvent(name, payload)
  eventPayload.value = JSON.stringify(payload)
  eventHistory.value = [...eventHistory.value.slice(-7), `${name}:${JSON.stringify(payload)}`]
}

const handleClearEventLog = (): void => {
  eventPayload.value = 'No events triggered yet'
  eventHistory.value = []
}

const handleD1FormSubmit = (): void => {
  if (!d1FormRef.value?.checkValidity()) {
    d1FormStatus.value = 'D1Form invalid (blocked)'
    return
  }

  d1FormStatus.value = `D1Form valid: ${JSON.stringify(d1FormRef.value.getValues())}`
}

const handleD1FormReset = (): void => {
  d1FormRef.value?.reset()
  d1FormStatus.value = 'D1Form reset'
}

const handleReadExposed = (): void => {
  const currentValue = menuButtonExposeReference.value?.getValue()
  const isOpen = menuButtonExposeReference.value?.getOpen()
  const isValid = menuButtonExposeReference.value?.checkValidity()
  const isChanged = menuButtonExposeReference.value?.isChanged()
  exposeOutput.value = `value=${JSON.stringify(currentValue)}, open=${String(isOpen)}, valid=${String(isValid)}, changed=${String(isChanged)}`
}

const handleFocusExposed = (): void => {
  menuButtonExposeReference.value?.toFocus()
  const activeElement = typeof document !== 'undefined' ? document.activeElement : null
  exposeOutput.value = JSON.stringify({
    action: 'toFocus',
    focusedTag: activeElement?.tagName ?? null,
    focusedText: activeElement?.textContent?.trim() ?? null
  })
}
</script>

<template>
  <DemoLinkBlack />
  <D1Page label="MenuButton">
    <D1Section class="demo-menu-button-page" description="Button-based dropdown selector combining Button, Menu, and Select for clean, compact selection interfaces">
      <D1Group label="Basic Usage & Label Formatting">
        <DemoFlex>
          <D1MenuButton
            v-model="selectedLanguage"
            label="Language"
            :option="languageOptions"
          />
          <D1MenuButton
            v-model="singleValue"
            label="Hide Label (Default)"
            :option="boundaryOptions"
          />
          <D1MenuButton
            v-model="singleValue"
            label="Show Label"
            :hide-label-value="false"
            :option="boundaryOptions"
          />
          <D1MenuButton
            v-model="singleValue"
            label="Custom Separator"
            :hide-label-value="false"
            label-separator=" → "
            :option="boundaryOptions"
          />
          <D1MenuButton
            v-model="singleValue"
            label="Empty Separator"
            :hide-label-value="false"
            label-separator=""
            :option="boundaryOptions"
          />
        </DemoFlex>
        <DemoFlex>
          <D1Button label="Set Option 1" size="sm" outline @click="singleValue = 'option1'" />
          <D1Button label="Set Unicode" size="sm" outline @click="singleValue = 'unicode'" />
          <D1Button label="Clear Single" size="sm" outline @click="singleValue = undefined" />
          <D1Button label="Reset Language" size="sm" outline @click="selectedLanguage = 'js'" />
        </DemoFlex>
        <DemoValue :value="selectedLanguage" label="Language" />
        <DemoValue :value="singleValue" label="Single Value" />
      </D1Group>

      <D1Group label="Icons, hideValueIcon & Dropdown Arrow">
        <DemoFlex>
          <D1MenuButton
            v-model="selectedLanguage"
            label="Icon + Hide Value (Default)"
            icon="settings"
            :option="languageOptions"
          />
          <D1MenuButton
            v-model="selectedLanguage"
            label="Icon + Show Value"
            icon="settings"
            :hide-value-icon="false"
            :hide-label-value="false"
            :option="languageOptions"
          />
          <D1MenuButton
            v-model="selectedLanguage"
            label="Empty Icon Object"
            :icon="emptyIconObject"
            :hide-value-icon="true"
            :hide-label-value="false"
            :option="languageOptions"
          />
          <D1MenuButton
            v-model="selectedLanguage"
            label="Custom Arrow"
            icon-arrow-down="arrow_drop_down"
            :option="languageOptions"
          />
          <D1MenuButton
            v-model="selectedLanguage"
            label="No Arrow"
            :icon-arrow-down="''"
            :option="languageOptions"
          />
        </DemoFlex>
      </D1Group>

      <D1Group label="Search, Filter Mode, hideList & Multiple Selection">
        <DemoFlex>
          <D1MenuButton
            v-model="selectedLanguage"
            label="With Search"
            :hide-label-value="false"
            show-search
            :option="languageOptions"
          />
          <D1MenuButton
            v-model="selectedLanguage"
            label="Filter Mode"
            :hide-label-value="false"
            show-search
            filter-mode
            :option="languageOptions"
          />
          <D1MenuButton
            v-model="selectedLanguage"
            label="Hide List"
            :hide-label-value="false"
            hide-list
            :option="languageOptions"
          >
            <template #contextTop>
              <div class="demo-menu-button-page__slot-banner">Custom Panel Content (hideList=true)</div>
            </template>
          </D1MenuButton>
          <D1MenuButton
            v-model="multipleValue"
            label="Multiple (max=3)"
            :hide-label-value="false"
            multiple
            :max="3"
            selection-style="auto"
            :option="boundaryOptions"
          />
          <D1MenuButton
            v-model="selectedLanguage"
            label="Style Radio"
            :hide-label-value="false"
            selection-style="radio"
            :option="languageOptions"
          />
          <D1MenuButton
            v-model="multipleValue"
            label="Style Checkbox"
            :hide-label-value="false"
            multiple
            selection-style="checkbox"
            :option="boundaryOptions"
          />
          <D1MenuButton
            v-model="selectedLanguage"
            label="Style None"
            :hide-label-value="false"
            selection-style="none"
            :option="languageOptions"
          />
        </DemoFlex>
        <DemoFlex>
          <D1Button label="Clear Multiple" size="sm" outline @click="multipleValue = []" />
          <D1Button label="Reset Multiple" size="sm" outline @click="multipleValue = ['option1', 'unicode']" />
        </DemoFlex>
        <DemoValue :value="multipleValue" label="Multiple Value" />
      </D1Group>

      <D1Group label="Button Appearances, Sizes & Palettes (via buttonAttrs)">
        <DemoFlex>
          <D1MenuButton
            v-model="selectedLanguage"
            label="Primary"
            :hide-label-value="false"
            :button-attrs="{ primary: true }"
            :option="languageOptions"
          />
          <D1MenuButton
            v-model="selectedLanguage"
            label="Secondary"
            :hide-label-value="false"
            :button-attrs="{ secondary: true }"
            :option="languageOptions"
          />
          <D1MenuButton
            v-model="selectedLanguage"
            label="Outline"
            :hide-label-value="false"
            :button-attrs="{ outline: true }"
            :option="languageOptions"
          />
          <D1MenuButton
            v-model="selectedLanguage"
            label="Text"
            :hide-label-value="false"
            :button-attrs="{ text: true }"
            :option="languageOptions"
          />
          <D1MenuButton
            v-model="selectedLanguage"
            label="Size XS"
            :hide-label-value="false"
            :button-attrs="{ size: 'xs' }"
            :option="languageOptions"
          />
          <D1MenuButton
            v-model="selectedLanguage"
            label="Size MD"
            :hide-label-value="false"
            :button-attrs="{ size: 'md' }"
            :option="languageOptions"
          />
          <D1MenuButton
            v-model="selectedLanguage"
            label="Size LG"
            :hide-label-value="false"
            :button-attrs="{ size: 'lg' }"
            :option="languageOptions"
          />
          <D1MenuButton
            v-model="selectedLanguage"
            label="Palette Blue"
            :hide-label-value="false"
            :button-attrs="{ palette: 'blue', primary: true }"
            :option="languageOptions"
          />
          <D1MenuButton
            v-model="selectedLanguage"
            label="Palette Emerald"
            :hide-label-value="false"
            :button-attrs="{ palette: 'emerald', outline: true }"
            :option="languageOptions"
          />
          <D1MenuButton
            v-model="selectedLanguage"
            label="Palette Red"
            :hide-label-value="false"
            :button-attrs="{ palette: 'red', primary: true }"
            :option="languageOptions"
          />
        </DemoFlex>
      </D1Group>

      <D1Group label="States & Form Integration">
        <DemoFlex>
          <D1MenuButton
            v-model="selectedLanguage"
            label="Disabled (No Icon)"
            :hide-label-value="false"
            disabled
            :option="languageOptions"
          />
          <D1MenuButton
            v-model="selectedLanguage"
            label="Disabled (With Icon)"
            icon="settings"
            disabled
            :option="languageOptions"
          />
          <D1MenuButton
            v-model="selectedLanguage"
            label="Readonly"
            :hide-label-value="false"
            readonly
            :option="languageOptions"
          />
          <D1MenuButton
            v-model="selectedLanguage"
            label="Loading"
            :hide-label-value="false"
            :button-attrs="{ loading: true }"
            :option="languageOptions"
          />
          <D1Skeleton :active="true">
            <D1MenuButton
              v-model="selectedLanguage"
              label="Skeleton"
              :hide-label-value="false"
              :button-attrs="{ isSkeleton: true }"
              :option="languageOptions"
            />
          </D1Skeleton>
          <D1MenuButton
            label="Empty Options"
            :option="emptyOptions"
          />
        </DemoFlex>

        <DemoFlex>
          <D1Button :label="isDynamicDisabled ? 'Enable Dynamic' : 'Disable Dynamic'" size="sm" outline @click="isDynamicDisabled = !isDynamicDisabled" />
          <D1Button :label="isDynamicReadonly ? 'Unlock Readonly' : 'Set Readonly'" size="sm" outline @click="isDynamicReadonly = !isDynamicReadonly" />
          <D1Button :label="isDynamicLoading ? 'Stop Loading' : 'Set Loading'" size="sm" outline @click="isDynamicLoading = !isDynamicLoading" />
          <D1Button :label="isDynamicSkeleton ? 'Hide Skeleton' : 'Show Skeleton'" size="sm" outline @click="isDynamicSkeleton = !isDynamicSkeleton" />
          <D1Skeleton :active="isDynamicSkeleton">
            <D1MenuButton
              v-model="selectedLanguage"
              label="Dynamic State"
              :disabled="isDynamicDisabled"
              :readonly="isDynamicReadonly"
              :button-attrs="{ loading: isDynamicLoading, isSkeleton: isDynamicSkeleton }"
              :option="languageOptions"
            />
          </D1Skeleton>
        </DemoFlex>

        <D1Form
          ref="d1FormRef"
          v-model="d1FormValues"
          @submit.prevent="handleD1FormSubmit"
        >
          <DemoFlex>
            <D1MenuButton
              v-model="d1FormValues.menuButtonFormField"
              name="menuButtonFormField"
              label="Form Field"
              :hide-label-value="false"
              :option="boundaryOptions"
            />
            <D1MenuButton
              v-model="d1FormValues.menuButtonRequiredField"
              name="menuButtonRequiredField"
              label="Required Field"
              required
              :hide-label-value="false"
              :option="boundaryOptions"
            />
            <D1MenuButton
              v-model="d1FormValues.menuButtonDisabledField"
              name="menuButtonDisabledField"
              label="Disabled Form Field"
              disabled
              :hide-label-value="false"
              :option="languageOptions"
            />
          </DemoFlex>
          <DemoFlex>
            <D1Button type="submit" label="Submit D1Form" size="sm" />
            <D1Button type="button" label="Reset D1Form" size="sm" outline @click="handleD1FormReset" />
          </DemoFlex>
        </D1Form>
        <DemoValue :value="d1FormStatus" label="D1Form Status" />
        <DemoValue :value="d1FormValues" label="D1Form Values" />
      </D1Group>

      <D1Group label="Slots (#default, #title, #contextTop, #contextBottom, #footer)">
        <DemoFlex>
          <D1MenuButton
            aria-label="Menu button 1"
            v-model="singleValue"
            :option="boundaryOptions"
          >
            <template #default="{ selectedNames }">
              <span>Custom Trigger ({{ selectedNames?.value?.join(', ') || 'Empty' }})</span>
            </template>
            <template #title>
              <div class="demo-menu-button-page__slot-banner">Custom #title</div>
            </template>
            <template #contextTop>
              <div class="demo-menu-button-page__slot-banner">Custom #contextTop</div>
            </template>
            <template #contextBottom>
              <div class="demo-menu-button-page__slot-banner">Custom #contextBottom</div>
            </template>
            <template #footer>
              <div class="demo-menu-button-page__slot-banner">Custom #footer</div>
            </template>
          </D1MenuButton>
        </DemoFlex>
      </D1Group>

      <D1Group label="Events">
        <DemoFlex>
          <D1MenuButton
            v-model="eventTrackedValue"
            label="Event Tracker"
            :hide-label-value="false"
            :option="languageOptions"
            @input="(event, data) => handleTrackEvent('input', { type: event.type, value: data.value })"
            @input-lite="(data) => handleTrackEvent('inputLite', data)"
            @change="(event, data) => handleTrackEvent('change', { type: event.type, value: data.value })"
            @change-lite="(data) => handleTrackEvent('changeLite', data)"
            @focus="(event) => handleTrackEvent('focus', { type: event.type })"
            @blur="(event) => handleTrackEvent('blur', { type: event.type })"
            @update:model-value="(value) => handleTrackEvent('update:modelValue', { value })"
          />
          <D1Button label="Clear Events" size="sm" outline @click="handleClearEventLog" />
        </DemoFlex>
        <DemoValue :value="eventName" label="Last Event" />
        <DemoValue :value="eventPayload" label="Last Payload" />
        <DemoValue :value="eventHistory" label="Event History" />
      </D1Group>

      <D1Group label="Expose, Boundaries & Lifecycle (v-if)">
        <DemoFlex>
          <D1Button label="toOpen()" outline size="sm" @click="menuButtonExposeReference?.toOpen(); handleReadExposed()" />
          <D1Button label="toClose()" outline size="sm" @click="menuButtonExposeReference?.toClose(); handleReadExposed()" />
          <D1Button label="toggle()" outline size="sm" @click="menuButtonExposeReference?.toggle(); handleReadExposed()" />
          <D1Button label="toFocus()" outline size="sm" @click="handleFocusExposed" />
          <D1Button label="setValue('option1')" outline size="sm" @click="menuButtonExposeReference?.setValue('option1'); handleReadExposed()" />
          <D1Button label="clear()" outline size="sm" @click="menuButtonExposeReference?.clear(); handleReadExposed()" />
          <D1Button label="Read Expose" outline size="sm" @click="handleReadExposed" />
          <D1Button
            :label="isDynamicMounted ? 'Unmount (v-if)' : 'Mount (v-if)'"
            outline
            size="sm"
            @click="isDynamicMounted = !isDynamicMounted"
          />
        </DemoFlex>

        <DemoFlex>
          <DemoBox v-if="isDynamicMounted" class="demo-menu-button-page__narrow">
            <D1MenuButton
              ref="menuButtonExposeReference"
              v-model="singleValue"
              label="Exposed Button"
              :hide-label-value="false"
              :option="boundaryOptions"
            />
          </DemoBox>
          <DemoBox class="demo-menu-button-page__narrow">
            <D1MenuButton
              v-model="zeroValue"
              :label="0"
              :hide-label-value="false"
              :option="boundaryOptions"
            />
          </DemoBox>
          <DemoBox class="demo-menu-button-page__narrow">
            <D1MenuButton
              v-model="falseValue"
              label="False Value"
              :hide-label-value="false"
              :option="boundaryOptions"
            />
          </DemoBox>
          <DemoBox class="demo-menu-button-page__narrow">
            <D1MenuButton
              v-model="emptyValue"
              label="Unselected"
              :option="boundaryOptions"
            />
          </DemoBox>
          <DemoBox class="demo-menu-button-page__narrow">
            <D1MenuButton
              v-model="unbrokenValue"
              label="Long Value"
              :option="boundaryOptions"
            />
          </DemoBox>
          <DemoBox class="demo-menu-button-page__narrow">
            <D1MenuButton
              v-model="xssValue"
              label="<img src=x onerror=alert(1)>"
              :hide-label-value="false"
              :option="boundaryOptions"
            />
          </DemoBox>
        </DemoFlex>
        <DemoValue :value="exposeOutput" label="Expose State" />
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
.demo-menu-button-page {
  &__narrow {
    width: 260px;
    max-width: 100%;
  }

  &__slot-banner {
    padding: 4px 8px;
    font-size: 12px;
  }
}
</style>
