<script setup lang="ts">
import { ref } from 'vue'
import type { MenuChipExpose } from '@dxtmisha/constructor/MenuChip'
import { useDemoEvent } from '../../composables/useDemoEvent'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoLinkBlack from '../../components/DemoLinkBlack.vue'
import DemoValue from '../../components/DemoValue.vue'

const { eventName, onEvent } = useDemoEvent()
const eventPayload = ref<string>('No events triggered yet')
const eventCount = ref<number>(0)
const eventValue = ref<string>('js')

const languageOptions = ref([
  { label: 'JavaScript', value: 'js', icon: 'code' },
  { label: 'TypeScript', value: 'ts', icon: 'code' },
  { label: 'Python', value: 'py', icon: 'code' },
  { label: 'Java', value: 'java', icon: 'code' },
  { label: 'C++', value: 'cpp', icon: 'code' },
  { label: 'Ruby', value: 'rb', icon: 'code' },
  { label: 'Go', value: 'go', icon: 'code' },
  { label: 'PHP', value: 'php', icon: 'code' }
])

const boundaryOptions = ref([
  { label: 'Zero Option (0)', value: 0 },
  { label: 'False Option (false)', value: false },
  { label: 'First Option', value: 'option1' },
  { label: 'Second Option', value: 'option2' },
  { label: 'Disabled Option', value: 'disabled-opt', disabled: true },
  { label: 'Tiếng Việt 🇻🇳 / Кириллица', value: 'unicode' },
  { label: 'Extremely Long Label Option To Verify Narrow Chip Wrapping And Overflow Safety', value: 'long' }
])

const xssOptions = ref([
  { label: '<img src=x onerror=alert(1)> Literal', value: 'xss' },
  { label: 'Safe Option', value: 'safe' }
])

const selectedLanguage = ref<string>('js')
const singleValue = ref<string | number | boolean>('option2')
const multipleValue = ref<Array<string | number>>(['option1', 'unicode'])
const zeroValue = ref<string | number>(0)
const falseValue = ref<string | number | boolean>(false)
const emptyValue = ref<string | undefined>(undefined)
const xssValue = ref<string>('xss')
const formValue = ref<string | number>('option1')
const formSubmittedOutput = ref<string>('Not submitted yet')

const menuChipExposeReference = ref<MenuChipExpose>()
const exposeOutput = ref<string>('No expose action executed yet')
const isDynamicMounted = ref<boolean>(true)

const handleTrackEvent = (name: string, payload: unknown): void => {
  onEvent(name, payload)
  eventCount.value += 1
  eventPayload.value = JSON.stringify(payload)
}

const handleReadExposed = (): void => {
  const currentValue = menuChipExposeReference.value?.getValue()
  const isOpen = menuChipExposeReference.value?.getOpen()
  exposeOutput.value = `value=${JSON.stringify(currentValue)}, open=${String(isOpen)}`
}

const handleExposeAction = async (action: () => unknown): Promise<void> => {
  await action()
  await Promise.resolve()
  window.setTimeout(() => {
    handleReadExposed()
  }, 60)
}

const handleFormSubmit = (event: Event): void => {
  event.preventDefault()
  const formElement = event.currentTarget
  if (formElement instanceof HTMLFormElement) {
    const data = new FormData(formElement)
    formSubmittedOutput.value = JSON.stringify(Object.fromEntries(data.entries()))
  }
}
</script>

<template>
  <DemoLinkBlack />
  <D1Page label="MenuChip">
    <D1Section class="demo-menu-chip-page" description="Chip-based dropdown selector combining Chip, Menu, and Select for clean, compact selection interfaces">
      <D1Group label="Basic Usage & Label Formatting">
        <DemoFlex>
          <D1MenuChip
            v-model="selectedLanguage"
            label="Language"
            :option="languageOptions"
          />
          <D1MenuChip
            v-model="singleValue"
            label="Hide Label (Default)"
            :option="boundaryOptions"
          />
          <D1MenuChip
            v-model="singleValue"
            label="Show Label"
            :hide-label-value="false"
            :option="boundaryOptions"
          />
          <D1MenuChip
            v-model="singleValue"
            label="Custom Separator"
            :hide-label-value="false"
            label-separator=" → "
            :option="boundaryOptions"
          />
          <D1MenuChip
            v-model="singleValue"
            label="No Separator"
            :hide-label-value="false"
            label-separator=""
            :option="boundaryOptions"
          />
        </DemoFlex>
        <DemoValue :value="selectedLanguage" label="Language" />
        <DemoValue :value="singleValue" label="Single Value" />
      </D1Group>

      <D1Group label="Icons, hideValueIcon & Dropdown Arrow">
        <DemoFlex>
          <D1MenuChip
            v-model="selectedLanguage"
            label="Icon + Hide Value (Default)"
            icon="settings"
            :option="languageOptions"
          />
          <D1MenuChip
            v-model="selectedLanguage"
            label="Icon + Show Value"
            icon="settings"
            :hide-value-icon="false"
            :hide-label-value="false"
            :option="languageOptions"
          />
          <D1MenuChip
            v-model="selectedLanguage"
            label="Custom Arrow"
            icon-arrow-down="arrow_drop_down"
            :option="languageOptions"
          />
          <D1MenuChip
            v-model="selectedLanguage"
            label="No Arrow"
            icon-arrow-down=""
            :option="languageOptions"
          />
        </DemoFlex>
      </D1Group>

      <D1Group label="Search, Filter Mode & Multiple Selection">
        <DemoFlex>
          <D1MenuChip
            v-model="selectedLanguage"
            label="With Search"
            show-search
            :option="languageOptions"
          />
          <D1MenuChip
            v-model="selectedLanguage"
            label="Filter Mode"
            show-search
            filter-mode
            :option="languageOptions"
          />
          <D1MenuChip
            v-model="multipleValue"
            label="Multiple (max=3)"
            :hide-label-value="false"
            multiple
            :max="3"
            selection-style="auto"
            :option="boundaryOptions"
          />
        </DemoFlex>
        <DemoValue :value="multipleValue" label="Multiple Value" />
      </D1Group>

      <D1Group label="Chip Appearances, Sizes & Palettes (via chipAttrs)">
        <DemoFlex>
          <D1MenuChip
            v-model="selectedLanguage"
            label="Input (Default)"
            :chip-attrs="{ input: true }"
            :option="languageOptions"
          />
          <D1MenuChip
            v-model="selectedLanguage"
            label="Assistive"
            :chip-attrs="{ assistive: true }"
            :option="languageOptions"
          />
          <D1MenuChip
            v-model="selectedLanguage"
            label="Selected Style"
            :chip-attrs="{ selected: true }"
            :option="languageOptions"
          />
          <D1MenuChip
            v-model="selectedLanguage"
            label="Rounded Full"
            :chip-attrs="{ roundedFull: true }"
            :option="languageOptions"
          />
          <D1MenuChip
            v-model="selectedLanguage"
            label="Inverse"
            :chip-attrs="{ inverse: true }"
            :option="languageOptions"
          />
        </DemoFlex>
        <DemoFlex>
          <D1MenuChip
            v-model="selectedLanguage"
            label="Size XS"
            :chip-attrs="{ size: 'xs' }"
            :option="languageOptions"
          />
          <D1MenuChip
            v-model="selectedLanguage"
            label="Size SM"
            :chip-attrs="{ size: 'sm' }"
            :option="languageOptions"
          />
          <D1MenuChip
            v-model="selectedLanguage"
            label="Size MD"
            :chip-attrs="{ size: 'md' }"
            :option="languageOptions"
          />
          <D1MenuChip
            v-model="selectedLanguage"
            label="Size LG"
            :chip-attrs="{ size: 'lg' }"
            :option="languageOptions"
          />
        </DemoFlex>
        <DemoFlex>
          <D1MenuChip
            v-model="selectedLanguage"
            label="Palette Blue"
            :chip-attrs="{ palette: 'blue', selected: true }"
            :option="languageOptions"
          />
          <D1MenuChip
            v-model="selectedLanguage"
            label="Palette Emerald"
            :chip-attrs="{ palette: 'emerald', selected: true }"
            :option="languageOptions"
          />
          <D1MenuChip
            v-model="selectedLanguage"
            label="Palette Amber"
            :chip-attrs="{ palette: 'amber', selected: true }"
            :option="languageOptions"
          />
          <D1MenuChip
            v-model="selectedLanguage"
            label="Palette Rose"
            :chip-attrs="{ palette: 'rose', selected: true }"
            :option="languageOptions"
          />
        </DemoFlex>
      </D1Group>

      <D1Group label="States & Form Integration">
        <DemoFlex>
          <D1MenuChip
            v-model="selectedLanguage"
            label="Disabled (No Icon)"
            disabled
            :option="languageOptions"
          />
          <D1MenuChip
            v-model="selectedLanguage"
            label="Readonly"
            readonly
            :option="languageOptions"
          />
          <D1MenuChip
            v-model="selectedLanguage"
            label="Loading"
            :chip-attrs="{ loading: true }"
            :option="languageOptions"
          />
          <D1MenuChip
            v-model="emptyValue"
            label="Empty Option List"
            :option="[]"
          />
        </DemoFlex>

        <D1Form class="demo-menu-chip-page__form" @submit="handleFormSubmit">
          <DemoFlex>
            <D1MenuChip
              v-model="formValue"
              name="menuChipFormField"
              label="Form Field"
              :hide-label-value="false"
              :option="boundaryOptions"
            />
            <D1MenuChip
              model-value="disabledVal"
              name="disabledFormField"
              label="Disabled Field"
              disabled
              :option="[{ label: 'Disabled Val', value: 'disabledVal' }]"
            />
            <D1Button label="Submit Form" type="submit" outline size="sm" />
          </DemoFlex>
        </D1Form>
        <DemoValue :value="formSubmittedOutput" label="Submitted FormData" />
      </D1Group>

      <D1Group label="Slots (#default, #title, #contextTop, #contextBottom, #footer)">
        <DemoFlex>
          <D1MenuChip
            v-model="singleValue"
            :option="boundaryOptions"
          >
            <template #default="{ selectedNames }">
              <span>Custom Chip ({{ selectedNames?.value?.join(', ') || 'Empty' }})</span>
            </template>
            <template #title>
              <div class="demo-menu-chip-page__slot-banner">Custom #title</div>
            </template>
            <template #contextTop>
              <div class="demo-menu-chip-page__slot-banner">Custom #contextTop</div>
            </template>
            <template #contextBottom>
              <div class="demo-menu-chip-page__slot-banner">Custom #contextBottom</div>
            </template>
            <template #footer>
              <div class="demo-menu-chip-page__slot-banner">Custom #footer</div>
            </template>
          </D1MenuChip>
          <D1MenuChip
            v-model="singleValue"
            label="Hide List + Slot"
            hide-list
            :option="boundaryOptions"
          >
            <template #contextTop>
              <div class="demo-menu-chip-page__slot-banner">Custom content with hideList</div>
            </template>
          </D1MenuChip>
        </DemoFlex>
      </D1Group>

      <D1Group label="Events">
        <D1MenuChip
          v-model="eventValue"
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
        <DemoValue :value="eventValue" label="Event Tracker Value" />
        <DemoValue :value="eventCount" label="Event Count" />
        <DemoValue :value="eventName" label="Last Event" />
        <DemoValue :value="eventPayload" label="Last Payload" />
      </D1Group>

      <D1Group label="Expose, Boundaries & Lifecycle (v-if)">
        <DemoFlex>
          <D1Button label="toOpen()" outline size="sm" @click="handleExposeAction(() => menuChipExposeReference?.toOpen())" />
          <D1Button label="toClose()" outline size="sm" @click="handleExposeAction(() => menuChipExposeReference?.toClose())" />
          <D1Button label="toFocus()" outline size="sm" @click="handleExposeAction(() => menuChipExposeReference?.toFocus())" />
          <D1Button label="setValue('option1')" outline size="sm" @click="handleExposeAction(() => menuChipExposeReference?.setValue('option1'))" />
          <D1Button label="clear()" outline size="sm" @click="handleExposeAction(() => menuChipExposeReference?.clear())" />
          <D1Button label="Read Expose" outline size="sm" @click="handleReadExposed" />
          <D1Button
            :label="isDynamicMounted ? 'Unmount (v-if)' : 'Mount (v-if)'"
            outline
            size="sm"
            @click="isDynamicMounted = !isDynamicMounted"
          />
        </DemoFlex>

        <DemoFlex>
          <DemoBox v-if="isDynamicMounted" class="demo-menu-chip-page__narrow">
            <D1MenuChip
              ref="menuChipExposeReference"
              v-model="singleValue"
              label="Exposed Chip"
              :hide-label-value="false"
              :option="boundaryOptions"
            />
          </DemoBox>
          <DemoBox class="demo-menu-chip-page__narrow">
            <D1MenuChip
              v-model="zeroValue"
              :label="0"
              :hide-label-value="false"
              :option="boundaryOptions"
            />
          </DemoBox>
          <DemoBox class="demo-menu-chip-page__narrow">
            <D1MenuChip
              v-model="falseValue"
              label="False Value"
              :hide-label-value="false"
              :option="boundaryOptions"
            />
          </DemoBox>
          <DemoBox class="demo-menu-chip-page__narrow">
            <D1MenuChip
              v-model="emptyValue"
              label="Unselected"
              :option="boundaryOptions"
            />
          </DemoBox>
          <DemoBox class="demo-menu-chip-page__narrow">
            <D1MenuChip
              model-value="long"
              label="Long Value"
              :option="boundaryOptions"
            />
          </DemoBox>
          <DemoBox class="demo-menu-chip-page__narrow">
            <D1MenuChip
              v-model="xssValue"
              label="XSS Literal"
              :option="xssOptions"
            />
          </DemoBox>
        </DemoFlex>
        <DemoValue :value="exposeOutput" label="Expose State" />
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
.demo-menu-chip-page {
  &__form {
    margin-top: 8px;
  }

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
