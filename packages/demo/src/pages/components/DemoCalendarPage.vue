<script setup lang="ts">
import { ref } from 'vue'
import type {
  CalendarDateString,
  CalendarDayEvent,
  CalendarExpose,
  CalendarNavigateEvent,
  CalendarValue
} from '@dxtmisha/constructor/Calendar'
import type { CalendarWeekdayFormat } from '@dxtmisha/constructor/CalendarWeekdays'
import { useDemoEvent } from '../../composables/useDemoEvent'

import DemoBox from '../../components/DemoBox.vue'
import DemoFlex from '../../components/DemoFlex.vue'
import DemoValue from '../../components/DemoValue.vue'

interface EventLogEntry {
  index: number
  name: string
  payload: string
}

const { onEvent } = useDemoEvent()
const calendarRef = ref<CalendarExpose>()
const singleValue = ref<CalendarValue>('2026-05-14')
const rangeValue = ref<CalendarValue>(['2026-05-10', '2026-05-16'])
const viewDate = ref<CalendarDateString>('2026-05-01')
const locale = ref<string>('en-GB')
const firstDayOfWeek = ref<number | undefined>(undefined)
const weekdayFormat = ref<CalendarWeekdayFormat>('narrow')
const palette = ref<'blue' | 'emerald' | 'violet' | 'rose' | 'amber' | undefined>(undefined)
const isRange = ref(false)
const isDisabled = ref(false)
const isReadonly = ref(false)
const isFixedWeeks = ref(false)
const showToday = ref(true)
const showOutsideDays = ref(true)
const showWeekdays = ref(true)
const allowOutsideSelection = ref(false)
const isRtl = ref(false)
const isSkeleton = ref(false)
const isCardSkeleton = ref(true)
const isMounted = ref(true)
const lastNavigate = ref('none')
const lastHover = ref('none')
const exposeSnapshot = ref('none')
const eventLog = ref<EventLogEntry[]>([])

const disabledDates: readonly CalendarDateString[] = ['2026-05-12', '2026-05-13', '2026-05-21']
const eventDates = new Set(['2026-05-05', '2026-05-10', '2026-05-14', '2026-05-22'])
const locales = ['en-GB', 'en-US', 'ru-RU', 'vi-VN', 'ar-SA'] as const
const weekdayFormats: CalendarWeekdayFormat[] = ['narrow', 'short', 'long']
const palettes = [
  { label: 'Default', value: undefined },
  { label: 'Blue', value: 'blue' as const },
  { label: 'Emerald', value: 'emerald' as const },
  { label: 'Violet', value: 'violet' as const },
  { label: 'Rose', value: 'rose' as const },
  { label: 'Amber', value: 'amber' as const }
]

const isWeekend = (date: CalendarDateString): boolean => {
  const [year, month, day] = date.split('-').map(Number)
  const dayOfWeek = new Date(year, month - 1, day).getDay()
  return dayOfWeek === 0 || dayOfWeek === 6
}

const recordEvent = (name: string, payload: string): void => {
  eventLog.value = [
    { index: eventLog.value.length + 1, name, payload },
    ...eventLog.value.slice(0, 19)
  ]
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

const onHover = (_event: CalendarDayEvent, date: CalendarDateString | undefined): void => {
  lastHover.value = date ?? 'cleared'
  recordEvent('hover', lastHover.value)
}

const onNavigate = (event: CalendarNavigateEvent): void => {
  lastNavigate.value = `${event.month} (${event.date})`
  viewDate.value = `${event.month}-01`
  recordEvent('navigate', lastNavigate.value)
}

const shiftMonth = (delta: number): void => {
  const [yearText, monthText] = viewDate.value.split('-')
  const date = new Date(Number(yearText), Number(monthText) - 1 + delta, 1)
  const nextYear = String(date.getFullYear()).padStart(4, '0')
  const nextMonth = String(date.getMonth() + 1).padStart(2, '0')
  viewDate.value = `${nextYear}-${nextMonth}-01`
}

const readExpose = (): void => {
  exposeSnapshot.value = JSON.stringify(calendarRef.value?.getValue())
  recordEvent('expose.getValue', exposeSnapshot.value)
}

const clearLog = (): void => {
  eventLog.value = []
}
</script>

<template>
  <D1Page label="Calendar">
    <D1Section label="Interactive Controls">
      <div class="demo-calendar__controls">
        <DemoFlex>
          <D1Button label="Prev Month" outline @click="shiftMonth(-1)"/>
          <D1Button label="Next Month" outline @click="shiftMonth(1)"/>
          <D1Button label="Toggle Range" :secondary="!isRange" @click="isRange = !isRange"/>
          <D1Button label="selectDate(20)" outline @click="calendarRef?.selectDate('2026-05-20')"/>
          <D1Button label="focusDate(15)" outline @click="calendarRef?.focusDate('2026-05-15')"/>
          <D1Button label="clear()" outline @click="calendarRef?.clear()"/>
          <D1Button label="getValue()" outline @click="readExpose"/>
          <D1Button label="Clear Log" outline @click="clearLog"/>
        </DemoFlex>
        <DemoFlex>
          <D1Button label="showToday" :secondary="!showToday" @click="showToday = !showToday"/>
          <D1Button label="Fixed Weeks" :secondary="!isFixedWeeks" @click="isFixedWeeks = !isFixedWeeks"/>
          <D1Button label="Outside Days" :secondary="!showOutsideDays" @click="showOutsideDays = !showOutsideDays"/>
          <D1Button label="Allow Outside" :secondary="!allowOutsideSelection" @click="allowOutsideSelection = !allowOutsideSelection"/>
          <D1Button label="Weekdays" :secondary="!showWeekdays" @click="showWeekdays = !showWeekdays"/>
          <D1Button label="Disabled" :secondary="!isDisabled" @click="isDisabled = !isDisabled"/>
          <D1Button label="Readonly" :secondary="!isReadonly" @click="isReadonly = !isReadonly"/>
          <D1Button label="Skeleton" :secondary="!isSkeleton" @click="isSkeleton = !isSkeleton"/>
          <D1Button label="RTL" :secondary="!isRtl" @click="isRtl = !isRtl"/>
          <D1Button label="Mounted" :secondary="!isMounted" @click="isMounted = !isMounted"/>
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
          <D1Button label="Auto Week" size="sm" :secondary="firstDayOfWeek !== undefined" @click="firstDayOfWeek = undefined"/>
          <D1Button label="Mon (1)" size="sm" :secondary="firstDayOfWeek !== 1" @click="firstDayOfWeek = 1"/>
          <D1Button label="Sun (0)" size="sm" :secondary="firstDayOfWeek !== 0" @click="firstDayOfWeek = 0"/>
          <D1Button label="Sat (6)" size="sm" :secondary="firstDayOfWeek !== 6" @click="firstDayOfWeek = 6"/>
          <D1Button
            v-for="fmt in weekdayFormats"
            :key="fmt"
            :label="fmt"
            size="sm"
            :secondary="weekdayFormat !== fmt"
            @click="weekdayFormat = fmt"
          />
        </DemoFlex>
        <DemoFlex>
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

    <D1Section label="1. Interactive Month Grid (Controlled)">
      <DemoBox :dir="isRtl ? 'rtl' : 'ltr'">
        <D1Skeleton :active="isSkeleton">
          <div class="demo-calendar__grid">
          <div class="demo-calendar__month-heading">{{ viewDate.slice(0, 7) }}</div>
          <template v-if="isMounted">
            <D1Calendar
              v-if="!isRange"
              ref="calendarRef"
              v-model="singleValue"
              :view-date="viewDate"
              today="2026-05-14"
              :locale="locale"
              :first-day-of-week="firstDayOfWeek"
              :weekday-format="weekdayFormat"
              :palette="palette"
              :show-today="showToday"
              :fixed-weeks="isFixedWeeks"
              :show-outside-days="showOutsideDays"
              :allow-outside-selection="allowOutsideSelection"
              :show-weekdays="showWeekdays"
              :disabled="isDisabled"
              :readonly="isReadonly"
              :is-skeleton="isSkeleton"
              @select="onSelect"
              @input="onInput"
              @change="onChange"
              @hover="onHover"
              @navigate="onNavigate"
            />
            <D1Calendar
              v-else
              ref="calendarRef"
              v-model="rangeValue"
              range
              :view-date="viewDate"
              today="2026-05-14"
              :locale="locale"
              :first-day-of-week="firstDayOfWeek"
              :weekday-format="weekdayFormat"
              :palette="palette"
              :show-today="showToday"
              :fixed-weeks="isFixedWeeks"
              :show-outside-days="showOutsideDays"
              :allow-outside-selection="allowOutsideSelection"
              :show-weekdays="showWeekdays"
              :disabled="isDisabled"
              :readonly="isReadonly"
              :is-skeleton="isSkeleton"
              @select="onSelect"
              @input="onInput"
              @change="onChange"
              @hover="onHover"
              @navigate="onNavigate"
            />
          </template>
          </div>
        </D1Skeleton>
      </DemoBox>
      <DemoFlex>
        <DemoValue label="Single Value" :value="JSON.stringify(singleValue)"/>
        <DemoValue label="Range Value" :value="JSON.stringify(rangeValue)"/>
        <DemoValue label="Last Hover" :value="lastHover"/>
        <DemoValue label="Last Navigate" :value="lastNavigate"/>
        <DemoValue label="Expose" :value="exposeSnapshot"/>
      </DemoFlex>
    </D1Section>

    <D1Section label="2. Constraints (min/max, array & predicate disabledDates) & Range">
      <div class="demo-calendar__grid-3">
        <DemoBox>
          <div class="demo-calendar__month-heading">Range Preview (cross-week 10–16)</div>
          <div class="demo-calendar__grid">
            <D1Calendar
              v-model="rangeValue"
              range
              view-date="2026-05-01"
              today="2026-05-14"
              locale="en-GB"
              @hover="onHover"
            />
          </div>
        </DemoBox>

        <DemoBox>
          <div class="demo-calendar__month-heading">Min 05 / Max 25 / Blocked Array (ru-RU)</div>
          <div class="demo-calendar__grid">
            <D1Calendar
              view-date="2026-05-01"
              today="2026-05-14"
              min="2026-05-05"
              max="2026-05-25"
              :disabled-dates="disabledDates"
              fixed-weeks
              locale="ru-RU"
            />
          </div>
        </DemoBox>

        <DemoBox>
          <div class="demo-calendar__month-heading">Predicate disabledDates (Weekends)</div>
          <div class="demo-calendar__grid">
            <D1Calendar
              value="2026-05-14"
              view-date="2026-05-01"
              today="2026-05-14"
              :disabled-dates="isWeekend"
              :show-outside-days="false"
              locale="en-US"
            />
          </div>
        </DemoBox>
      </div>
    </D1Section>

    <D1Section label="3. Palettes, States & Skeleton">
      <div class="demo-calendar__grid-3">
        <DemoBox>
          <div class="demo-calendar__month-heading">palette="emerald" (range)</div>
          <div class="demo-calendar__grid">
            <D1Calendar
              :value="['2026-05-04', '2026-05-12']"
              range
              view-date="2026-05-01"
              today="2026-05-14"
              palette="emerald"
              locale="en-GB"
            />
          </div>
        </DemoBox>

        <DemoBox>
          <div class="demo-calendar__month-heading">palette="rose" (range)</div>
          <div class="demo-calendar__grid">
            <D1Calendar
              :value="['2026-05-15', '2026-05-23']"
              range
              view-date="2026-05-01"
              today="2026-05-14"
              palette="rose"
              locale="en-GB"
            />
          </div>
        </DemoBox>

        <DemoBox>
          <DemoFlex>
            <div class="demo-calendar__month-heading">Skeleton (D1Skeleton :active)</div>
            <D1Button :label="isCardSkeleton ? 'Disable' : 'Enable'" size="xs" outline @click="isCardSkeleton = !isCardSkeleton"/>
          </DemoFlex>
          <div class="demo-calendar__grid">
            <D1Skeleton :active="isCardSkeleton">
              <D1Calendar
                value="2026-05-14"
                view-date="2026-05-01"
                today="2026-05-14"
                is-skeleton
                locale="en-GB"
              />
            </D1Skeleton>
          </div>
        </DemoBox>
      </div>
    </D1Section>

    <D1Section label="4. Custom Slots (#weekday, #day, #dayExtra) & RTL">
      <div class="demo-calendar__grid-2">
        <DemoBox>
          <div class="demo-calendar__month-heading">Custom #weekday, #day & #dayExtra dots</div>
          <div class="demo-calendar__grid">
            <D1Calendar
              value="2026-05-14"
              view-date="2026-05-01"
              today="2026-05-14"
              weekday-format="short"
              locale="en-GB"
            >
              <template #weekday="{ item }">
                <strong class="demo-calendar__weekday">{{ item.label }}</strong>
              </template>
              <template #day="{ item }">
                <span :class="{ 'demo-calendar__weekend': item.dayOfWeek === 0 || item.dayOfWeek === 6 }">
                  {{ item.label }}
                </span>
              </template>
              <template #dayExtra="{ item }">
                <span v-if="eventDates.has(item.value)" class="demo-calendar__dot"/>
              </template>
            </D1Calendar>
          </div>
        </DemoBox>

        <DemoBox dir="rtl">
          <div class="demo-calendar__month-heading">Arabic RTL (ar-SA, Sat first day, range)</div>
          <div class="demo-calendar__grid">
            <D1Calendar
              :value="['2026-05-10', '2026-05-16']"
              range
              view-date="2026-05-01"
              today="2026-05-14"
              locale="ar-SA"
              :first-day-of-week="6"
            />
          </div>
        </DemoBox>
      </div>
    </D1Section>

    <D1Section label="Event Log">
      <DemoBox>
        <div v-if="eventLog.length === 0" class="demo-calendar__hint">No events yet. Click days or navigate with keyboard (Arrows, Home, End, PageUp, PageDown).</div>
        <div v-else class="demo-calendar__log">
          <div v-for="entry in eventLog" :key="entry.index">#{{ entry.index }} — {{ entry.name }}: {{ entry.payload }}</div>
        </div>
      </DemoBox>
    </D1Section>
  </D1Page>
</template>

<style lang="scss" scoped>
@use '@dxtmisha/d1/ui-properties' as ui;

.demo-calendar {
  &__controls {
    display: flex;
    flex-direction: column;
    gap: var(--d1-sys-spacing-xs);
  }

  &__grid-2 {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 300px), 1fr));
    gap: var(--d1-sys-spacing-md);
  }

  &__grid-3 {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(min(100%, 280px), 1fr));
    gap: var(--d1-sys-spacing-md);
  }

  &__grid {
    max-width: 300px;
    width: 100%;
  }

  &__month-heading {
    font-size: var(--d1-sys-font-size-xs);
    font-weight: var(--d1-sys-font-weight-medium);
    margin-bottom: var(--d1-sys-spacing-xs);
    @include ui.color(var(--d1-sys-palette-onSurface), var(--d1-sys-opacity-surface-medium));
  }

  &__weekday {
    font-size: var(--d1-sys-font-size-xs);
    text-transform: uppercase;
  }

  &__weekend {
    @include ui.color(var(--d1-sys-palette-error), var(--d1-sys-opacity-surface-high));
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
