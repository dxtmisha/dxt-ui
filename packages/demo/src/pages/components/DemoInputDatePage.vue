<script setup lang="ts">
import { ref } from 'vue'
import type { CalendarDateString, CalendarValue } from '@dxtmisha/constructor/Calendar'
import type { InputDateExpose } from '@dxtmisha/constructor/InputDate'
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
const singleInputRef = ref<InputDateExpose>()
const singleDate = ref<CalendarValue>('2026-05-14')
const rangeDates = ref<CalendarValue>(['2026-05-10', '2026-05-16'])
const boundedDate = ref<CalendarValue>('2026-05-15')
const formBookingDate = ref<CalendarValue>(undefined)
const formStayRange = ref<CalendarValue>(['2026-05-20', '2026-05-25'])
const rtlDate = ref<CalendarValue>('2026-05-14')
const locale = ref<string>('en-GB')
const autoConfirm = ref(false)
const closeOnConfirm = ref(true)
const allowInput = ref(true)
const isDisabled = ref(false)
const isReadonly = ref(false)
const isRtl = ref(false)
const isMounted = ref(true)
const lastEvent = ref('none')
const submittedData = ref('not submitted')
const eventLog = ref<EventLogEntry[]>([])

const locales = ['en-GB', 'en-US', 'ru-RU', 'vi-VN', 'ar-SA'] as const
const disabledDates: readonly CalendarDateString[] = ['2026-05-12', '2026-05-13', '2026-05-21']

const recordEvent = (name: string, payload: string): void => {
  eventLog.value = [
    { index: eventLog.value.length + 1, name, payload },
    ...eventLog.value.slice(0, 19)
  ]
  lastEvent.value = `${name}: ${payload}`
  onEvent(lastEvent.value)
}

const onConfirm = (value: CalendarValue): void => {
  recordEvent('confirm', JSON.stringify(value))
}

const onCancel = (): void => {
  recordEvent('cancel', 'cancelled')
}

const onFormSubmit = (event: Event): void => {
  const formElement = event.target as HTMLFormElement | null
  if (!formElement) {
    return
  }

  const formData = new FormData(formElement)
  const payload: Record<string, string> = {}
  formData.forEach((value, key) => {
    payload[key] = String(value)
  })
  submittedData.value = JSON.stringify(payload)
  recordEvent('submit', submittedData.value)
}

const onFormReset = (): void => {
  formBookingDate.value = undefined
  formStayRange.value = undefined
  submittedData.value = 'reset'
  recordEvent('reset', 'form reset')
}

const clearLog = (): void => {
  eventLog.value = []
}
</script>

<template>
  <D1Page label="InputDate">
    <DemoLinkBlack/>

    <D1Section label="Interactive Controls">
      <div class="demo-input-date__controls">
        <DemoFlex>
          <D1Button label="autoConfirm" :secondary="!autoConfirm" @click="autoConfirm = !autoConfirm"/>
          <D1Button label="closeOnConfirm" :secondary="!closeOnConfirm" @click="closeOnConfirm = !closeOnConfirm"/>
          <D1Button label="allowInput" :secondary="!allowInput" @click="allowInput = !allowInput"/>
          <D1Button label="Disabled" :secondary="!isDisabled" @click="isDisabled = !isDisabled"/>
          <D1Button label="Readonly" :secondary="!isReadonly" @click="isReadonly = !isReadonly"/>
          <D1Button label="RTL" :secondary="!isRtl" @click="isRtl = !isRtl"/>
          <D1Button label="Mounted" :secondary="!isMounted" @click="isMounted = !isMounted"/>
        </DemoFlex>
        <DemoFlex>
          <D1Button label="toOpen()" outline @click="singleInputRef?.toOpen()"/>
          <D1Button label="toClose()" outline @click="singleInputRef?.toClose()"/>
          <D1Button label="toFocus()" outline @click="singleInputRef?.toFocus()"/>
          <D1Button label="clear()" outline @click="singleInputRef?.clear()"/>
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
        </DemoFlex>
      </div>
    </D1Section>

    <D1Section label="1. Standalone Single & Range (Controlled)">
      <DemoBox :dir="isRtl ? 'rtl' : 'ltr'">
        <div class="demo-input-date__grid">
          <D1InputDate
            v-if="isMounted"
            ref="singleInputRef"
            v-model="singleDate"
            name="singleDate"
            label="Departure Date"
            placeholder="Select date"
            today="2026-05-14"
            :locale="locale"
            :auto-confirm="autoConfirm"
            :close-on-confirm="closeOnConfirm"
            :allow-input="allowInput"
            :disabled="isDisabled"
            :readonly="isReadonly"
            @confirm="onConfirm"
            @cancel="onCancel"
          />
          <D1InputDate
            v-model="rangeDates"
            name="rangeDates"
            label="Stay Period"
            placeholder="Select date range"
            range
            today="2026-05-14"
            :locale="locale"
            :auto-confirm="autoConfirm"
            :close-on-confirm="closeOnConfirm"
            :allow-input="allowInput"
            :disabled="isDisabled"
            :readonly="isReadonly"
            @confirm="onConfirm"
            @cancel="onCancel"
          />
        </div>
      </DemoBox>
      <DemoFlex>
        <DemoValue label="Single Value" :value="JSON.stringify(singleDate)"/>
        <DemoValue label="Range Value" :value="JSON.stringify(rangeDates)"/>
        <DemoValue label="Last Event" :value="lastEvent"/>
      </DemoFlex>
    </D1Section>

    <D1Section label="2. Form Integration & Native FormData">
      <DemoBox>
        <D1Form class="demo-input-date__form" @submit.prevent="onFormSubmit" @reset="onFormReset">
          <D1InputDate
            v-model="formBookingDate"
            name="bookingDate"
            label="Booking Date (Required)"
            placeholder="Choose a date"
            required
            today="2026-05-14"
            locale="en-GB"
          />
          <D1InputDate
            v-model="formStayRange"
            name="stayRange"
            label="Stay Range"
            range
            today="2026-05-14"
            locale="en-GB"
          />
          <DemoFlex>
            <D1Button label="Submit Form" type="submit" primary/>
            <D1Button label="Reset Form" type="reset" outline/>
          </DemoFlex>
        </D1Form>
      </DemoBox>
      <DemoValue label="Submitted FormData" :value="submittedData"/>
    </D1Section>

    <D1Section label="3. Bounds, Blocked Dates, States & Custom Separator">
      <DemoBox>
        <div class="demo-input-date__grid">
          <D1InputDate
            v-model="boundedDate"
            label="Bounded (05–25 May, blocked 12,13,21)"
            min="2026-05-05"
            max="2026-05-25"
            :disabled-dates="disabledDates"
            today="2026-05-14"
            locale="ru-RU"
            helper-message="Weekends or blocked dates cannot be selected"
          />
          <D1InputDate
            :value="['2026-05-10', '2026-05-18']"
            label="Custom Range Separator ( → )"
            range
            range-separator=" → "
            auto-confirm
            today="2026-05-14"
            locale="en-GB"
          />
          <D1InputDate
            value="2026-05-14"
            label="Disabled Field"
            disabled
            today="2026-05-14"
            locale="en-GB"
          />
          <D1InputDate
            value="2026-05-14"
            label="Readonly Field"
            readonly
            today="2026-05-14"
            locale="en-GB"
          />
        </div>
      </DemoBox>
    </D1Section>

    <D1Section label="4. Arabic RTL (ar-SA) & Narrow Container (240px)">
      <div class="demo-input-date__grid">
        <DemoBox dir="rtl">
          <D1InputDate
            v-model="rtlDate"
            label="تاريخ الحجز"
            placeholder="اختر التاريخ"
            today="2026-05-14"
            locale="ar-SA"
          />
        </DemoBox>
        <DemoBox>
          <div class="demo-input-date__narrow">
            <D1InputDate
              value="2026-05-14"
              label="Narrow (240px)"
              today="2026-05-14"
              locale="vi-VN"
            />
          </div>
        </DemoBox>
      </div>
    </D1Section>

    <D1Section label="Event Log">
      <DemoBox>
        <div v-if="eventLog.length === 0" class="demo-input-date__hint">No events yet. Open a picker, confirm/cancel, or submit the form.</div>
        <div v-else class="demo-input-date__log">
          <div v-for="entry in eventLog" :key="entry.index">#{{ entry.index }} — {{ entry.name }}: {{ entry.payload }}</div>
        </div>
      </DemoBox>
    </D1Section>
  </D1Page>
</template>

<style lang="scss" scoped>
@use '@dxtmisha/d1/ui-properties' as ui;

.demo-input-date {
  &__controls {
    display: flex;
    flex-direction: column;
    gap: var(--d1-sys-spacing-xs);
  }

  &__grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
    gap: var(--d1-sys-spacing-md);
  }

  &__form {
    display: flex;
    flex-direction: column;
    gap: var(--d1-sys-spacing-md);
    max-width: 420px;
  }

  &__narrow {
    max-width: 240px;
    width: 100%;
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
