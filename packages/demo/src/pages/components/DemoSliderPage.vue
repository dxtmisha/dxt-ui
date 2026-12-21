<script setup lang="ts">
import { ref } from 'vue'
import type {
  SliderEventDetail,
  SliderExpose,
  SliderMarkItem,
  SliderValueProp
} from '@dxtmisha/constructor/Slider'
import { useDemoEvent } from '../../composables/useDemoEvent'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoLinkBlack from '../../components/DemoLinkBlack.vue'
import DemoValue from '../../components/DemoValue.vue'

const { eventName, onEvent } = useDemoEvent()

const basicValue = ref<number>(40)
const modelByValue = ref<number>(25)
const stringValue = ref('35')
const stringRange = ref<[string, string]>(['20', '70'])
const numericSnapshot = ref('Not read yet')
const stringSlider = ref<SliderExpose>()
const stringRangeSlider = ref<SliderExpose>()
const rangeValue = ref<[number, number]>([20, 75])
const decimalValue = ref<number>(0.3)
const marksValue = ref<number>(50)
const recordMarksValue = ref<number>(50)
const customKeyValue = ref<number>(200)
const verticalValue = ref<number>(60)
const verticalRangeValue = ref<[number, number]>([25, 80])
const slotValue = ref<[number, number]>([30, 70])
const accessibleValue = ref<number>(50)
const eventValue = ref<number>(35)
const eventDetail = ref<string>('No event yet')
const exposeValue = ref<number>(50)
const exposeRangeValue = ref<[number, number]>([20, 80])
const exposeSnapshot = ref<string>('Not read yet')
const formValue = ref<number>(0)
const formSubmitted = ref<string>('Not submitted')
const isSkeletonActive = ref<boolean>(true)
const isMountedDemo = ref<boolean>(true)

const sliderRef = ref<SliderExpose | null>(null)
const sliderRangeRef = ref<SliderExpose | null>(null)

const palettes = [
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
] as const

const numericMarks = [0, 25, 50, 75, 100]

const labeledMarks: SliderMarkItem[] = [
  { mark: 0, value: 0, label: '0%' },
  { mark: 25, value: 25, label: '25%' },
  { mark: 50, value: 50, label: '50%' },
  { mark: 75, value: 75, label: '75%' },
  { mark: 100, value: 100, label: '100%' }
]

const recordMarks: Record<string, SliderMarkItem> = {
  low: { mark: 0, value: 'low', label: 'Low' },
  mid: { mark: 50, value: 'medium', label: 'Medium' },
  high: { mark: 100, value: 'high', label: 'High' }
}

const customKeyMarks = [
  { mark: 0, label: '0', code: 0, title: 'Low' },
  { mark: 100, label: '100', code: 100, title: 'Medium' },
  { mark: 200, label: '200', code: 200, title: 'High' },
  { mark: 300, label: '300', code: 300, title: 'Max' }
]

const trackSliderEvent = (name: string, payload: SliderEventDetail | SliderValueProp): void => {
  onEvent(name, payload)
  eventDetail.value = `${name}: ${JSON.stringify(payload)}`
}

const readNumericValues = (): void => {
  numericSnapshot.value = JSON.stringify({
    single: stringSlider.value?.getValue(),
    range: stringRangeSlider.value?.getValue()
  })
}

const callIncrease = (): void => {
  sliderRef.value?.increase()
  exposeSnapshot.value = JSON.stringify(sliderRef.value?.getValue())
}

const callDecrease = (): void => {
  sliderRef.value?.decrease()
  exposeSnapshot.value = JSON.stringify(sliderRef.value?.getValue())
}

const callSetValue = (value: number): void => {
  sliderRef.value?.setValue(value)
  exposeSnapshot.value = JSON.stringify(sliderRef.value?.getValue())
}

const callSetRangeValue = (value: [number, number]): void => {
  sliderRangeRef.value?.setValue(value)
  exposeSnapshot.value = JSON.stringify(sliderRangeRef.value?.getValue())
}

const callGetValue = (): void => {
  exposeSnapshot.value = JSON.stringify(sliderRef.value?.getValue())
}

const onFormSubmit = (): void => {
  formSubmitted.value = `Submitted temperature=${formValue.value}`
}
</script>

<template>
  <DemoLinkBlack/>
  <D1Page class="demo-slider-page" label="Slider">
    <D1Section description="Component for selecting a numeric value or range using a movable thumb control">
      <D1Group label="Basic Single Value, v-model & String Data Formats">
        <DemoFlex class="demo-slider-page__controls" align="center">
          <D1Button label="Set 0" @click="basicValue = 0"/>
          <D1Button label="Set 50" @click="basicValue = 50"/>
          <D1Button label="Set 100" @click="basicValue = 100"/>
        </DemoFlex>
        <D1Slider v-model="basicValue" :min="0" :max="100" :step="1"/>
        <DemoValue label="Basic Value (v-model)" :value="basicValue"/>
        <D1Slider v-model:value="modelByValue" min="0" max="100" step="5"/>
        <DemoValue label="v-model:value (string bounds)" :value="modelByValue"/>
      </D1Group>

      <D1Group label="Numeric strings">
        <D1Slider ref="stringSlider" :model-value="stringValue" min="0" max="100" step="5"/>
        <D1Slider ref="stringRangeSlider" :value="stringRange" multiple min="0" max="100" step="5" minimum-distance="15"/>
        <DemoFlex>
          <D1Button label="Set string values" @click="stringValue = '0'; stringRange = ['30', '50']"/>
          <D1Button label="Reset strings" @click="stringValue = '35'; stringRange = ['20', '70']"/>
          <D1Button label="Read numeric values" @click="readNumericValues"/>
        </DemoFlex>
        <DemoValue label="Numeric values" :value="numericSnapshot"/>
      </D1Group>

      <D1Group label="Multiple Range Mode & minimumDistance">
        <DemoFlex class="demo-slider-page__controls" align="center">
          <D1Button label="Set [10, 90]" @click="rangeValue = [10, 90]"/>
          <D1Button label="Set [40, 60]" @click="rangeValue = [40, 60]"/>
        </DemoFlex>
        <D1Slider v-model="rangeValue" multiple :min="0" :max="100" :step="5" :minimum-distance="10"/>
        <DemoValue label="Range Value" :value="rangeValue"/>
      </D1Group>

      <D1Group label="Marks, Magnet Snapping, Record Format, Custom Keys & Decimal Step">
        <D1Slider v-model="marksValue" :marks="labeledMarks" magnet :step="5"/>
        <DemoValue label="Magnet Marks Value" :value="marksValue"/>
        <D1Slider v-model="recordMarksValue" :marks="recordMarks" magnet :step="50"/>
        <DemoValue label="Object Record Marks" :value="recordMarksValue"/>
        <D1Slider :value="50" :marks="numericMarks" :show-thumb-label="false"/>
        <D1Slider
          v-model="customKeyValue"
          :min="0"
          :max="300"
          :step="100"
          :marks="customKeyMarks"
          key-value="code"
          key-label="title"
          magnet
        />
        <DemoValue label="Custom Key Marks" :value="customKeyValue"/>
        <D1Slider v-model="decimalValue" :min="0" :max="1" :step="0.1"/>
        <DemoValue label="Decimal Step (0.1)" :value="decimalValue"/>
      </D1Group>

      <D1Group label="Orientation (Vertical Single & Vertical Range)">
        <DemoFlex>
          <DemoBox size="md" center class="demo-slider-page__vertical-box">
            <D1Slider v-model="verticalValue" vertical :min="0" :max="100"/>
          </DemoBox>
          <DemoBox size="md" center class="demo-slider-page__vertical-box">
            <D1Slider v-model="verticalRangeValue" vertical multiple :min="0" :max="100" :minimum-distance="10"/>
          </DemoBox>
        </DemoFlex>
        <DemoValue label="Vertical Single" :value="verticalValue"/>
        <DemoValue label="Vertical Range" :value="verticalRangeValue"/>
      </D1Group>

      <D1Group label="States (Selected, Disabled, Readonly, Hidden Thumb Label, Skeleton)">
        <D1Slider :value="65" selected/>
        <D1Slider :value="40" disabled/>
        <D1Slider :value="60" readonly/>
        <D1Slider :value="50" :show-thumb-label="false"/>
        <DemoFlex align="center">
          <D1Button label="Toggle Skeleton" @click="isSkeletonActive = !isSkeletonActive"/>
          <DemoValue label="Skeleton Active" :value="isSkeletonActive"/>
        </DemoFlex>
        <D1Skeleton :active="isSkeletonActive">
          <div class="demo-slider-page__stack">
            <D1Slider :value="45" is-skeleton/>
            <D1Slider :value="[25, 75]" multiple is-skeleton/>
          </div>
        </D1Skeleton>
      </D1Group>

      <D1Group label="Palettes">
        <div class="demo-slider-page__palettes">
          <div v-for="palette in palettes" :key="palette" class="demo-slider-page__palette-item">
            <span>{{ palette }}</span>
            <D1Slider :value="60" :palette="palette"/>
          </div>
        </div>
      </D1Group>

      <D1Group label="Slots (#minLabel, #maxLabel, #mark)">
        <DemoBox>
          <D1Slider v-model="slotValue" multiple :marks="labeledMarks" show-thumb-label>
            <template #minLabel="{ value, item }">
              <span>Min: {{ value }} ({{ item.label }})</span>
            </template>
            <template #maxLabel="{ value, item }">
              <span>Max: {{ value }} ({{ item.label }})</span>
            </template>
            <template #mark="{ item }">
              <strong :class="{ 'demo-slider-page__mark-end': item.mark === 100 }">{{ item.label }}</strong>
            </template>
          </D1Slider>
        </DemoBox>
        <DemoValue label="Slots Value" :value="slotValue"/>
      </D1Group>

      <D1Group label="Accessibility (ARIA Slider Role, ValueText & Keyboard Navigation)">
        <p>Focus the thumb handle with Tab and adjust using ArrowLeft, ArrowRight, ArrowUp, ArrowDown, Home, End, PageUp, or PageDown.</p>
        <D1Slider
          v-model="accessibleValue"
          :min="0"
          :max="100"
          :step="25"
          :marks="labeledMarks"
          aria-label="Volume level percentage"
        />
        <DemoValue label="Accessible Slider Value" :value="accessibleValue"/>
      </D1Group>

      <D1Group label="Events & Programmatic Expose (getValue, setValue, increase, decrease)">
        <DemoFlex class="demo-slider-page__controls" align="center">
          <D1Button label="Decrease" @click="callDecrease"/>
          <D1Button label="Increase" @click="callIncrease"/>
          <D1Button label="Set 0" @click="callSetValue(0)"/>
          <D1Button label="Set 80" @click="callSetValue(80)"/>
          <D1Button label="Get Value" @click="callGetValue"/>
          <D1Button label="Set Range [15, 85]" outline @click="callSetRangeValue([15, 85])"/>
        </DemoFlex>
        <D1Slider
          ref="sliderRef"
          :model-value="exposeValue"
          :min="0"
          :max="100"
          :step="10"
          @input="(data) => trackSliderEvent('input', data)"
          @input-lite="(data) => trackSliderEvent('input-lite', data)"
          @change="(data) => trackSliderEvent('change', data)"
          @change-lite="(data) => trackSliderEvent('change-lite', data)"
          @update:value="(data) => trackSliderEvent('update:value', data)"
          @update:model-value="(data) => { exposeValue = Array.isArray(data) ? Number(data[0]) : Number(data); trackSliderEvent('update:modelValue', data) }"
        />
        <D1Slider
          ref="sliderRangeRef"
          v-model="exposeRangeValue"
          multiple
          :min="0"
          :max="100"
          :step="5"
        />
        <DemoValue label="Expose Value" :value="exposeValue"/>
        <DemoValue label="Expose Range Value" :value="exposeRangeValue"/>
        <DemoValue label="Expose Snapshot" :value="exposeSnapshot"/>
        <DemoValue label="Last Event" :value="eventName"/>
        <DemoValue label="Event Detail" :value="eventDetail"/>
      </D1Group>

      <D1Group label="Form Integration, Negative Range & Zero Boundary">
        <form class="demo-slider-page__stack" @submit.prevent="onFormSubmit">
          <D1Slider
            v-model="formValue"
            name="temperature"
            required
            :min="-50"
            :max="50"
            :step="5"
            :input-attrs="{ id: 'demo-slider-temp' }"
          />
          <DemoFlex align="center">
            <D1Button label="Submit Form" type="submit"/>
            <D1Button label="Reset to 0" @click="formValue = 0"/>
          </DemoFlex>
        </form>
        <DemoValue label="Form Value" :value="formValue"/>
        <DemoValue label="Form Status" :value="formSubmitted"/>
      </D1Group>

      <D1Group label="Boundary (Empty Marks, Equal Bounds, Narrow Container) & Lifecycle">
        <DemoFlex align="center">
          <D1Button label="Toggle Mount" @click="isMountedDemo = !isMountedDemo"/>
          <DemoValue label="Mounted" :value="isMountedDemo"/>
        </DemoFlex>
        <DemoBox size="sm" class="demo-slider-page__narrow">
          <D1Slider v-if="isMountedDemo" v-model="eventValue" :min="0" :max="100" :marks="labeledMarks"/>
        </DemoBox>
        <DemoValue label="Lifecycle Slider Value" :value="eventValue"/>
        <D1Slider :value="0" :min="0" :max="100" :marks="[]"/>
        <D1Slider :value="50" :min="50" :max="50"/>
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
@use '@dxtmisha/d1/ui-properties' as ui;

.demo-slider-page {
  &__controls {
    @include ui.marginBottom(ui.v('?ref.spacing.8'));
  }

  &__mark-end {
    position: absolute;
    @include ui.right(0);
  }

  &__stack {
    display: flex;
    flex-direction: column;
    gap: 20px;
  }

  &__vertical-box {
    height: 220px;
    width: 120px;
  }

  &__palettes {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
    gap: 16px;
  }

  &__palette-item {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  &__narrow {
    max-width: 240px;
  }
}
</style>
