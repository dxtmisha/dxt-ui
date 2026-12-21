<script setup lang="ts">
import { ref } from 'vue'
import type { SliderFieldExpose } from '@dxtmisha/constructor/SliderField'
import type { SliderMarkItem, SliderValueType } from '@dxtmisha/constructor/Slider'
import { useDemoEvent } from '../../composables/useDemoEvent'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoLinkBlack from '../../components/DemoLinkBlack.vue'
import DemoValue from '../../components/DemoValue.vue'

const { eventName, onEvent } = useDemoEvent()

const basicValue = ref<number>(40)
const rangeValue = ref<[number, number]>([20, 80])
const inputValue = ref<number>(55)
const hiddenValueBadge = ref<number>(65)
const decimalValue = ref<number>(2.5)
const marksValue = ref<number>(50)
const verticalValue = ref<number>(60)
const slotSingleValue = ref<number>(35)
const slotRangeValue = ref<[number, number]>([25, 75])
const exposeValue = ref<number>(0)
const exposeSnapshot = ref<string>('Not read yet')
const eventValue = ref<SliderValueType>(30)
const eventDetail = ref<string>('No event yet')
const eventHistory = ref<string[]>([])
const formVolume = ref<number>(45)
const formBudget = ref<[number, number]>([20, 70])
const formSubmitted = ref<string>('Not submitted')
const boundaryValue = ref<number>(30)
const rtlValue = ref<number>(40)
const isSkeletonActive = ref<boolean>(true)
const isMountedDemo = ref<boolean>(true)

const sliderFieldRef = ref<SliderFieldExpose | null>(null)
const formRef = ref<HTMLFormElement | null>(null)

const labeledMarks: SliderMarkItem[] = [
  { mark: 0, value: 0, label: '0%' },
  { mark: 25, value: 25, label: '25%' },
  { mark: 50, value: 50, label: '50%' },
  { mark: 75, value: 75, label: '75%' },
  { mark: 100, value: 100, label: '100%' }
]

const trackFieldEvent = (name: string, payload: unknown): void => {
  onEvent(name, payload)
  eventDetail.value = `${name}: ${JSON.stringify(payload)}`
  if (!eventHistory.value.includes(name)) {
    eventHistory.value = [...eventHistory.value, name]
  }
}

const onEventModelUpdate = (value: SliderValueType): void => {
  eventValue.value = value
  trackFieldEvent('update:model-value', value)
}

const readExposeState = (): void => {
  if (!sliderFieldRef.value) {
    exposeSnapshot.value = 'Not mounted'
    return
  }

  exposeSnapshot.value = JSON.stringify({
    value: sliderFieldRef.value.getValue(),
    isChanged: sliderFieldRef.value.isChanged(),
    isValid: sliderFieldRef.value.checkValidity(),
    validationMessage: sliderFieldRef.value.getValidationMessage()
  })
}

const setExposeValue = (value: number): void => {
  sliderFieldRef.value?.setValue(value)
  readExposeState()
}

const clearExposeValue = (): void => {
  sliderFieldRef.value?.clear()
  readExposeState()
}

const onFormSubmit = (): void => {
  if (!formRef.value) {
    return
  }

  const data = new FormData(formRef.value)
  formSubmitted.value = JSON.stringify({
    volume: data.get('volume'),
    budget: data.getAll('budget')
  })
}

const onFormReset = (): void => {
  formVolume.value = 45
  formBudget.value = [20, 70]
  formSubmitted.value = 'Reset'
}
</script>

<template>
  <DemoLinkBlack/>
  <D1Page label="SliderField">
    <D1Section description="Complete form slider input control combining field labels, validation messages, embedded Slider, optional numeric input textboxes with commit clamping, and static value badges">
      <D1Group label="Basic Single Value & v-model">
        <DemoFlex align="center">
          <D1Button label="Set 0" @click="basicValue = 0"/>
          <D1Button label="Set 50" @click="basicValue = 50"/>
          <D1Button label="Set 100" @click="basicValue = 100"/>
        </DemoFlex>
        <D1SliderField
          v-model="basicValue"
          label="Volume"
          helper-message="Adjust playback volume"
          :min="0"
          :max="100"
          :input-attrs="{ id: 'demo-hidden-slider-input', 'data-testid': 'hidden-slider-input' }"
        />
        <DemoValue label="Basic Value" :value="basicValue"/>
        <D1SliderField
          v-model="hiddenValueBadge"
          label="Without Value Badge (showValue=false)"
          :show-value="false"
          show-thumb-label
          :min="0"
          :max="100"
        />
        <D1SliderField
          v-model="decimalValue"
          label="Decimal Step (0.5)"
          show-value-in-label
          :min="0"
          :max="5"
          :step="0.5"
        />
      </D1Group>

      <D1Group label="Multiple Range, Numeric Inputs (showInput) & Value Display">
        <D1SliderField
          v-model="rangeValue"
          label="Price Range"
          multiple
          show-input
          show-value-in-label
          label-separator=" — "
          label-leading="Min"
          label-trailing="Max"
          text-min="Minimum price"
          text-max="Maximum price"
          :min="0"
          :max="100"
          :minimum-distance="10"
        />
        <DemoValue label="Range Value" :value="rangeValue"/>
        <D1SliderField
          v-model="inputValue"
          label="Brightness"
          show-input
          show-value
          icon="light_mode"
          icon-trailing="brightness_high"
          :min="0"
          :max="100"
          :input-attrs="{ id: 'demo-brightness-input', 'data-testid': 'brightness-input' }"
        />
        <DemoValue label="Input Value" :value="inputValue"/>
      </D1Group>

      <D1Group label="Marks, Magnet & Vertical Orientation">
        <D1SliderField
          v-model="marksValue"
          label="Quality Level"
          :marks="labeledMarks"
          magnet
          :step="5"
        />
        <DemoBox size="md" center class="demo-slider-field-page__vertical">
          <D1SliderField
            v-model="verticalValue"
            label="Vertical Gain"
            vertical
            :min="0"
            :max="100"
          />
        </DemoBox>
      </D1Group>

      <D1Group label="States (Disabled, Readonly, Required, Warning, Validation & Skeleton)">
        <D1SliderField :value="45" label="Disabled SliderField" show-input disabled/>
        <D1SliderField :value="60" label="Readonly SliderField" show-input readonly/>
        <D1SliderField :value="85" label="Required Field" required helper-message="Required setting"/>
        <D1SliderField :value="90" label="Warning State" warning-message="High volume may affect audio clarity"/>
        <D1SliderField :value="20" label="Validation Error" validation-message="Value must be at least 30"/>
        <DemoFlex align="center">
          <D1Button label="Toggle Skeleton" @click="isSkeletonActive = !isSkeletonActive"/>
          <DemoValue label="Skeleton Active" :value="isSkeletonActive"/>
        </DemoFlex>
        <D1Skeleton :active="isSkeletonActive">
          <D1SliderField label="Loading Field" :value="50" show-input is-skeleton/>
        </D1Skeleton>
      </D1Group>

      <D1Group label="Slots (#label, #leading, #trailing, #minLabel, #maxLabel, #mark)">
        <D1SliderField v-model="slotSingleValue" :min="0" :max="100" :marks="labeledMarks">
          <template #label>
            <strong data-testid="standalone-label-slot">Custom Label Slot</strong>
          </template>
          <template #leading>
            <span>0%</span>
          </template>
          <template #trailing>
            <span>100%</span>
          </template>
          <template #maxLabel="{ value }">
            <span>{{ value }}%</span>
          </template>
          <template #mark="{ item }">
            <span>{{ item.mark }}pt</span>
          </template>
        </D1SliderField>
        <DemoValue label="Slot Single Value" :value="slotSingleValue"/>
        <D1SliderField v-model="slotRangeValue" label="Range Scoped Slots" multiple show-thumb-label :min="0" :max="100">
          <template #minLabel="{ value }">
            <span>From {{ value }}</span>
          </template>
          <template #maxLabel="{ value }">
            <span>To {{ value }}</span>
          </template>
        </D1SliderField>
        <DemoValue label="Slot Range Value" :value="slotRangeValue"/>
      </D1Group>

      <D1Group label="Events & Programmatic Expose (getValue, setValue, clear, isChanged, checkValidity)">
        <DemoFlex align="center">
          <D1Button label="Set 0 (expose)" @click="setExposeValue(0)"/>
          <D1Button label="Set 35 (expose)" @click="setExposeValue(35)"/>
          <D1Button label="Clear (expose)" @click="clearExposeValue"/>
          <D1Button label="Read Expose" @click="readExposeState"/>
        </DemoFlex>
        <D1SliderField
          ref="sliderFieldRef"
          v-model="exposeValue"
          name="gain"
          label="Controlled Gain"
          show-input
          :min="-50"
          :max="50"
        />
        <DemoValue label="Expose Value" :value="exposeValue"/>
        <DemoValue label="Expose Snapshot" :value="exposeSnapshot"/>

        <D1SliderField
          :model-value="eventValue"
          label="Event Tracker"
          show-input
          :min="0"
          :max="100"
          @update:model-value="onEventModelUpdate"
          @input="(_event, item) => trackFieldEvent('input', item.value)"
          @input-lite="(item) => trackFieldEvent('input-lite', item.value)"
          @change="(_event, item) => trackFieldEvent('change', item.value)"
          @change-lite="(item) => trackFieldEvent('change-lite', item.value)"
          @focus="() => trackFieldEvent('focus', 'focused')"
          @blur="() => trackFieldEvent('blur', 'blurred')"
        />
        <DemoValue label="Event Value" :value="eventValue"/>
        <DemoValue label="Last Event" :value="eventName"/>
        <DemoValue label="Event Detail" :value="eventDetail"/>
        <DemoValue label="Event History" :value="eventHistory.join(', ')"/>
      </D1Group>

      <D1Group label="Form Integration">
        <form ref="formRef" @submit.prevent="onFormSubmit">
          <D1SliderField
            v-model="formVolume"
            name="volume"
            label="Form Volume"
            show-input
            :min="0"
            :max="100"
          />
          <D1SliderField
            v-model="formBudget"
            name="budget"
            label="Form Budget Range"
            multiple
            :min="0"
            :max="100"
          />
          <DemoFlex align="center">
            <D1Button label="Submit Form" type="submit"/>
            <D1Button label="Reset Form" secondary @click="onFormReset"/>
          </DemoFlex>
        </form>
        <DemoValue label="FormData Snapshot" :value="formSubmitted"/>
      </D1Group>

      <D1Group label="Boundary, RTL, XSS, Narrow Container & Lifecycle">
        <DemoFlex align="center">
          <D1Button label="Toggle Mount" @click="isMountedDemo = !isMountedDemo"/>
          <DemoValue label="Mounted" :value="isMountedDemo"/>
        </DemoFlex>
        <DemoBox size="sm" class="demo-slider-field-page__narrow">
          <D1SliderField
            v-if="isMountedDemo"
            v-model="boundaryValue"
            :label="0"
            helper-message="Привет · Học tiếng Việt · 🚀"
            :min="0"
            :max="100"
          />
        </DemoBox>
        <div dir="rtl" data-testid="rtl-slider-field">
          <D1SliderField
            v-model="rtlValue"
            label="RTL SliderField"
            show-input
            show-value-in-label
            :min="0"
            :max="100"
          />
        </div>
        <D1SliderField
          :value="25"
          label="<img src=x onerror=alert(1)>"
          helper-message="Safe escaped label check"
          :min="0"
          :max="100"
        />
      </D1Group>
    </D1Section>
  </D1Page>
</template>

<style lang="scss">
.demo-slider-field-page {
  &__vertical {
    height: 260px;
    width: 180px;
  }

  &__narrow {
    max-width: 260px;
  }
}
</style>
