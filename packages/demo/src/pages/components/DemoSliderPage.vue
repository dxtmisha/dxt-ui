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
const magnetValue = ref<number>(50)
const modelByValue = ref<number>(25)
const stringValue = ref('35')
const stringRange = ref<[string, string]>(['20', '70'])
const numericSnapshot = ref('Not read yet')
const stringSlider = ref<SliderExpose>()
const stringRangeSlider = ref<SliderExpose>()
const rangeValue = ref<[number, number]>([20, 75])
const decimalValue = ref<number>(0.3)
const unevenValue = ref<number>(30)
const shortMarksValue = ref<number>(0)
const shortMarks = [0, 33]
const rangeMarksValue = ref<[number, number]>([0, 100])
const rangeMarks = [0, 50, 100]
const fractionMarksValue = ref<number>(0)
const fractionMarks = [0, 0.25, 0.5, 0.75, 1]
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

const onFormSubmit = (event: Event): void => {
  const data = new FormData(event.target as HTMLFormElement)

  formSubmitted.value = `Submitted ${new URLSearchParams(data as unknown as Record<string, string>).toString()}`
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
        <D1Slider v-model="basicValue" :min="0" :max="100" :step="1" aria-label="Basic"/>
        <DemoValue label="Basic Value (v-model)" :value="basicValue"/>
        <D1Slider v-model:value="modelByValue" min="0" max="100" step="5" aria-label="String bounds"/>
        <DemoValue label="v-model:value (string bounds)" :value="modelByValue"/>
      </D1Group>

      <D1Group label="Numeric strings">
        <D1Slider ref="stringSlider" :model-value="stringValue" min="0" max="100" step="5" aria-label="String value"/>
        <D1Slider ref="stringRangeSlider" :value="stringRange" multiple min="0" max="100" step="5" minimum-distance="15" aria-label="String range"/>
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
        <D1Slider v-model="rangeValue" multiple :min="0" :max="100" :step="5" :minimum-distance="10" aria-label="Price"/>
        <DemoValue label="Range Value" :value="rangeValue"/>
      </D1Group>

      <D1Group label="Marks, Magnet Snapping, Record Format, Custom Keys & Decimal Step">
        <D1Slider v-model="marksValue" :marks="labeledMarks" magnet :step="5" aria-label="Magnet marks"/>
        <DemoValue label="Magnet Marks Value" :value="marksValue"/>
        <D1Slider v-model="recordMarksValue" :marks="recordMarks" magnet :step="50" aria-label="Level"/>
        <DemoValue label="Object Record Marks" :value="recordMarksValue"/>
        <D1Slider :value="50" :marks="numericMarks" :show-thumb-label="false" aria-label="Numeric marks"/>
        <D1Slider v-model="magnetValue" :step="5" magnet aria-label="Magnet without marks"/>
        <DemoValue label="Magnet without marks" :value="magnetValue"/>
        <D1Slider
          v-model="customKeyValue"
          :min="0"
          :max="300"
          :step="100"
          :marks="customKeyMarks"
          key-value="code"
          key-label="title"
          magnet
          aria-label="Custom keys"
        />
        <DemoValue label="Custom Key Marks" :value="customKeyValue"/>
        <D1Slider v-model="decimalValue" :min="0" :max="1" :step="0.1" aria-label="Decimal"/>
        <DemoValue label="Decimal Step (0.1)" :value="decimalValue"/>
        <D1Slider v-model="unevenValue" :min="0" :max="100" :step="30" aria-label="Uneven step"/>
        <DemoValue label="Step 30 up to 100" :value="unevenValue"/>
        <D1Slider v-model="shortMarksValue" :marks="shortMarks" magnet aria-label="Short marks"/>
        <DemoValue label="Magnet marks below max" :value="shortMarksValue"/>
        <D1Slider v-model="rangeMarksValue" :marks="rangeMarks" multiple magnet aria-label="Range marks"/>
        <DemoValue label="Magnet range on marks" :value="rangeMarksValue"/>
        <D1Slider v-model="fractionMarksValue" :max="1" :marks="fractionMarks" magnet aria-label="Fraction marks"/>
        <DemoValue label="Magnet on fraction marks" :value="fractionMarksValue"/>
      </D1Group>

      <D1Group label="Orientation (Vertical Single & Vertical Range)">
        <DemoFlex>
          <DemoBox size="md" center class="demo-slider-page__vertical-box">
            <D1Slider v-model="verticalValue" vertical :min="0" :max="100" aria-label="Vertical"/>
          </DemoBox>
          <DemoBox size="md" center class="demo-slider-page__vertical-box">
            <D1Slider v-model="verticalRangeValue" vertical multiple :min="0" :max="100" :minimum-distance="10" aria-label="Vertical range"/>
          </DemoBox>
          <DemoBox size="md" center class="demo-slider-page__vertical-box">
            <D1Slider :value="50" vertical :marks="labeledMarks" aria-label="Vertical marks"/>
          </DemoBox>
        </DemoFlex>
        <DemoValue label="Vertical Single" :value="verticalValue"/>
        <DemoValue label="Vertical Range" :value="verticalRangeValue"/>
      </D1Group>

      <D1Group label="States (Selected, Disabled, Readonly, Hidden Thumb Label, Skeleton)">
        <D1Slider :value="65" selected aria-label="Selected"/>
        <D1Slider :value="40" disabled aria-label="Disabled"/>
        <D1Slider :value="[30, 70]" multiple disabled aria-label="Disabled range"/>
        <D1Slider :value="60" readonly aria-label="Readonly"/>
        <D1Slider :value="50" :show-thumb-label="false" aria-label="Hidden label"/>
        <DemoFlex align="center">
          <D1Button label="Toggle Skeleton" @click="isSkeletonActive = !isSkeletonActive"/>
          <DemoValue label="Skeleton Active" :value="isSkeletonActive"/>
        </DemoFlex>
        <D1Skeleton :active="isSkeletonActive">
          <div class="demo-slider-page__stack">
            <D1Slider :value="45" is-skeleton aria-label="Skeleton"/>
            <D1Slider :value="[25, 75]" multiple is-skeleton aria-label="Skeleton range"/>
          </div>
        </D1Skeleton>
      </D1Group>

      <D1Group label="Palettes">
        <div class="demo-slider-page__palettes">
          <div v-for="palette in palettes" :key="palette" class="demo-slider-page__palette-item">
            <span>{{ palette }}</span>
            <D1Slider :value="60" :palette="palette" :aria-label="palette"/>
          </div>
        </div>
      </D1Group>

      <D1Group label="Slots (#minLabel, #maxLabel, #mark)">
        <DemoBox>
          <D1Slider v-model="slotValue" multiple :marks="labeledMarks" show-thumb-label aria-label="Slots">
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
          aria-label="Exposed"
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
          aria-label="Exposed range"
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
            aria-label="Temperature"
          />
          <D1Slider :value="10" name="locked" disabled aria-label="Locked, not submitted"/>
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
          <D1Slider v-if="isMountedDemo" v-model="eventValue" :min="0" :max="100" :marks="labeledMarks" aria-label="Lifecycle"/>
        </DemoBox>
        <DemoValue label="Lifecycle Slider Value" :value="eventValue"/>
        <D1Slider :value="0" :min="0" :max="100" :marks="[]" aria-label="Empty marks"/>
        <D1Slider :value="50" :min="50" :max="50" aria-label="Equal bounds"/>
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
