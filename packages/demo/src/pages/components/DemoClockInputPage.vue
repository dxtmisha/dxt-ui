<script setup lang="ts">
import { ref } from 'vue'
import { ClockPeriodType } from '@dxtmisha/constructor/ClockPeriod'
import type { ClockInputExpose } from '@dxtmisha/constructor/ClockInput'
import { useDemoEvent } from '../../composables/useDemoEvent'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const { onEvent } = useDemoEvent()
const inputRef = ref<ClockInputExpose>()
const value = ref<string | undefined>('10:15')
const secondsValue = ref<string | undefined>('18:30:45')
const emptyValue = ref<string | undefined>()
const boundedValue = ref<string | undefined>('23:00')
const unitsValue = ref({ minute: 5 })
const locale = ref('en-US')
const palette = ref<'emerald' | 'rose' | undefined>()
const size = ref<'sm' | 'md' | 'lg'>('lg')
const period = ref<ClockPeriodType>(ClockPeriodType.am)
const isButton = ref(false)
const is24 = ref(true)
const isDisabled = ref(false)
const isReadonly = ref(false)
const isRtl = ref(false)
const exposed = ref('')
const eventLog = ref<string[]>([])

const locales = ['en-US', 'ru-RU', 'vi-VN', 'ar-SA'] as const
const sizes = ['sm', 'md', 'lg'] as const

const record = (name: string, payload?: unknown): void => {
  eventLog.value = [`${name}: ${JSON.stringify(payload)}`, ...eventLog.value].slice(0, 20)
  onEvent(name, payload)
}

const read = (): void => {
  exposed.value = JSON.stringify({
    value: inputRef.value?.getValue(),
    parts: inputRef.value?.getParts(),
    isValid: inputRef.value?.isValid()
  })
}
</script>

<template>
  <D1Page label="ClockInput">
    <D1Section label="Controls">
      <DemoFlex>
        <D1Button label="Button mode" :secondary="!isButton" @click="isButton = !isButton"/>
        <D1Button label="24 hours" :secondary="!is24" @click="is24 = !is24"/>
        <D1Button label="Disabled" :secondary="!isDisabled" @click="isDisabled = !isDisabled"/>
        <D1Button label="Readonly" :secondary="!isReadonly" @click="isReadonly = !isReadonly"/>
        <D1Button label="RTL" :secondary="!isRtl" @click="isRtl = !isRtl"/>
        <D1Button label="Emerald" :secondary="palette !== 'emerald'" @click="palette = palette === 'emerald' ? undefined : 'emerald'"/>
        <D1Button label="Rose" :secondary="palette !== 'rose'" @click="palette = palette === 'rose' ? undefined : 'rose'"/>
      </DemoFlex>
      <DemoFlex>
        <D1Button
          v-for="item in sizes"
          :key="item"
          :label="`size ${item}`"
          size="sm"
          :secondary="size !== item"
          @click="size = item"
        />
      </DemoFlex>
      <DemoFlex>
        <D1Button
          v-for="item in locales"
          :key="item"
          :label="item"
          size="sm"
          :secondary="locale !== item"
          @click="locale = item"
        />
      </DemoFlex>
      <DemoFlex>
        <D1Button label="value = 22:45" outline @click="value = '22:45'"/>
        <D1Button label="clear value" outline @click="value = undefined"/>
        <D1Button label="focus(minute)" outline @click="inputRef?.focus('minute')"/>
        <D1Button label="reset()" outline @click="inputRef?.reset()"/>
        <D1Button label="getValue()" outline @click="read()"/>
      </DemoFlex>
    </D1Section>

    <D1Section label="1. v-model, events and methods">
      <DemoBox :dir="isRtl ? 'rtl' : 'ltr'">
        <D1ClockInput
          ref="inputRef"
          v-model="value"
          :locale="locale"
          :hour-format="is24 ? '24' : '12'"
          :palette="palette"
          :size="size"
          :mode="isButton ? 'button' : 'input'"
          :disabled="isDisabled"
          :readonly="isReadonly"
          @input="(_event, time) => record('input', time)"
          @update:view="view => record('update:view', view)"
          @validity="isValid => record('validity', isValid)"
          @enter="record('enter')"
        />
      </DemoBox>
      <DemoValue label="v-model" :value="JSON.stringify(value)"/>
      <DemoValue label="exposed" :value="exposed"/>
    </D1Section>

    <D1Section label="2. Seconds">
      <DemoBox>
        <D1ClockInput v-model="secondsValue" locale="en-US" hour-format="24" show-seconds/>
      </DemoBox>
      <DemoValue label="v-model" :value="JSON.stringify(secondsValue)"/>
    </D1Section>

    <D1Section label="3. 12 hours: built-in AM/PM switch, or an own one with show-period false">
      <DemoBox>
        <D1ClockInput v-model="emptyValue" hour-format="12"/>
      </DemoBox>
      <DemoFlex>
        <D1ClockPeriod v-model="period" orientation="horizontal"/>
      </DemoFlex>
      <DemoBox>
        <D1ClockInput v-model="emptyValue" hour-format="12" :period="period" :show-period="false"/>
      </DemoBox>
      <DemoValue label="v-model" :value="JSON.stringify(emptyValue)"/>
    </D1Section>

    <D1Section label="4. Range passing midnight, step 15">
      <DemoBox>
        <D1ClockInput
          v-model="boundedValue"
          label="Night shift (22:00 – 06:00)"
          hour-format="24"
          min="22:00"
          max="06:00"
          minute-step="15"
        />
      </DemoBox>
      <DemoValue label="v-model" :value="JSON.stringify(boundedValue)"/>
    </D1Section>

    <D1Section label="5. Separate units and own captions">
      <DemoBox>
        <D1ClockInput :value="unitsValue" hour-format="24" text-hour="Giờ" text-minute="Phút"/>
      </DemoBox>
      <DemoValue label="value" :value="JSON.stringify(unitsValue)"/>
    </D1Section>

    <D1Section label="6. Sizes: the default lg is as high as the AM/PM selector">
      <DemoBox v-for="item in sizes" :key="item">
        <D1ClockInput value="10:15:30" :size="item" hour-format="12" show-seconds :mode="isButton ? 'button' : 'input'"/>
      </DemoBox>
    </D1Section>

    <D1Section label="Event Log">
      <DemoBox>
        <div v-for="(entry, index) in eventLog" :key="index">{{ entry }}</div>
      </DemoBox>
    </D1Section>
  </D1Page>
</template>
