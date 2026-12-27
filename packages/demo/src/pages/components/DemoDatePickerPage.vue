<script setup lang="ts">
import { ref } from 'vue'
import type { CalendarDateString, CalendarDayEvent, CalendarValue } from '@dxtmisha/constructor/Calendar'
import type { DatePickerExpose, DatePickerMode } from '@dxtmisha/constructor/DatePicker'
import { useDemoEvent } from '../../composables/useDemoEvent'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoLinkBlack from '../../components/DemoLinkBlack.vue'
import DemoValue from '../../components/DemoValue.vue'

interface EventLogEntry {
  index: number
  name: string
  payload: string
}

const { onEvent } = useDemoEvent()
const pickerRef = ref<DatePickerExpose>()
const committedValue = ref<CalendarValue>('2026-05-14')
const rangeValue = ref<CalendarValue>(['2026-05-10', '2026-05-16'])
const boundedInputValue = ref<CalendarValue>('2026-05-15')
const autoConfirmValue = ref<CalendarValue>('2026-05-14')
const slotValue = ref<CalendarValue>('2026-05-14')
const locale = ref<string>('en-GB')
const palette = ref<'blue' | 'emerald' | 'violet' | 'rose' | 'amber' | undefined>(undefined)
const isRange = ref(false)
const autoConfirm = ref(false)
const allowInput = ref(true)
const showHeader = ref(true)
const showActions = ref(true)
const isDisabled = ref(false)
const isReadonly = ref(false)
const isSkeleton = ref(false)
const isRtl = ref(false)
const isMounted = ref(true)
const lastMode = ref<DatePickerMode>('calendar')
const draftSnapshot = ref<string>('2026-05-14')
const eventLog = ref<EventLogEntry[]>([])

const locales = ['en-GB', 'en-US', 'ru-RU', 'vi-VN', 'ar-SA'] as const
const palettes = [
  { label: 'Default', value: undefined },
  { label: 'Blue', value: 'blue' as const },
  { label: 'Emerald', value: 'emerald' as const },
  { label: 'Violet', value: 'violet' as const },
  { label: 'Rose', value: 'rose' as const },
  { label: 'Amber', value: 'amber' as const }
]
const disabledDates: readonly CalendarDateString[] = ['2026-05-12', '2026-05-13', '2026-05-21']
const eventDates = new Set(['2026-05-05', '2026-05-14', '2026-05-20'])

const recordEvent = (name: string, payload: string): void => {
  eventLog.value = [
    { index: eventLog.value.length + 1, name, payload },
    ...eventLog.value.slice(0, 19)
  ]
  draftSnapshot.value = JSON.stringify(pickerRef.value?.getDraftValue())
  onEvent(`${name}: ${payload}`)
}

const onSelect = (_event: CalendarDayEvent, value: CalendarValue): void => {
  recordEvent('select', JSON.stringify(value))
}

const onInput = (_event: CalendarDayEvent, value: CalendarValue): void => {
  recordEvent('input', JSON.stringify(value))
}

const onChange = (_event: CalendarDayEvent, value: CalendarValue): void => {
  recordEvent('change', JSON.stringify(value))
}

const onConfirm = (value: CalendarValue): void => {
  recordEvent('confirm', JSON.stringify(value))
}

const onCancel = (): void => {
  recordEvent('cancel', 'reverted')
}

const onModeChange = (mode: DatePickerMode): void => {
  lastMode.value = mode
  recordEvent('modeChange', mode)
}

const clearLog = (): void => {
  eventLog.value = []
}
</script>

<template>
  <D1Page label="DatePicker">
    <DemoLinkBlack/>

    <D1Section label="Interactive Controls">
      <div class="demo-date-picker__controls">
        <DemoFlex>
          <D1Button label="Toggle Range" :secondary="!isRange" @click="isRange = !isRange"/>
          <D1Button label="autoConfirm" :secondary="!autoConfirm" @click="autoConfirm = !autoConfirm"/>
          <D1Button label="allowInput" :secondary="!allowInput" @click="allowInput = !allowInput"/>
          <D1Button label="showHeader" :secondary="!showHeader" @click="showHeader = !showHeader"/>
          <D1Button label="showActions" :secondary="!showActions" @click="showActions = !showActions"/>
          <D1Button label="Disabled" :secondary="!isDisabled" @click="isDisabled = !isDisabled"/>
          <D1Button label="Readonly" :secondary="!isReadonly" @click="isReadonly = !isReadonly"/>
          <D1Button label="Skeleton" :secondary="!isSkeleton" @click="isSkeleton = !isSkeleton"/>
          <D1Button label="RTL" :secondary="!isRtl" @click="isRtl = !isRtl"/>
          <D1Button label="Mounted" :secondary="!isMounted" @click="isMounted = !isMounted"/>
        </DemoFlex>
        <DemoFlex>
          <D1Button label="toggleMode()" outline @click="pickerRef?.toggleMode()"/>
          <D1Button label="setMode(input)" outline @click="pickerRef?.setMode('input')"/>
          <D1Button label="setMode(calendar)" outline @click="pickerRef?.setMode('calendar')"/>
          <D1Button label="setValue(22)" outline @click="pickerRef?.setValue('2026-05-22')"/>
          <D1Button label="confirm()" outline @click="pickerRef?.confirm()"/>
          <D1Button label="cancel()" outline @click="pickerRef?.cancel()"/>
          <D1Button label="clear()" outline @click="pickerRef?.clear()"/>
          <D1Button label="Clear Log" outline @click="clearLog"/>
        </DemoFlex>
        <DemoFlex>
          <D1Button
            v-for="loc in locales"
            :key="loc"
            :label="loc"
            size="sm"
            :secondary="locale !== loc"
            @click="locale = loc"
          />
          <D1Button
            v-for="item in palettes"
            :key="item.label"
            :label="item.label"
            size="sm"
            :secondary="palette !== item.value"
            @click="palette = item.value"
          />
        </DemoFlex>
      </div>
    </D1Section>

    <D1Section label="1. Interactive DatePicker (Draft & Confirm)">
      <DemoBox :dir="isRtl ? 'rtl' : 'ltr'">
        <div :class="isRange ? 'demo-date-picker__range' : 'demo-date-picker__single'">
          <template v-if="isMounted">
            <D1DatePicker
              v-if="!isRange"
              ref="pickerRef"
              v-model="committedValue"
              today="2026-05-14"
              :locale="locale"
              :palette="palette"
              :auto-confirm="autoConfirm"
              :allow-input="allowInput"
              :show-header="showHeader"
              :show-actions="showActions"
              :disabled="isDisabled"
              :readonly="isReadonly"
              :is-skeleton="isSkeleton"
              @select="onSelect"
              @input="onInput"
              @change="onChange"
              @confirm="onConfirm"
              @cancel="onCancel"
              @mode-change="onModeChange"
            />
            <D1DatePicker
              v-else
              ref="pickerRef"
              v-model="rangeValue"
              range
              today="2026-05-14"
              :locale="locale"
              :palette="palette"
              :auto-confirm="autoConfirm"
              :allow-input="allowInput"
              :show-header="showHeader"
              :show-actions="showActions"
              :disabled="isDisabled"
              :readonly="isReadonly"
              :is-skeleton="isSkeleton"
              @select="onSelect"
              @input="onInput"
              @change="onChange"
              @confirm="onConfirm"
              @cancel="onCancel"
              @mode-change="onModeChange"
            />
          </template>
        </div>
      </DemoBox>
      <DemoFlex>
        <DemoValue label="Committed (Single)" :value="JSON.stringify(committedValue)"/>
        <DemoValue label="Committed (Range)" :value="JSON.stringify(rangeValue)"/>
        <DemoValue label="Draft Snapshot" :value="draftSnapshot"/>
        <DemoValue label="Mode" :value="lastMode"/>
      </DemoFlex>
    </D1Section>

    <D1Section label="2. Manual Input Mode & Range Side-by-Side">
      <div class="demo-date-picker__grid-2">
        <DemoBox>
          <div class="demo-date-picker__caption">Manual Input Mode with Bounds (min 05 / max 25)</div>
          <div class="demo-date-picker__single">
            <D1DatePicker
              v-model="boundedInputValue"
              input-mode
              min="2026-05-05"
              max="2026-05-25"
              today="2026-05-14"
              locale="en-GB"
              @confirm="onConfirm"
              @cancel="onCancel"
            />
          </div>
          <DemoValue label="Bounded Value" :value="JSON.stringify(boundedInputValue)"/>
        </DemoBox>

        <DemoBox>
          <div class="demo-date-picker__caption">autoConfirm + showActions=false + disabledDates + palette="emerald"</div>
          <div class="demo-date-picker__single">
            <D1DatePicker
              v-model="autoConfirmValue"
              auto-confirm
              :show-actions="false"
              :disabled-dates="disabledDates"
              today="2026-05-14"
              palette="emerald"
              locale="ru-RU"
              @confirm="onConfirm"
            />
          </div>
          <DemoValue label="Auto-Confirmed" :value="JSON.stringify(autoConfirmValue)"/>
        </DemoBox>
      </div>
    </D1Section>

    <D1Section label="3. Custom Slots (#header, #footer, #dayExtra) & RTL (ar-SA)">
      <div class="demo-date-picker__grid-2">
        <DemoBox>
          <div class="demo-date-picker__caption">Custom #header, #footer (isValid) & #dayExtra dots (palette="rose")</div>
          <div class="demo-date-picker__single">
            <D1DatePicker
              v-model="slotValue"
              today="2026-05-14"
              palette="rose"
              locale="en-GB"
            >
              <template #header="{ title, single }">
                <div class="demo-date-picker__custom-header">
                  <strong>{{ title }}</strong>
                  <span>{{ single?.text ?? '—' }}</span>
                </div>
              </template>
              <template #dayExtra="{ item }">
                <span v-if="eventDates.has(item.value)" class="demo-date-picker__dot"/>
              </template>
              <template #footer="{ confirm, cancel, isValid }">
                <DemoFlex>
                  <D1Button label="Discard" size="sm" text @click="cancel()"/>
                  <D1Button label="Apply Date" size="sm" primary :disabled="!isValid" @click="confirm()"/>
                </DemoFlex>
              </template>
            </D1DatePicker>
          </div>
        </DemoBox>

        <DemoBox dir="rtl">
          <div class="demo-date-picker__caption">Arabic RTL (ar-SA) + custom label</div>
          <div class="demo-date-picker__single">
            <D1DatePicker
              value="2026-05-14"
              label="اختر التاريخ"
              today="2026-05-14"
              locale="ar-SA"
            />
          </div>
        </DemoBox>
      </div>
    </D1Section>

    <D1Section label="Event Log">
      <DemoBox>
        <div v-if="eventLog.length === 0" class="demo-date-picker__hint">No events yet. Pick a date, toggle mode, or confirm/cancel.</div>
        <div v-else class="demo-date-picker__log">
          <div v-for="entry in eventLog" :key="entry.index">#{{ entry.index }} — {{ entry.name }}: {{ entry.payload }}</div>
        </div>
      </DemoBox>
    </D1Section>
  </D1Page>
</template>

<style lang="scss" scoped>
@use '@dxtmisha/d1/ui-properties' as ui;

.demo-date-picker {
  &__controls {
    display: flex;
    flex-direction: column;
    gap: var(--d1-sys-spacing-xs);
  }

  &__grid-2 {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 340px), 1fr));
    gap: var(--d1-sys-spacing-md);
  }

  &__single {
    max-width: 360px;
    width: 100%;
  }

  &__range {
    max-width: 680px;
    width: 100%;
  }

  &__caption {
    font-size: var(--d1-sys-font-size-xs);
    font-weight: var(--d1-sys-font-weight-medium);
    margin-bottom: var(--d1-sys-spacing-sm);
    @include ui.color(var(--d1-sys-palette-onSurface), var(--d1-sys-opacity-surface-medium));
  }

  &__custom-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    width: 100%;
  }

  &__dot {
    width: 5px;
    height: 5px;
    border-radius: var(--d1-sys-rounded-full);
    @include ui.paletteBackground(var(--d1-sys-palette-primary));
    transform: translateY(11px);
  }

  &__hint {
    font-size: var(--d1-sys-font-size-xs);
    @include ui.color(var(--d1-sys-palette-onSurface), var(--d1-sys-opacity-surface-medium));
  }

  &__log {
    display: flex;
    flex-direction: column;
    gap: var(--d1-sys-spacing-x);
    font-family: monospace;
    font-size: var(--d1-sys-font-size-xs);
  }
}
</style>
