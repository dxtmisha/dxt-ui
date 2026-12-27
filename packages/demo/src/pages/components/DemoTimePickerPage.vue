<script setup lang="ts">
import { ref } from 'vue'
import type { TimePickerExpose } from '@dxtmisha/constructor/TimePicker'
import { useDemoEvent } from '../../composables/useDemoEvent'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

const { onEvent } = useDemoEvent()
const pickerRef = ref<TimePickerExpose>()
const value = ref<string | undefined>('10:15')
const boundedValue = ref<string | undefined>('23:00')
const secondsValue = ref<string | undefined>('18:30:45')
const emptyValue = ref<string | undefined>()
const locale = ref('en-US')
const palette = ref<'emerald' | 'rose' | undefined>()
const autoConfirm = ref(false)
const allowInput = ref(true)
const isHorizontal = ref(false)
const isDisabled = ref(false)
const isReadonly = ref(false)
const isRtl = ref(false)
const eventLog = ref<string[]>([])

const locales = ['en-US', 'ru-RU', 'vi-VN', 'ar-SA'] as const

const record = (name: string, payload?: unknown): void => {
  eventLog.value = [`${name}: ${JSON.stringify(payload)}`, ...eventLog.value].slice(0, 20)
  onEvent(name, payload)
}
</script>

<template>
  <D1Page label="TimePicker">
    <D1Section label="Controls">
      <DemoFlex>
        <D1Button label="autoConfirm" :secondary="!autoConfirm" @click="autoConfirm = !autoConfirm"/>
        <D1Button label="allowInput" :secondary="!allowInput" @click="allowInput = !allowInput"/>
        <D1Button label="Horizontal" :secondary="!isHorizontal" @click="isHorizontal = !isHorizontal"/>
        <D1Button label="Disabled" :secondary="!isDisabled" @click="isDisabled = !isDisabled"/>
        <D1Button label="Readonly" :secondary="!isReadonly" @click="isReadonly = !isReadonly"/>
        <D1Button label="RTL" :secondary="!isRtl" @click="isRtl = !isRtl"/>
        <D1Button label="Emerald" :secondary="palette !== 'emerald'" @click="palette = palette === 'emerald' ? undefined : 'emerald'"/>
        <D1Button label="Rose" :secondary="palette !== 'rose'" @click="palette = palette === 'rose' ? undefined : 'rose'"/>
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
        <D1Button label="setValue(22:45)" outline @click="pickerRef?.setValue('22:45')"/>
        <D1Button label="setView(minute)" outline @click="pickerRef?.setView('minute')"/>
        <D1Button label="toggleMode()" outline @click="pickerRef?.toggleMode()"/>
        <D1Button label="confirm()" outline @click="pickerRef?.confirm()"/>
        <D1Button label="cancel()" outline @click="pickerRef?.cancel()"/>
        <D1Button label="clear()" outline @click="pickerRef?.clear()"/>
      </DemoFlex>
    </D1Section>

    <D1Section label="1. Draft and confirm">
      <DemoBox :dir="isRtl ? 'rtl' : 'ltr'">
        <D1TimePicker
          ref="pickerRef"
          v-model="value"
          :locale="locale"
          :palette="palette"
          :auto-confirm="autoConfirm"
          :allow-input="allowInput"
          :orientation="isHorizontal ? 'horizontal' : 'vertical'"
          :disabled="isDisabled"
          :readonly="isReadonly"
          @input="(_event, time) => record('input', time)"
          @change="(_event, time) => record('change', time)"
          @confirm="time => record('confirm', time)"
          @cancel="record('cancel')"
          @mode-change="mode => record('modeChange', mode)"
          @view-change="view => record('viewChange', view)"
        />
      </DemoBox>
      <DemoValue label="v-model" :value="JSON.stringify(value)"/>
    </D1Section>

    <D1Section label="2. Range passing midnight, 24 hours, step 15">
      <DemoBox>
        <D1TimePicker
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

    <D1Section label="3. Seconds, keyboard input first">
      <DemoBox>
        <D1TimePicker v-model="secondsValue" locale="en-US" show-seconds input-mode/>
      </DemoBox>
      <DemoValue label="v-model" :value="JSON.stringify(secondsValue)"/>
    </D1Section>

    <D1Section label="4. Empty value and custom footer">
      <DemoBox>
        <D1TimePicker v-model="emptyValue" locale="ru-RU">
          <template #footer="{ confirm, cancel, isValid }">
            <D1Button label="Discard" size="sm" text @click="cancel()"/>
            <D1Button label="Apply" size="sm" primary :disabled="!isValid" @click="confirm()"/>
          </template>
        </D1TimePicker>
      </DemoBox>
      <DemoValue label="v-model" :value="JSON.stringify(emptyValue)"/>
    </D1Section>

    <D1Section label="Event Log">
      <DemoBox>
        <div v-for="(entry, index) in eventLog" :key="index">{{ entry }}</div>
      </DemoBox>
    </D1Section>
  </D1Page>
</template>

<style lang="scss" scoped>
:deep(.d1-timePicker--orientation--vertical) {
  max-width: 360px;
}
</style>
