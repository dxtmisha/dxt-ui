<script setup lang="ts">
import { ref } from 'vue'
import type { ListList } from '@dxtmisha/functional'
import type { EventClickValue } from '@dxtmisha/constructor'
import { useDemoEvent } from '../../composables/useDemoEvent'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoLinkBlack from '../../components/DemoLinkBlack.vue'
import DemoValue from '../../components/DemoValue.vue'

const createInitialChips = (): ListList => [
  { label: 'Design', value: 'design', index: 'design', type: 'item', icon: 'palette' },
  { label: 'Frontend', value: 'frontend', index: 'frontend', type: 'item', icon: 'code' },
  { label: 'Accessibility', value: 'a11y', index: 'a11y', type: 'item', icon: 'accessibility_new' }
]

const selectedChips = ref<ListList>(createInitialChips())
const isInteractiveDisabled = ref<boolean>(false)
const isInteractiveMultiple = ref<boolean>(true)
const isInteractiveIconShow = ref<boolean>(true)
const isLifecycleMounted = ref<boolean>(true)

const { eventName, onEvent } = useDemoEvent()
const clickCount = ref<number>(0)
const clickLiteCount = ref<number>(0)
const lastClickPayload = ref<string>('No click events yet')
const lastClickLitePayload = ref<string>('No clickLite events yet')

const xssLabel = '<img src=x onerror="window.__selectValueXss = true">'

const handleChipRemove = (_event: MouseEvent, payload: EventClickValue): void => {
  clickCount.value += 1
  onEvent('click', payload)
  lastClickPayload.value = JSON.stringify(payload)

  if (Array.isArray(selectedChips.value)) {
    selectedChips.value = selectedChips.value.filter(
      item => String(item.value) !== String(payload.value)
    )
  }
}

const handleClickLite = (payload: EventClickValue): void => {
  clickLiteCount.value += 1
  onEvent('clickLite', payload)
  lastClickLitePayload.value = JSON.stringify(payload)
}

const handleResetChips = (): void => {
  selectedChips.value = createInitialChips()
  clickCount.value = 0
  clickLiteCount.value = 0
  lastClickPayload.value = 'No click events yet'
  lastClickLitePayload.value = 'No clickLite events yet'
}

const handleAddChip = (): void => {
  if (Array.isArray(selectedChips.value)) {
    const nextIndex = selectedChips.value.length + 1
    selectedChips.value = [
      ...selectedChips.value,
      {
        label: `Tag ${nextIndex}`,
        value: `tag-${nextIndex}`,
        index: `tag-${nextIndex}`,
        type: 'item',
        icon: 'label'
      }
    ]
  }
}
</script>

<template>
  <DemoLinkBlack/>
  <D1Page label="SelectValue">
    <D1Section class="demo-select-value-page" description="Display component for selected values in select controls, showing chips for multiple selection or single text value">
      <D1Group label="Basic Modes (Placeholder, Single, Zero, Fallbacks & Disabled)">
        <DemoFlex>
          <DemoBox>
            <D1SelectValue data-testid="sv-placeholder" placeholder="Choose an option"/>
          </DemoBox>
          <DemoBox>
            <D1SelectValue data-testid="sv-single" :value="[{ label: 'Single Option', value: 'single', index: 'single', type: 'item' }]"/>
          </DemoBox>
          <DemoBox>
            <D1SelectValue data-testid="sv-zero-label" :value="[{ label: '0', value: 0, index: '0', type: 'item' }]"/>
          </DemoBox>
          <DemoBox>
            <D1SelectValue data-testid="sv-zero-fallback" :value="[{ value: 0, index: 'zero', type: 'item' }]"/>
          </DemoBox>
          <DemoBox>
            <D1SelectValue data-testid="sv-false-string" :value="[{ value: 'false', index: 'false', type: 'item' }]"/>
          </DemoBox>
          <DemoBox>
            <D1SelectValue data-testid="sv-empty-label-fallback" :value="[{ label: '', value: 'fallback-val', index: 'fb', type: 'item' }]"/>
          </DemoBox>
          <DemoBox>
            <D1SelectValue data-testid="sv-empty-placeholder" :value="[]" placeholder="Empty list fallback"/>
          </DemoBox>
          <DemoBox>
            <D1SelectValue data-testid="sv-empty-plain" :value="[]"/>
          </DemoBox>
          <DemoBox>
            <D1SelectValue data-testid="sv-nan" :value="[{ value: Number.NaN, index: 'nan', type: 'item' }]"/>
          </DemoBox>
          <DemoBox>
            <D1SelectValue
              data-testid="sv-single-disabled"
              disabled
              :value="[{ label: 'Disabled single', value: 'ds', index: 'ds', type: 'item' }]"
            />
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Multiple Chips, Icons & Interactive Removal">
        <DemoFlex>
          <D1Button label="Add Chip" @click="handleAddChip"/>
          <D1Button label="Reset Chips" outline @click="handleResetChips"/>
          <D1Button
            :label="isInteractiveDisabled ? 'Enable' : 'Disable'"
            outline
            @click="isInteractiveDisabled = !isInteractiveDisabled"
          />
          <D1Button
            :label="isInteractiveMultiple ? 'Mode: Multiple' : 'Mode: Single'"
            outline
            @click="isInteractiveMultiple = !isInteractiveMultiple"
          />
          <D1Button
            :label="isInteractiveIconShow ? 'Icons: On' : 'Icons: Off'"
            outline
            @click="isInteractiveIconShow = !isInteractiveIconShow"
          />
        </DemoFlex>
        <D1SelectValue
          data-testid="sv-interactive"
          :multiple="isInteractiveMultiple"
          :icon-show="isInteractiveIconShow"
          :disabled="isInteractiveDisabled"
          placeholder="All chips removed"
          :value="selectedChips"
          @click="handleChipRemove"
          @click-lite="handleClickLite"
        />
        <DemoValue data-testid="val-chips" :value="selectedChips" label="Selected items"/>
        <DemoValue data-testid="val-event" :value="eventName" label="Last event"/>
        <DemoValue data-testid="val-click-count" :value="clickCount" label="Click count"/>
        <DemoValue data-testid="val-click-lite-count" :value="clickLiteCount" label="clickLite count"/>
        <DemoValue data-testid="val-click-payload" :value="lastClickPayload" label="Last click payload"/>
        <DemoValue data-testid="val-click-lite-payload" :value="lastClickLitePayload" label="Last clickLite payload"/>
      </D1Group>

      <D1Group label="Customization (chipAttrs, iconAttrs, iconCancel, textCancel) & Disabled">
        <DemoFlex>
          <DemoBox>
            <D1SelectValue
              data-testid="sv-custom-cancel"
              multiple
              icon-cancel="delete"
              text-cancel="Remove item"
              :chip-attrs="{ selected: true, palette: 'blue', size: 'xs' }"
              :value="[
                { label: 'Selected Blue', value: '1', index: '1', type: 'item' },
                { label: 'Custom Cancel', value: '2', index: '2', type: 'item' }
              ]"
            />
          </DemoBox>
          <DemoBox>
            <D1SelectValue
              data-testid="sv-custom-sm"
              multiple
              icon-show
              :icon-attrs="{ class: 'demo-select-value-custom-icon' }"
              :chip-attrs="{ assistive: true, roundedFull: true, size: 'sm', iconAttrs: { turn: false } }"
              :value="[
                { label: 'Size SM', value: 'sm-1', index: 'sm-1', type: 'item', icon: 'star' },
                { label: 'Rounded', value: 'sm-2', index: 'sm-2', type: 'item', icon: 'bolt' }
              ]"
            />
          </DemoBox>
          <DemoBox>
            <D1SelectValue
              data-testid="sv-no-cancel-icon"
              multiple
              icon-cancel=""
              :value="[
                { label: 'No Cancel 1', value: 'nc-1', index: 'nc-1', type: 'item' },
                { label: 'No Cancel 2', value: 'nc-2', index: 'nc-2', type: 'item' }
              ]"
            />
          </DemoBox>
          <DemoBox>
            <D1SelectValue
              data-testid="sv-object-cancel"
              multiple
              :icon-cancel="{ icon: 'cancel', ariaLabel: 'Custom object cancel' }"
              :value="[
                { label: 'Object Icon', value: 'obj-1', index: 'obj-1', type: 'item' }
              ]"
            />
          </DemoBox>
          <DemoBox>
            <D1SelectValue
              data-testid="sv-icon-hidden"
              multiple
              :icon-show="false"
              :value="[
                { label: 'Hidden Icon', value: 'hi-1', index: 'hi-1', type: 'item', icon: 'palette' }
              ]"
            />
          </DemoBox>
          <DemoBox>
            <D1SelectValue
              data-testid="sv-no-index"
              multiple
              :value="[
                { label: 'No Index A', value: 'a', type: 'item' },
                { label: 'No Index B', value: 'b', type: 'item' }
              ]"
            />
          </DemoBox>
          <DemoBox>
            <D1SelectValue
              data-testid="sv-multiple-disabled"
              multiple
              disabled
              :value="[
                { label: 'Disabled 1', value: '1', index: '1', type: 'item' },
                { label: 'Disabled 2', value: '2', index: '2', type: 'item' }
              ]"
            />
          </DemoBox>
        </DemoFlex>
      </D1Group>

      <D1Group label="Boundary, Unicode, RTL, XSS & Lifecycle">
        <DemoFlex>
          <DemoBox class="demo-select-value-page__narrow-single">
            <D1SelectValue
              data-testid="sv-long-unicode"
              :value="[{ label: 'Extremely long selected label in Tiếng Việt and Кириллица 🚀', value: 'long', index: 'long', type: 'item' }]"
            />
          </DemoBox>
          <DemoBox class="demo-select-value-page__narrow-single">
            <D1SelectValue
              data-testid="sv-unbroken"
              :value="[{ label: 'SupercalifragilisticexpialidociousABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890', value: 'unbroken', index: 'unbroken', type: 'item' }]"
            />
          </DemoBox>
          <DemoBox class="demo-select-value-page__narrow-multi">
            <D1SelectValue
              data-testid="sv-wrap-multi"
              multiple
              :value="[
                { label: 'One', value: '1', index: '1', type: 'item' },
                { label: 'Two', value: '2', index: '2', type: 'item' },
                { label: 'Cafe\u0301', value: '3', index: '3', type: 'item' },
                { label: 'Four 🚀', value: '4', index: '4', type: 'item' }
              ]"
            />
          </DemoBox>
          <DemoBox class="demo-select-value-page__narrow-multi" dir="rtl">
            <D1SelectValue
              data-testid="sv-rtl-local"
              multiple
              :value="[
                { label: 'خيار أول', value: 'ar-1', index: 'ar-1', type: 'item' },
                { label: 'خيار ثانٍ', value: 'ar-2', index: 'ar-2', type: 'item' }
              ]"
            />
          </DemoBox>
          <DemoBox>
            <D1SelectValue
              data-testid="sv-xss"
              :value="[{ label: xssLabel, value: 'xss', index: 'xss', type: 'item' }]"
            />
          </DemoBox>
        </DemoFlex>
        <DemoFlex>
          <D1Button label="Toggle Mount (v-if)" outline @click="isLifecycleMounted = !isLifecycleMounted"/>
        </DemoFlex>
        <D1SelectValue
          v-if="isLifecycleMounted"
          data-testid="sv-lifecycle"
          placeholder="Lifecycle controlled placeholder"
        />
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
.demo-select-value-page {
  &__narrow-single {
    width: 220px;
    max-width: 100%;
  }

  &__narrow-multi {
    width: 240px;
    max-width: 100%;
  }
}
</style>
